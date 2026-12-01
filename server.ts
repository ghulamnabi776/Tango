import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

interface WordTranslationRecord {
  urduMeaning: string;
  sindhiMeaning: string;
}

interface KanjiTranslationRecord {
  kanji: string;
  onyomi: string;
  kunyomi: string;
  englishMeaning: string;
  urduMeaning: string;
  sindhiMeaning: string;
}

interface CacheStore {
  words: Record<string, WordTranslationRecord>;
  kanji: Record<string, KanjiTranslationRecord>;
}

const PORT = 3000;
const CACHE_DIR = path.resolve(process.cwd(), 'data');
const CACHE_FILE = path.join(CACHE_DIR, 'translations-cache.json');

function loadCache(): CacheStore {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<CacheStore>;
      return {
        words: parsed.words && typeof parsed.words === 'object' ? parsed.words : {},
        kanji: parsed.kanji && typeof parsed.kanji === 'object' ? parsed.kanji : {},
      };
    }
  } catch (err) {
    console.error('Failed to read translations cache:', err);
  }
  return { words: {}, kanji: {} };
}

let cacheWriteTimer: ReturnType<typeof setTimeout> | null = null;
const cache: CacheStore = loadCache();

function scheduleCacheSave() {
  if (cacheWriteTimer) clearTimeout(cacheWriteTimer);
  cacheWriteTimer = setTimeout(() => {
    try {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
      fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to write translations cache:', err);
    }
  }, 200);
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatApiError(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('GEMINI_API_KEY') || msg.includes('API_KEY_INVALID') || msg.includes('400')) {
    return { status: 400, message: 'API key is missing or invalid. Please check Settings > Secrets.' };
  }
  if (msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
    return { status: 403, message: 'API key permission denied. Please check Settings > Secrets.' };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return { status: 429, message: 'Translation rate limit reached. Please try again in a moment.' };
  }
  return { status: 500, message: msg || 'Translation failed. Please try again.' };
}

const inflightWords = new Map<string, Promise<WordTranslationRecord>>();
const inflightKanji = new Map<string, Promise<KanjiTranslationRecord>>();

let hydrogenCooldownUntil = 0;

async function generateStructuredJson(contents: string, responseSchema: Record<string, unknown>): Promise<string> {
  const ai = getAiClient();
  const attempts: Array<{ model: string; level: ThinkingLevel }> =
    Date.now() < hydrogenCooldownUntil
      ? [{ model: 'gemini-3.1-flash-lite', level: ThinkingLevel.MINIMAL }]
      : [
          { model: 'gemini-4-hydrogen', level: ThinkingLevel.LOW },
          { model: 'gemini-3.1-flash-lite', level: ThinkingLevel.MINIMAL },
        ];

  let lastErr: unknown = null;
  for (const attempt of attempts) {
    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents,
        config: {
          thinkingConfig: { thinkingLevel: attempt.level },
          responseMimeType: 'application/json',
          responseSchema,
        },
      });
      return (response.text ?? '').trim();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isRateOrBusy =
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('503') ||
        msg.includes('UNAVAILABLE');
      if (isRateOrBusy && attempt.model === 'gemini-4-hydrogen') {
        hydrogenCooldownUntil = Date.now() + 120_000;
      }
      if (!isRateOrBusy) {
        throw err;
      }
    }
  }
  throw lastErr;
}

async function translateWordWithGemini(
  id: string,
  word: string,
  reading: string,
  meaning: string
): Promise<WordTranslationRecord> {
  const existing = cache.words[id];
  if (existing && existing.urduMeaning && existing.sindhiMeaning) {
    return existing;
  }

  const pending = inflightWords.get(id);
  if (pending) return pending;

  const task = (async () => {
    const raw = await generateStructuredJson(
      `Translate this Japanese vocabulary word into concise, natural Urdu and Sindhi dictionary meanings.

Japanese word: ${word}
Reading (kana): ${reading}
English meaning: ${meaning}

Rules:
- urduMeaning: Natural Urdu meaning written in standard Urdu Perso-Arabic script (e.g. "پانی", "سمجھنا، جاننا"). Keep it concise (1-4 meanings separated by Urdu comma "،"). No transliteration or English.
- sindhiMeaning: Natural Sindhi meaning written in standard Sindhi Perso-Arabic script using proper Sindhi letters (ٻ ڀ ٿ ٽ ٺ ڄ ڃ ڇ ڊ ڏ ڍ ڙ ڦ ڪ ک ڳ ڱ ڻ) (e.g. "پاڻي", "سمجھڻ"). Keep it concise (1-4 meanings separated by "،"). No transliteration or English.`,
      {
        type: Type.OBJECT,
        properties: {
          urduMeaning: { type: Type.STRING },
          sindhiMeaning: { type: Type.STRING },
        },
        required: ['urduMeaning', 'sindhiMeaning'],
      }
    );

    const parsed = JSON.parse(raw || '{}') as Partial<WordTranslationRecord>;
    if (!parsed.urduMeaning || !parsed.sindhiMeaning) {
      throw new Error('Incomplete translation returned by model.');
    }

    const record: WordTranslationRecord = {
      urduMeaning: parsed.urduMeaning.trim(),
      sindhiMeaning: parsed.sindhiMeaning.trim(),
    };
    cache.words[id] = record;
    scheduleCacheSave();
    return record;
  })();

  inflightWords.set(id, task);
  try {
    return await task;
  } finally {
    inflightWords.delete(id);
  }
}

async function translateWordsBatchWithGemini(
  items: Array<{ id: string; word: string; reading: string; meaning: string }>
): Promise<Record<string, WordTranslationRecord>> {
  const result: Record<string, WordTranslationRecord> = {};
  const missing: Array<{ id: string; word: string; reading: string; meaning: string }> = [];

  for (const item of items) {
    const cached = cache.words[item.id];
    if (cached && cached.urduMeaning && cached.sindhiMeaning) {
      result[item.id] = cached;
    } else {
      missing.push(item);
    }
  }

  if (missing.length === 0) return result;

  const promptList = missing
    .map((m) => `- id: "${m.id}", word: "${m.word}", reading: "${m.reading}", english: "${m.meaning}"`)
    .join('\n');

  const raw = await generateStructuredJson(
    `Translate each of the following Japanese vocabulary entries into concise, natural Urdu and Sindhi dictionary meanings.

Entries:
${promptList}

Rules:
- Return an array containing every id requested.
- urduMeaning: Standard Urdu script only (concise 1-3 meanings separated by "،").
- sindhiMeaning: Standard Sindhi Perso-Arabic script using proper Sindhi letters (ٻ ڀ ٿ ٽ ٺ ڄ ڃ ڇ ڊ ڏ ڍ ڙ ڦ ڪ ک ڳ ڱ ڻ) (concise 1-3 meanings separated by "،").`,
    {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          urduMeaning: { type: Type.STRING },
          sindhiMeaning: { type: Type.STRING },
        },
        required: ['id', 'urduMeaning', 'sindhiMeaning'],
      },
    }
  );

  const parsed = JSON.parse(raw || '[]') as Array<{
    id: string;
    urduMeaning: string;
    sindhiMeaning: string;
  }>;

  for (const row of parsed) {
    if (row.id && row.urduMeaning && row.sindhiMeaning) {
      const rec: WordTranslationRecord = {
        urduMeaning: row.urduMeaning.trim(),
        sindhiMeaning: row.sindhiMeaning.trim(),
      };
      cache.words[String(row.id)] = rec;
      result[String(row.id)] = rec;
    }
  }
  scheduleCacheSave();
  return result;
}

async function translateKanjiWithGemini(kanji: string): Promise<KanjiTranslationRecord> {
  const existing = cache.kanji[kanji];
  if (existing && existing.urduMeaning && existing.sindhiMeaning) {
    return existing;
  }

  const pending = inflightKanji.get(kanji);
  if (pending) return pending;

  const task = (async () => {
    const raw = await generateStructuredJson(
      `Provide standard Japanese Kanji dictionary details for the character: ${kanji}

Rules:
- onyomi: Standard Onyomi readings in Katakana separated by ", " (use "—" if none).
- kunyomi: Standard Kunyomi readings in Hiragana separated by ", " (use "—" if none).
- englishMeaning: Concise English meanings separated by ", ".
- urduMeaning: Natural Urdu meaning in Urdu Perso-Arabic script.
- sindhiMeaning: Natural Sindhi meaning in proper Sindhi Perso-Arabic script.`,
      {
        type: Type.OBJECT,
        properties: {
          onyomi: { type: Type.STRING },
          kunyomi: { type: Type.STRING },
          englishMeaning: { type: Type.STRING },
          urduMeaning: { type: Type.STRING },
          sindhiMeaning: { type: Type.STRING },
        },
        required: ['onyomi', 'kunyomi', 'englishMeaning', 'urduMeaning', 'sindhiMeaning'],
      }
    );

    const parsed = JSON.parse(raw || '{}') as Partial<KanjiTranslationRecord>;
    if (!parsed.englishMeaning || !parsed.urduMeaning || !parsed.sindhiMeaning) {
      throw new Error('Incomplete Kanji details returned by model.');
    }

    const record: KanjiTranslationRecord = {
      kanji,
      onyomi: (parsed.onyomi || '—').trim(),
      kunyomi: (parsed.kunyomi || '—').trim(),
      englishMeaning: parsed.englishMeaning.trim(),
      urduMeaning: parsed.urduMeaning.trim(),
      sindhiMeaning: parsed.sindhiMeaning.trim(),
    };
    cache.kanji[kanji] = record;
    scheduleCacheSave();
    return record;
  })();

  inflightKanji.set(kanji, task);
  try {
    return await task;
  } finally {
    inflightKanji.delete(kanji);
  }
}

async function translateKanjiBatchWithGemini(
  kanjiList: string[]
): Promise<Record<string, KanjiTranslationRecord>> {
  const result: Record<string, KanjiTranslationRecord> = {};
  const missing: string[] = [];

  for (const k of kanjiList) {
    const cached = cache.kanji[k];
    if (cached && cached.urduMeaning && cached.sindhiMeaning) {
      result[k] = cached;
    } else {
      missing.push(k);
    }
  }

  if (missing.length === 0) return result;

  const raw = await generateStructuredJson(
    `Provide standard Japanese Kanji dictionary details for each of these Kanji characters: ${missing.join(' ')}

Rules:
- Return an array containing an entry for every single Kanji requested.
- kanji: The exact single Kanji character.
- onyomi: Standard Onyomi readings in Katakana separated by ", " (use "—" if none).
- kunyomi: Standard Kunyomi readings in Hiragana separated by ", " (use "—" if none).
- englishMeaning: Concise English meanings separated by ", ".
- urduMeaning: Natural Urdu meaning in Urdu Perso-Arabic script.
- sindhiMeaning: Natural Sindhi meaning in proper Sindhi Perso-Arabic script using authentic Sindhi letters.`,
    {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          kanji: { type: Type.STRING },
          onyomi: { type: Type.STRING },
          kunyomi: { type: Type.STRING },
          englishMeaning: { type: Type.STRING },
          urduMeaning: { type: Type.STRING },
          sindhiMeaning: { type: Type.STRING },
        },
        required: ['kanji', 'onyomi', 'kunyomi', 'englishMeaning', 'urduMeaning', 'sindhiMeaning'],
      },
    }
  );

  const parsed = JSON.parse(raw || '[]') as Array<Partial<KanjiTranslationRecord>>;
  for (const row of parsed) {
    const ch = (row.kanji || '').trim();
    if (ch && row.englishMeaning && row.urduMeaning && row.sindhiMeaning) {
      const rec: KanjiTranslationRecord = {
        kanji: ch,
        onyomi: (row.onyomi || '—').trim(),
        kunyomi: (row.kunyomi || '—').trim(),
        englishMeaning: row.englishMeaning.trim(),
        urduMeaning: row.urduMeaning.trim(),
        sindhiMeaning: row.sindhiMeaning.trim(),
      };
      cache.kanji[ch] = rec;
      result[ch] = rec;
    }
  }
  scheduleCacheSave();
  return result;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBuffer(files: Array<{ name: string; data: Buffer }>): Buffer {
  const localChunks: Buffer[] = [];
  const centralChunks: Buffer[] = [];
  let offset = 0;

  for (const file of files) {
    const nameBuf = Buffer.from(file.name.replace(/\\/g, '/'), 'utf8');
    const uncompressed = file.data;
    const compressed = zlib.deflateRawSync(uncompressed);
    const fileCrc = crc32(uncompressed);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(8, 8);
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0x5421, 12);
    localHeader.writeUInt32LE(fileCrc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(uncompressed.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localChunks.push(localHeader, nameBuf, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0x5421, 14);
    centralHeader.writeUInt32LE(fileCrc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(uncompressed.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(files.length, 8);
  endRecord.writeUInt16LE(files.length, 10);
  endRecord.writeUInt32LE(centralDir.length, 12);
  endRecord.writeUInt32LE(offset, 16);
  endRecord.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDir, endRecord]);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/translations', (_req: Request, res: Response) => {
    res.json(cache);
  });

  app.post('/api/translate-word', async (req: Request, res: Response) => {
    try {
      const { id, word, reading, meaning } = req.body ?? {};
      const idStr = String(id ?? '').trim();
      if (!idStr || !word || !meaning) {
        res.status(400).json({ error: 'Missing required fields: id, word, meaning' });
        return;
      }
      const record = await translateWordWithGemini(
        idStr,
        String(word),
        String(reading || word),
        String(meaning)
      );
      res.json({ id: idStr, ...record });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/translate-words-batch', async (req: Request, res: Response) => {
    try {
      const items = Array.isArray(req.body?.items) ? req.body.items : [];
      const sanitized = items
        .slice(0, 120)
        .filter((x: unknown): x is { id: string | number; word: string; reading?: string; meaning: string } => {
          return Boolean(
            x &&
              typeof x === 'object' &&
              'id' in x &&
              'word' in x &&
              'meaning' in x
          );
        })
        .map((x: { id: string | number; word: string; reading?: string; meaning: string }) => ({
          id: String(x.id),
          word: String(x.word),
          reading: String(x.reading || x.word),
          meaning: String(x.meaning),
        }));

      if (sanitized.length === 0) {
        res.json({ translations: {} });
        return;
      }

      const translations = await translateWordsBatchWithGemini(sanitized);
      res.json({ translations });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/translate-kanji', async (req: Request, res: Response) => {
    try {
      const kanji = String(req.body?.kanji ?? '').trim();
      if (!kanji) {
        res.status(400).json({ error: 'Missing required field: kanji' });
        return;
      }
      const record = await translateKanjiWithGemini(kanji);
      res.json(record);
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/translate-kanji-batch', async (req: Request, res: Response) => {
    try {
      const items = Array.isArray(req.body?.kanjis) ? req.body.kanjis : [];
      const sanitized = Array.from(
        new Set(items.slice(0, 80).map((k: unknown) => String(k || '').trim()).filter(Boolean))
      ) as string[];
      if (sanitized.length === 0) {
        res.json({ kanji: {} });
        return;
      }
      const kanjiMap = await translateKanjiBatchWithGemini(sanitized);
      res.json({ kanji: kanjiMap });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.get('/api/download-single-html', (_req: Request, res: Response) => {
    const publicPath = path.resolve(process.cwd(), 'public', 'Core-2000-Lexicon.html');
    const distPath = path.resolve(process.cwd(), 'dist', 'Core-2000-Lexicon.html');
    const targetPath = fs.existsSync(publicPath) ? publicPath : distPath;
    if (!fs.existsSync(targetPath)) {
      res.status(404).send('Standalone HTML file not generated yet.');
      return;
    }

    let html = fs.readFileSync(targetPath, 'utf8');
    const wordsMatch = html.match(/const EMBEDDED_TRANSLATIONS = (\{[\s\S]*?\n\});/);
    if (wordsMatch) {
      try {
        const mergedWords = { ...JSON.parse(wordsMatch[1]), ...cache.words };
        const serializedWords = `const EMBEDDED_TRANSLATIONS = ${JSON.stringify(mergedWords, null, 2)};`;
        html = html.replace(
          /const EMBEDDED_TRANSLATIONS = \{[\s\S]*?\n\};/,
          () => serializedWords
        );
      } catch {
        // keep static embedded words if parse fails
      }
    }

    const kanjiMatch = html.match(/const EMBEDDED_KANJI = (\{[\s\S]*?\n\});/);
    if (kanjiMatch) {
      try {
        const mergedKanji = { ...JSON.parse(kanjiMatch[1]), ...cache.kanji };
        const serializedKanji = `const EMBEDDED_KANJI = ${JSON.stringify(mergedKanji, null, 2)};`;
        html = html.replace(
          /const EMBEDDED_KANJI = \{[\s\S]*?\n\};/,
          () => serializedKanji
        );
      } catch {
        // keep static embedded kanji if parse fails
      }
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="Core-2000-Lexicon.html"');
    res.setHeader('Cache-Control', 'no-store');
    res.send(html);
  });

  app.get('/api/download-source-zip', (_req: Request, res: Response) => {
    try {
      const rootDir = process.cwd();
      const skipNames = new Set(['node_modules', 'dist', '.git', '.aistudio', '.DS_Store']);
      const collected: Array<{ name: string; data: Buffer }> = [];

      function walk(dir: string, relBase: string) {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const ent of entries) {
          if (skipNames.has(ent.name)) continue;
          const full = path.join(dir, ent.name);
          const rel = relBase ? `${relBase}/${ent.name}` : ent.name;
          if (ent.isDirectory()) {
            walk(full, rel);
          } else if (ent.isFile()) {
            if (rel === 'data/translations-cache.json') continue;
            collected.push({ name: rel, data: fs.readFileSync(full) });
          }
        }
      }

      walk(rootDir, '');
      const zipBuf = buildZipBuffer(collected);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="Core-2000-Lexicon-Source.zip"');
      res.setHeader('Cache-Control', 'no-store');
      res.send(zipBuf);
    } catch (err) {
      console.error('Failed to build source zip:', err);
      res.status(500).json({ error: 'Unable to create source zip archive.' });
    }
  });


  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Core 2000 Lexicon server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
