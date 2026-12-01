import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Download, Menu, Search, Shuffle, Star, Volume2, X, Sun, Moon } from 'lucide-react';
import {
  EMBEDDED_KANJI,
  EMBEDDED_TRANSLATIONS,
  RAW_VOCAB_TEXT,
  type KanjiDetails,
  type WordTranslation,
} from './data/vocabData';
import {
  buildKanjiCatalog,
  parseVocabText,
  type JlptLevel,
  type ScriptType,
  type VocabEntry,
} from './utils/vocabUtils';
import { WordDetailPage } from './components/WordDetailPage';
import { KanjiDetailPage } from './components/KanjiDetailPage';
import { FlashcardModal } from './components/FlashcardModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SideDrawer } from './components/SideDrawer';
import { DownloadModal } from './components/DownloadModal';
import {
  buildPrintableVocabHtml,
  exportBackupJsonFile,
  triggerBlobDownload,
  type BackupPayload,
} from './utils/exportUtils';
import {
  DEFAULT_SETTINGS,
  readSettings,
  writeSettings,
  type AppSettings,
  type PaletteTheme,
} from './types/settings';

type Section = 'dictionary' | 'practice' | 'kanji' | 'memorized';
type MemorizedTab = 'words' | 'kanji';
type RangeFilter = 'all' | '1-500' | '501-1000' | '1001-1500' | '1501-2007' | 'saved';
type MemoFilter = 'all' | 'unmemorized' | 'memorized';
type SortMode = 'rank-asc' | 'rank-desc' | 'alpha';
type ViewMode = 'list' | 'grid';

const ENTRIES = parseVocabText(RAW_VOCAB_TEXT);
const ENTRY_BY_ID = new Map<number, VocabEntry>(ENTRIES.map((e) => [e.id, e]));
const KANJI_CATALOG = buildKanjiCatalog(ENTRIES);
const KANJI_BY_CHAR = new Map(KANJI_CATALOG.map((k) => [k.kanji, k]));

function readSet<T>(key: string): Set<T> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeSet<T>(key: string, set: Set<T>) {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage quota issues
  }
}

function readRecord<T>(key: string): Record<string, T> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeRecord<T>(key: string, data: Record<string, T>) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota issues
  }
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const clean = query.trim().replace(/^#/, '');
  if (!clean) return <>{text}</>;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <mark key={idx} className="search-hl">
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export default function App() {
  const [section, setSection] = useState<Section>('dictionary');
  const [memorizedTab, setMemorizedTab] = useState<MemorizedTab>('words');
  const [query, setQuery] = useState('');
  const [kanjiQuery, setKanjiQuery] = useState('');
  const [range, setRange] = useState<RangeFilter>('all');
  const [wordMemo, setWordMemo] = useState<MemoFilter>('all');
  const [kanjiMemo, setKanjiMemo] = useState<MemoFilter>('all');
  const [script, setScript] = useState<'all' | ScriptType>('all');
  const [jlpt, setJlpt] = useState<'all' | JlptLevel>('all');
  const [settings, setSettings] = useState<AppSettings>(() => readSettings());
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [sort, setSort] = useState<SortMode>('rank-asc');
  const [view, setView] = useState<ViewMode>(() => {
    try {
      return localStorage.getItem('core2000_view_v1') === 'grid' ? 'grid' : 'list';
    } catch {
      return 'list';
    }
  });
  const [visibleWords, setVisibleWords] = useState(() => readSettings().pageSize);
  const [visibleKanji, setVisibleKanji] = useState(120);

  const [savedIds, setSavedIds] = useState<Set<number>>(() => readSet('core2000_saved_ids_v1'));
  const [practiceIds, setPracticeIds] = useState<Set<number>>(() =>
    readSet('core2000_practice_ids_v1')
  );
  const [memorizedIds, setMemorizedIds] = useState<Set<number>>(() =>
    readSet('core2000_memorized_ids_v1')
  );
  const [memorizedKanjis, setMemorizedKanjis] = useState<Set<string>>(() =>
    readSet('core2000_memorized_kanjis_v1')
  );

  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('core2000_theme_v2') !== 'light';
    } catch {
      return true;
    }
  });

  const [palette, setPalette] = useState<PaletteTheme>(() => {
    try {
      const saved = localStorage.getItem('core2000_palette_v1');
      return saved === 'indigo' || saved === 'matcha' ? saved : 'mocha';
    } catch {
      return 'mocha';
    }
  });

  const [wordTranslations, setWordTranslations] = useState<Record<string, WordTranslation>>(() => ({
    ...EMBEDDED_TRANSLATIONS,
    ...readRecord<WordTranslation>('core2000_urdu_sindhi_cache_v1'),
  }));

  const [kanjiDetailsMap, setKanjiDetailsMap] = useState<Record<string, KanjiDetails>>(() => ({
    ...EMBEDDED_KANJI,
    ...readRecord<KanjiDetails>('core2000_kanji_cache_v1'),
  }));

  const [loadingWordIds, setLoadingWordIds] = useState<Set<number>>(new Set());
  const [wordErrorMap, setWordErrorMap] = useState<Record<number, string>>({});
  const [loadingKanjis, setLoadingKanjis] = useState<Set<string>>(new Set());
  const [kanjiErrorMap, setKanjiErrorMap] = useState<Record<string, string>>({});

  const [activeWordId, setActiveWordId] = useState<number | null>(null);
  const [activeKanjiChar, setActiveKanjiChar] = useState<string | null>(null);
  const [returnWordId, setReturnWordId] = useState<number | null>(null);

  const [flashcardsOpen, setFlashcardsOpen] = useState(false);
  const [flashcards, setFlashcards] = useState<VocabEntry[]>([]);
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [downloadingHtml, setDownloadingHtml] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const inflightWordRef = useRef<Set<number>>(new Set());
  const inflightKanjiRef = useRef<Set<string>>(new Set());
  const resultsAnchorRef = useRef<HTMLDivElement | null>(null);

  const updateSetting = useCallback(<K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      writeSettings(next);
      return next;
    });
    if (key === 'pageSize' && typeof value === 'number') {
      setVisibleWords(value);
    }
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    writeSettings(DEFAULT_SETTINGS);
    setVisibleWords(DEFAULT_SETTINGS.pageSize);
    setPalette('mocha');
    setDark(true);
    setView('list');
  }, []);

  const clearProgress = useCallback(() => {
    setSavedIds(new Set());
    setPracticeIds(new Set());
    setMemorizedIds(new Set());
    setMemorizedKanjis(new Set());
    writeSet('core2000_saved_ids_v1', new Set());
    writeSet('core2000_practice_ids_v1', new Set());
    writeSet('core2000_memorized_ids_v1', new Set());
    writeSet('core2000_memorized_kanjis_v1', new Set());
  }, []);

  const scrollToResults = useCallback(() => {
    requestAnimationFrame(() => {
      resultsAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleDownloadHtml = useCallback(async (): Promise<string> => {
    if (downloadingHtml) return 'Saving HTML...';
    setDownloadingHtml(true);
    try {
      const isValidStandaloneHtml = (text: string) =>
        text.includes('EMBEDDED_TRANSLATIONS') &&
        text.includes('RAW_VOCAB_TEXT') &&
        text.includes('bootApp');

      let htmlText = '';
      try {
        const res = await fetch('/api/download-single-html', { cache: 'no-store' });
        if (res.ok) {
          const candidate = await res.text();
          if (isValidStandaloneHtml(candidate)) htmlText = candidate;
        }
      } catch {
        // fallback to static standalone HTML
      }
      if (!htmlText) {
        const fallback = await fetch('/Core-2000-Lexicon.html', { cache: 'no-store' });
        if (!fallback.ok) throw new Error('Unable to load standalone HTML file.');
        const candidate = await fallback.text();
        if (!isValidStandaloneHtml(candidate)) {
          throw new Error('Standalone HTML payload is incomplete.');
        }
        htmlText = candidate;
      }

      const snapshot = {
        savedIds: Array.from(savedIds),
        practiceIds: Array.from(practiceIds),
        memorizedIds: Array.from(memorizedIds),
        memorizedKanjis: Array.from(memorizedKanjis),
        theme: dark ? 'dark' : 'light',
        palette,
        view,
        settings,
      };
      const safeJson = JSON.stringify(snapshot).replace(/</g, '\\u003c');
      const stateScript = `<script>window.__INITIAL_STATE__=${safeJson};</script>`;
      if (htmlText.includes('<!-- INITIAL_STATE_SLOT -->')) {
        htmlText = htmlText.replace('<!-- INITIAL_STATE_SLOT -->', () => stateScript);
      } else {
        htmlText = htmlText.replace('<script>', () => `${stateScript}<script>`);
      }

      const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Core-2000-Lexicon.html';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      return 'Core-2000-Lexicon.html downloaded — open in Chrome or Safari.';
    } catch (err) {
      throw err instanceof Error ? err : new Error('Unable to download standalone HTML.');
    } finally {
      setDownloadingHtml(false);
    }
  }, [downloadingHtml, savedIds, practiceIds, memorizedIds, memorizedKanjis, dark, palette, view, settings]);

  const handleDownloadPrintableBook = useCallback(() => {
    const html = buildPrintableVocabHtml({
      title: 'Core 2000 Japanese Vocabulary & Kanji Book',
      subtitle: 'Complete Core 2000 Lexicon Reference (English, Urdu & Sindhi)',
      entries: ENTRIES,
      wordTranslations,
      kanjiDetailsMap,
    });
    triggerBlobDownload(
      new Blob([html], { type: 'text/html;charset=utf-8' }),
      'Core-2000-Printable-Book.html'
    );
  }, [wordTranslations, kanjiDetailsMap]);

  const handleDownloadSelectedPractice = useCallback(() => {
    const selected = ENTRIES.filter((e) => practiceIds.has(e.id));
    if (selected.length === 0) return;
    const html = buildPrintableVocabHtml({
      title: 'My Practice Selected Words',
      subtitle: 'Selected Japanese Practice Study Sheet',
      entries: selected,
      wordTranslations,
      kanjiDetailsMap,
    });
    triggerBlobDownload(
      new Blob([html], { type: 'text/html;charset=utf-8' }),
      'Core-2000-Selected-Practice.html'
    );
  }, [practiceIds, wordTranslations, kanjiDetailsMap]);

  const handleDownloadSourceZip = useCallback(async () => {
    const res = await fetch('/api/download-source-zip', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Unable to download source code ZIP.');
    }
    const blob = await res.blob();
    triggerBlobDownload(blob, 'Core-2000-Lexicon-Source.zip');
  }, []);

  const handleExportBackupJson = useCallback(() => {
    const payload: BackupPayload = {
      app: 'Core 2000 Lexicon',
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: {
        memorizedIds: Array.from(memorizedIds),
        memorizedKanjis: Array.from(memorizedKanjis),
        practiceIds: Array.from(practiceIds),
        savedIds: Array.from(savedIds),
      },
      appearance: {
        theme: dark ? 'dark' : 'light',
        palette,
        view,
        settings,
      },
      vocabulary: ENTRIES,
      kanjiIndex: KANJI_CATALOG,
      translations: wordTranslations,
      kanjiDetails: kanjiDetailsMap,
    };
    exportBackupJsonFile(payload);
  }, [
    memorizedIds,
    memorizedKanjis,
    practiceIds,
    savedIds,
    dark,
    palette,
    view,
    settings,
    wordTranslations,
    kanjiDetailsMap,
  ]);

  const handleImportBackupJson = useCallback(async (file: File): Promise<string> => {
    const text = await file.text();
    const parsed = JSON.parse(text) as Partial<BackupPayload>;
    if (!parsed || typeof parsed !== 'object' || !parsed.progress) {
      throw new Error('Invalid Core 2000 backup JSON format.');
    }
    const nextMemo = new Set<number>(
      Array.isArray(parsed.progress.memorizedIds) ? parsed.progress.memorizedIds.map(Number) : []
    );
    const nextKanji = new Set<string>(
      Array.isArray(parsed.progress.memorizedKanjis) ? parsed.progress.memorizedKanjis.map(String) : []
    );
    const nextPrac = new Set<number>(
      Array.isArray(parsed.progress.practiceIds) ? parsed.progress.practiceIds.map(Number) : []
    );
    const nextSaved = new Set<number>(
      Array.isArray(parsed.progress.savedIds) ? parsed.progress.savedIds.map(Number) : []
    );
    setMemorizedIds(nextMemo);
    setMemorizedKanjis(nextKanji);
    setPracticeIds(nextPrac);
    setSavedIds(nextSaved);
    writeSet('core2000_memorized_ids_v1', nextMemo);
    writeSet('core2000_memorized_kanjis_v1', nextKanji);
    writeSet('core2000_practice_ids_v1', nextPrac);
    writeSet('core2000_saved_ids_v1', nextSaved);

    if (parsed.appearance) {
      if (parsed.appearance.theme === 'dark' || parsed.appearance.theme === 'light') {
        setDark(parsed.appearance.theme === 'dark');
      }
      if (
        parsed.appearance.palette === 'mocha' ||
        parsed.appearance.palette === 'indigo' ||
        parsed.appearance.palette === 'matcha'
      ) {
        setPalette(parsed.appearance.palette);
      }
      if (parsed.appearance.view === 'list' || parsed.appearance.view === 'grid') {
        setView(parsed.appearance.view);
      }
      if (parsed.appearance.settings) {
        const merged = { ...DEFAULT_SETTINGS, ...parsed.appearance.settings };
        setSettings(merged);
        writeSettings(merged);
        setVisibleWords(merged.pageSize);
      }
    }
    return `Restored ${nextMemo.size} memorized words, ${nextKanji.size} Kanji, and ${nextPrac.size} practice items.`;
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('core2000_theme_v2', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  useEffect(() => {
    try {
      localStorage.setItem('core2000_view_v1', view);
    } catch {
      // ignore
    }
  }, [view]);

  useEffect(() => {
    if (palette === 'mocha') {
      delete document.documentElement.dataset.palette;
    } else {
      document.documentElement.dataset.palette = palette;
    }
    try {
      localStorage.setItem('core2000_palette_v1', palette);
    } catch {
      // ignore
    }
  }, [palette]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.glowColor === 'blue') delete root.dataset.glow;
    else root.dataset.glow = settings.glowColor;
    root.dataset.washi = settings.washiTexture ? 'on' : 'off';
    root.dataset.motion = settings.animations ? 'on' : 'off';
    if (settings.fontScale === 'normal') delete root.dataset.fontScale;
    else root.dataset.fontScale = settings.fontScale;
    if (settings.cardDensity === 'comfortable') delete root.dataset.density;
    else root.dataset.density = settings.cardDensity;
  }, [settings]);

  // Hydrate server-side cached Urdu/Sindhi meanings on mount
  useEffect(() => {
    let active = true;
    fetch('/api/translations')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.words && typeof data.words === 'object') {
          setWordTranslations((prev) => {
            const merged = { ...prev, ...data.words };
            writeRecord('core2000_urdu_sindhi_cache_v1', merged);
            return merged;
          });
        }
        if (data.kanji && typeof data.kanji === 'object') {
          setKanjiDetailsMap((prev) => {
            const merged = { ...prev, ...data.kanji };
            writeRecord('core2000_kanji_cache_v1', merged);
            return merged;
          });
        }
      })
      .catch(() => {
        // silent fallback to local + on-demand translation
      });
    return () => {
      active = false;
    };
  }, []);

  const isKanjiMode =
    section === 'kanji' || (section === 'memorized' && memorizedTab === 'kanji');

  const fetchWordTranslation = useCallback(
    async (entry: VocabEntry) => {
      const key = String(entry.id);
      if (wordTranslations[key]?.urduMeaning && wordTranslations[key]?.sindhiMeaning) {
        return;
      }
      if (inflightWordRef.current.has(entry.id)) return;
      inflightWordRef.current.add(entry.id);

      setLoadingWordIds((prev) => new Set(prev).add(entry.id));
      setWordErrorMap((prev) => {
        const next = { ...prev };
        delete next[entry.id];
        return next;
      });

      try {
        const res = await fetch('/api/translate-word', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: entry.id,
            word: entry.word,
            reading: entry.reading,
            meaning: entry.meaning,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Translation request failed.');
        }
        if (data.urduMeaning && data.sindhiMeaning) {
          setWordTranslations((prev) => {
            const next = {
              ...prev,
              [key]: {
                urduMeaning: data.urduMeaning,
                sindhiMeaning: data.sindhiMeaning,
              },
            };
            writeRecord('core2000_urdu_sindhi_cache_v1', next);
            return next;
          });
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to fetch Urdu & Sindhi meaning.';
        setWordErrorMap((prev) => ({ ...prev, [entry.id]: msg }));
      } finally {
        inflightWordRef.current.delete(entry.id);
        setLoadingWordIds((prev) => {
          const next = new Set(prev);
          next.delete(entry.id);
          return next;
        });
      }
    },
    [wordTranslations]
  );

  const prefetchWordsBatch = useCallback(
    async (entries: VocabEntry[]) => {
      const missing = entries.filter(
        (e) =>
          !(wordTranslations[String(e.id)]?.urduMeaning && wordTranslations[String(e.id)]?.sindhiMeaning) &&
          !inflightWordRef.current.has(e.id)
      );
      if (missing.length === 0) return;

      const batch = missing.slice(0, 6);
      batch.forEach((e) => inflightWordRef.current.add(e.id));

      try {
        const res = await fetch('/api/translate-words-batch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: batch.map((e) => ({
              id: e.id,
              word: e.word,
              reading: e.reading,
              meaning: e.meaning,
            })),
          }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data?.translations && typeof data.translations === 'object') {
          setWordTranslations((prev) => {
            const next = { ...prev, ...data.translations };
            writeRecord('core2000_urdu_sindhi_cache_v1', next);
            return next;
          });
        }
      } catch {
        // background prefetch failures are non-fatal
      } finally {
        batch.forEach((e) => inflightWordRef.current.delete(e.id));
      }
    },
    [wordTranslations]
  );

  const fetchKanjiTranslation = useCallback(
    async (kanji: string) => {
      if (kanjiDetailsMap[kanji]?.urduMeaning && kanjiDetailsMap[kanji]?.sindhiMeaning) {
        return;
      }
      if (inflightKanjiRef.current.has(kanji)) return;
      inflightKanjiRef.current.add(kanji);

      setLoadingKanjis((prev) => new Set(prev).add(kanji));
      setKanjiErrorMap((prev) => {
        const next = { ...prev };
        delete next[kanji];
        return next;
      });

      try {
        const res = await fetch('/api/translate-kanji', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kanji }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Kanji translation failed.');
        }
        if (data.urduMeaning && data.sindhiMeaning) {
          setKanjiDetailsMap((prev) => {
            const next = { ...prev, [kanji]: data };
            writeRecord('core2000_kanji_cache_v1', next);
            return next;
          });
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to fetch Kanji details.';
        setKanjiErrorMap((prev) => ({ ...prev, [kanji]: msg }));
      } finally {
        inflightKanjiRef.current.delete(kanji);
        setLoadingKanjis((prev) => {
          const next = new Set(prev);
          next.delete(kanji);
          return next;
        });
      }
    },
    [kanjiDetailsMap]
  );

  const filteredWords = useMemo(() => {
    let base = ENTRIES;
    if (section === 'practice') {
      base = ENTRIES.filter((e) => practiceIds.has(e.id));
    } else if (section === 'memorized') {
      base = ENTRIES.filter((e) => memorizedIds.has(e.id));
    } else {
      if (range === '1-500') base = base.filter((e) => e.id <= 500);
      else if (range === '501-1000') base = base.filter((e) => e.id >= 501 && e.id <= 1000);
      else if (range === '1001-1500') base = base.filter((e) => e.id >= 1001 && e.id <= 1500);
      else if (range === '1501-2007') base = base.filter((e) => e.id >= 1501);
      else if (range === 'saved') base = base.filter((e) => savedIds.has(e.id));

      if (wordMemo === 'memorized') base = base.filter((e) => memorizedIds.has(e.id));
      else if (wordMemo === 'unmemorized') base = base.filter((e) => !memorizedIds.has(e.id));
    }

    if (script !== 'all') base = base.filter((e) => e.scriptType === script);

    const q = query.trim().toLowerCase();
    if (q) {
      const rankMatch = q.match(/^#?(\d+)$/);
      base = base.filter((e) => {
        if (rankMatch && String(e.id) === rankMatch[1]) return true;
        if (e.searchBlob.includes(q)) return true;
        const t = wordTranslations[String(e.id)];
        if (t && (t.urduMeaning.includes(q) || t.sindhiMeaning.includes(q))) return true;
        return false;
      });
    }

    const sorted = [...base];
    if (sort === 'rank-desc') sorted.sort((a, b) => b.id - a.id);
    else if (sort === 'alpha') sorted.sort((a, b) => a.meaning.localeCompare(b.meaning));
    else sorted.sort((a, b) => a.id - b.id);
    return sorted;
  }, [section, practiceIds, memorizedIds, range, savedIds, wordMemo, script, query, sort, wordTranslations]);

  const filteredKanji = useMemo(() => {
    let base = KANJI_CATALOG;
    if (section === 'memorized') {
      base = base.filter((k) => memorizedKanjis.has(k.kanji));
    } else if (kanjiMemo === 'memorized') {
      base = base.filter((k) => memorizedKanjis.has(k.kanji));
    } else if (kanjiMemo === 'unmemorized') {
      base = base.filter((k) => !memorizedKanjis.has(k.kanji));
    }

    if (jlpt !== 'all') base = base.filter((k) => k.jlpt === jlpt);

    const q = kanjiQuery.trim().toLowerCase();
    if (q) {
      base = base.filter((k) => {
        if (k.kanji.includes(q)) return true;
        const c = kanjiDetailsMap[k.kanji];
        return (
          c &&
          `${c.englishMeaning} ${c.onyomi} ${c.kunyomi} ${c.urduMeaning} ${c.sindhiMeaning}`
            .toLowerCase()
            .includes(q)
        );
      });
    }
    return base;
  }, [section, memorizedKanjis, kanjiMemo, jlpt, kanjiQuery, kanjiDetailsMap]);

  // Automatically fetch translation when a word page opens + prefetch neighbors & Kanji breakdown
  useEffect(() => {
    if (activeWordId == null) return;
    const entry = ENTRY_BY_ID.get(activeWordId);
    if (!entry) return;
    fetchWordTranslation(entry);
    entry.kanjiChars.forEach((k) => {
      fetchKanjiTranslation(k);
    });

    const idx = filteredWords.findIndex((x) => x.id === activeWordId);
    if (idx >= 0) {
      const neighbors = [
        filteredWords[idx + 1],
        filteredWords[idx + 2],
        filteredWords[idx - 1],
      ].filter((x): x is VocabEntry => Boolean(x));
      if (neighbors.length > 0) {
        prefetchWordsBatch(neighbors);
      }
    }
  }, [activeWordId, filteredWords, fetchWordTranslation, fetchKanjiTranslation, prefetchWordsBatch]);

  // Automatically fetch Kanji details when Kanji page opens
  useEffect(() => {
    if (!activeKanjiChar) return;
    fetchKanjiTranslation(activeKanjiChar);
  }, [activeKanjiChar, fetchKanjiTranslation]);

  // Automatically fetch translations for active flashcard & next cards
  useEffect(() => {
    if (!flashcardsOpen || flashcards.length === 0) return;
    const current = flashcards[fcIndex];
    if (current) {
      fetchWordTranslation(current);
      const upcoming = flashcards.slice(fcIndex + 1, fcIndex + 4);
      if (upcoming.length > 0) prefetchWordsBatch(upcoming);
    }
  }, [flashcardsOpen, flashcards, fcIndex, fetchWordTranslation, prefetchWordsBatch]);

  const toggleWordMemo = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMemorizedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      writeSet('core2000_memorized_ids_v1', next);
      return next;
    });
  };

  const toggleKanjiMemo = (k: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMemorizedKanjis((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      writeSet('core2000_memorized_kanjis_v1', next);
      return next;
    });
  };

  const togglePractice = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setPracticeIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      writeSet('core2000_practice_ids_v1', next);
      return next;
    });
  };

  const toggleSave = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      writeSet('core2000_saved_ids_v1', next);
      return next;
    });
  };

  const speakJapanese = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !window.speechSynthesis || !text) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      u.rate = settings.speechRate;
      window.speechSynthesis.speak(u);
    },
    [settings.speechRate]
  );

  const resetAllFilters = () => {
    setQuery('');
    setKanjiQuery('');
    setRange('all');
    setWordMemo('all');
    setKanjiMemo('all');
    setScript('all');
    setJlpt('all');
    setSort('rank-asc');
  };

  const openRandom = () => {
    if (isKanjiMode) {
      if (filteredKanji.length) {
        const pick = filteredKanji[Math.floor(Math.random() * filteredKanji.length)];
        setActiveKanjiChar(pick.kanji);
      }
    } else if (filteredWords.length) {
      const pick = filteredWords[Math.floor(Math.random() * filteredWords.length)];
      setActiveWordId(pick.id);
    }
  };

  const openFlashcards = () => {
    const deck = filteredWords.slice(0, 200);
    setFlashcards(deck);
    setFcIndex(0);
    setFcFlipped(false);
    setFlashcardsOpen(true);
  };

  const shuffleFlashcards = () => {
    setFlashcards((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
    setFcIndex(0);
    setFcFlipped(false);
  };

  const totalMemo = memorizedIds.size + memorizedKanjis.size;
  const activeWordEntry = activeWordId != null ? ENTRY_BY_ID.get(activeWordId) ?? null : null;
  const activeWordIndex =
    activeWordEntry != null ? filteredWords.findIndex((x) => x.id === activeWordEntry.id) : -1;

  const activeKanjiItem = activeKanjiChar ? KANJI_BY_CHAR.get(activeKanjiChar) ?? null : null;
  const activeKanjiIndex =
    activeKanjiItem != null ? filteredKanji.findIndex((x) => x.kanji === activeKanjiItem.kanji) : -1;

  const relatedWordsForKanji = useMemo(() => {
    if (!activeKanjiItem) return [];
    return ENTRIES.filter((e) => e.kanjiChars.includes(activeKanjiItem.kanji)).slice(0, 12);
  }, [activeKanjiItem]);

  const wordsSlice = filteredWords.slice(0, visibleWords);
  const kanjiSlice = filteredKanji.slice(0, visibleKanji);

  const heroTitle =
    section === 'dictionary'
      ? 'Search 2,000 Core Japanese Words'
      : section === 'practice'
      ? `Practice Words (${practiceIds.size})`
      : section === 'kanji'
      ? `Core 2000 Kanji Index (${KANJI_CATALOG.length.toLocaleString()})`
      : `Memorized Collection (${totalMemo})`;

  const currentSearchValue = isKanjiMode ? kanjiQuery : query;
  const hasActiveFilters = isKanjiMode
    ? jlpt !== 'all' || kanjiMemo !== 'all' || Boolean(kanjiQuery)
    : range !== 'all' || wordMemo !== 'all' || script !== 'all' || Boolean(query);

  const sectionLabel =
    section === 'dictionary'
      ? 'Back to Dictionary'
      : section === 'practice'
      ? 'Back to Practice'
      : section === 'kanji'
      ? 'Back to Kanji Index'
      : 'Back to Memorized';

  const closeDetailPages = () => {
    setActiveWordId(null);
    setActiveKanjiChar(null);
    setReturnWordId(null);
  };

  return (
    <div className="min-h-screen">
      {/* 3-Zone Top Header Bar */}
      <header className="sticky top-0 z-30 bg-[var(--bg-header)] frosted-glass border-b border-[var(--border-hairline)]">
        <div className="max-w-[1152px] mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 md:flex-initial">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation and settings menu"
              title="Menu & Settings"
              className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] surface-card hover:border-[var(--accent)] inline-flex items-center justify-center cursor-pointer transition-all shrink-0"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                closeDetailPages();
                setSection('dictionary');
                resetAllFilters();
              }}
              className="font-display text-sm sm:text-lg font-semibold text-[var(--text-primary)] min-w-0 cursor-pointer bg-transparent border-0 p-0 flex items-center gap-1.5 sm:gap-2"
            >
              <span className="inline-flex w-7 h-7 rounded-lg btn-theme-accent items-center justify-center text-xs font-jp font-bold shrink-0">
                語
              </span>
              <span className="truncate">Core 2000 Lexicon</span>
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-6 shrink-0" aria-label="Primary sections">
            {(
              [
                ['dictionary', 'Dictionary'],
                ['practice', `Practice (${practiceIds.size})`],
                ['kanji', `Kanji (${KANJI_CATALOG.length})`],
                ['memorized', `Memorized (${totalMemo})`],
              ] as const
            ).map(([sec, label]) => (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  closeDetailPages();
                  setSection(sec);
                }}
                className={`text-sm whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 py-1 transition-colors ${
                  !activeWordEntry && !activeKanjiItem && section === sec
                    ? 'text-[var(--text-primary)] font-semibold underline decoration-[var(--accent)] decoration-2 underline-offset-8'
                    : 'text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              title="Download Program, Offline HTML, Book, Source ZIP & Backup"
              aria-label="Open download menu"
              className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-medium surface-card hover:border-[var(--accent)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[var(--accent)]" />
              <span className="hidden lg:inline">Download</span>
            </button>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              title={dark ? 'Switch to Light Mode' : 'Switch to Mocha Dark Mode'}
              aria-label={dark ? 'Switch to Light Mode' : 'Switch to Mocha Dark Mode'}
              className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-medium surface-card hover:border-[var(--accent)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dark ? (
                <Sun className="w-4 h-4 text-[var(--accent-soft)]" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--accent)]" />
              )}
              <span className="hidden lg:inline">{dark ? 'Light' : 'Dark'}</span>
            </button>
            <PWAInstallButton />
            <button
              type="button"
              disabled={!isKanjiMode && filteredWords.length === 0}
              onClick={openFlashcards}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl btn-theme-accent text-xs sm:text-sm font-semibold hover:opacity-95 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Flashcards
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1152px] mx-auto px-3 sm:px-5 pt-6 sm:pt-8 pb-16 overflow-x-clip">
        {activeKanjiItem ? (
          <KanjiDetailPage
            item={activeKanjiItem}
            backLabel={returnWordId != null ? 'Back to Word' : sectionLabel}
            details={kanjiDetailsMap[activeKanjiItem.kanji]}
            isLoading={loadingKanjis.has(activeKanjiItem.kanji)}
            error={kanjiErrorMap[activeKanjiItem.kanji] ?? null}
            isMemorized={memorizedKanjis.has(activeKanjiItem.kanji)}
            hasPrev={activeKanjiIndex > 0}
            hasNext={activeKanjiIndex >= 0 && activeKanjiIndex < filteredKanji.length - 1}
            relatedWords={relatedWordsForKanji}
            wordTranslations={wordTranslations}
            onBack={() => {
              setActiveKanjiChar(null);
              if (returnWordId != null) {
                setActiveWordId(returnWordId);
                setReturnWordId(null);
              }
            }}
            onRetryKanji={fetchKanjiTranslation}
            onToggleMemorized={(k) => toggleKanjiMemo(k)}
            onFindWords={(k) => {
              closeDetailPages();
              setSection('dictionary');
              setQuery(k);
              setVisibleWords(settings.pageSize);
              setTimeout(scrollToResults, 60);
            }}
            onOpenWord={(id) => {
              setActiveKanjiChar(null);
              setReturnWordId(null);
              setActiveWordId(id);
            }}
            onSpeak={speakJapanese}
            onStep={(dir) => {
              if (activeKanjiIndex >= 0 && filteredKanji[activeKanjiIndex + dir]) {
                setReturnWordId(null);
                setActiveKanjiChar(filteredKanji[activeKanjiIndex + dir].kanji);
              }
            }}
          />
        ) : activeWordEntry ? (
          <WordDetailPage
            entry={activeWordEntry}
            backLabel={sectionLabel}
            translation={wordTranslations[String(activeWordEntry.id)]}
            isLoading={loadingWordIds.has(activeWordEntry.id)}
            error={wordErrorMap[activeWordEntry.id] ?? null}
            isMemorized={memorizedIds.has(activeWordEntry.id)}
            isPractice={practiceIds.has(activeWordEntry.id)}
            isSaved={savedIds.has(activeWordEntry.id)}
            hasPrev={activeWordIndex > 0}
            hasNext={activeWordIndex >= 0 && activeWordIndex < filteredWords.length - 1}
            rubyFurigana={settings.rubyFurigana}
            kanjiCatalogByChar={KANJI_BY_CHAR}
            kanjiDetailsMap={kanjiDetailsMap}
            loadingKanjis={loadingKanjis}
            onBack={() => closeDetailPages()}
            onRetryTranslation={fetchWordTranslation}
            onToggleMemorized={(id) => toggleWordMemo(id)}
            onTogglePractice={(id) => togglePractice(id)}
            onToggleSaved={(id) => toggleSave(id)}
            onSpeak={speakJapanese}
            onOpenKanji={(k) => {
              setReturnWordId(activeWordEntry.id);
              setActiveWordId(null);
              setActiveKanjiChar(k);
            }}
            onStep={(dir) => {
              if (activeWordIndex >= 0 && filteredWords[activeWordIndex + dir]) {
                setActiveWordId(filteredWords[activeWordIndex + dir].id);
              }
            }}
          />
        ) : (
          <div className="page-enter">
        {/* Hero & Search */}
        <section className="max-w-[780px] mb-6">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card">
            {(
              [
                ['dictionary', `Dictionary (${ENTRIES.length.toLocaleString()})`],
                ['practice', `Practice (${practiceIds.size})`],
                ['kanji', `Kanji (${KANJI_CATALOG.length.toLocaleString()})`],
                ['memorized', `Memorized (${totalMemo})`],
              ] as const
            ).map(([sec, label]) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSection(sec)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  section === sec
                    ? sec === 'memorized'
                      ? 'tick-btn-checked font-semibold'
                      : 'btn-theme-accent font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {section === 'memorized' && (
            <div className="mt-3">
              <div className="inline-flex gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card">
                <button
                  type="button"
                  onClick={() => setMemorizedTab('words')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                    memorizedTab === 'words'
                      ? 'btn-theme-accent font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Memorized Words ({memorizedIds.size})
                </button>
                <button
                  type="button"
                  onClick={() => setMemorizedTab('kanji')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                    memorizedTab === 'kanji'
                      ? 'btn-theme-accent font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Memorized Kanji ({memorizedKanjis.size})
                </button>
              </div>
            </div>
          )}

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-6 mb-2 text-[var(--text-primary)] text-balance">
            {section === 'dictionary' ? (
              <>
                Search <span className="italic text-[var(--accent-soft)] underline decoration-[var(--accent)]/60 decoration-2 underline-offset-4">2,000 Core</span> Japanese Words
              </>
            ) : (
              heroTitle
            )}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-5">
            Tap any word or Kanji to view Furigana, Romaji, English, Urdu, and Sindhi meanings. Use the round check to track your memorized progress.
          </p>

          <div className="p-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-panel">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (settings.autoScrollSearch) scrollToResults();
              }}
              className="relative flex items-center rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] focus-within:border-[var(--accent)] transition-colors"
            >
              <Search className="w-4 h-4 text-[var(--text-muted)] ml-3.5 shrink-0" />
              <input
                type="search"
                value={currentSearchValue}
                onChange={(e) => {
                  if (isKanjiMode) {
                    setKanjiQuery(e.target.value);
                    setVisibleKanji(120);
                  } else {
                    setQuery(e.target.value);
                    setVisibleWords(settings.pageSize);
                  }
                }}
                placeholder={
                  isKanjiMode
                    ? 'Search Kanji (e.g. "水", "water", "みず")...'
                    : 'Search words (e.g. "water", "mizu", "食べる", "#46")...'
                }
                className="w-full py-3 pl-3 pr-2 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-base focus:outline-none"
              />
              {currentSearchValue && (
                <button
                  type="button"
                  onClick={() => (isKanjiMode ? setKanjiQuery('') : setQuery(''))}
                  className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search and scroll to results"
                className="mr-1.5 w-9 h-9 rounded-lg btn-theme-accent inline-flex items-center justify-center shrink-0 cursor-pointer hover:opacity-95 active:scale-95 transition-all"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {section === 'dictionary' && (
            <div className="flex flex-wrap items-center gap-2.5 mt-3 text-xs text-[var(--text-muted)]">
              <span>Try searching:</span>
              {['water', 'mizu', '食べる', 'train', '#100', '天気'].map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setQuery(example);
                    setVisibleWords(settings.pageSize);
                    if (settings.autoScrollSearch) scrollToResults();
                  }}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  {example}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Filters Toolbar */}
        <section className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 mb-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-panel">
          <div className="flex flex-wrap items-center gap-2.5">
            {isKanjiMode ? (
              <>
                <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
                  {(['all', 'N5', 'N4', 'N3', 'N2+'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setJlpt(lvl);
                        setVisibleKanji(120);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                        jlpt === lvl
                          ? 'btn-theme-accent font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {lvl === 'all' ? 'All' : lvl}
                    </button>
                  ))}
                </div>
                {section === 'kanji' && (
                  <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
                    {(
                      [
                        ['all', 'All'],
                        ['unmemorized', 'Unmemorized'],
                        ['memorized', `Memorized (${memorizedKanjis.size})`],
                      ] as const
                    ).map(([id, lbl]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setKanjiMemo(id);
                          setVisibleKanji(120);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                          kanjiMemo === id
                            ? 'btn-theme-accent font-semibold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                {section === 'dictionary' && (
                  <>
                    <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
                      {(
                        [
                          ['all', 'All'],
                          ['1-500', '1–500'],
                          ['501-1000', '501–1000'],
                          ['1001-1500', '1001–1500'],
                          ['1501-2007', '1501–2007'],
                          ['saved', `Saved (${savedIds.size})`],
                        ] as const
                      ).map(([id, lbl]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setRange(id);
                            setVisibleWords(settings.pageSize);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                            range === id
                              ? 'btn-theme-accent font-semibold'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
                      {(
                        [
                          ['all', 'All'],
                          ['unmemorized', 'Unmemorized'],
                          ['memorized', `Memorized (${memorizedIds.size})`],
                        ] as const
                      ).map(([id, lbl]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setWordMemo(id);
                            setVisibleWords(settings.pageSize);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                            wordMemo === id
                              ? 'btn-theme-accent font-semibold'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
                  {(
                    [
                      ['all', 'All Scripts'],
                      ['kanji', 'Kanji'],
                      ['hiragana', 'Hiragana'],
                      ['katakana', 'Katakana'],
                    ] as const
                  ).map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setScript(id);
                        setVisibleWords(settings.pageSize);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                        script === id
                          ? 'btn-theme-accent font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!isKanjiMode && (
              <>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  className="px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] text-xs font-medium cursor-pointer focus:outline-none focus:border-[var(--accent)]"
                  aria-label="Sort words"
                >
                  <option value="rank-asc">Rank: 1 → 2007</option>
                  <option value="rank-desc">Rank: 2007 → 1</option>
                  <option value="alpha">Meaning: A → Z</option>
                </select>

                <div className="inline-flex gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
                  {(['list', 'grid'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setView(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap cursor-pointer transition-all ${
                        view === v
                          ? 'btn-theme-accent font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]"
              role="group"
              aria-label="Theme color preset"
            >
              {(
                [
                  ['mocha', 'Mocha'],
                  ['indigo', 'Indigo'],
                  ['matcha', 'Matcha'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPalette(id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap cursor-pointer transition-all ${
                    palette === id
                      ? 'btn-theme-accent font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={openRandom}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5 text-[var(--accent)]" />
              Random
            </button>
          </div>
        </section>

        {/* Meta Summary & Slim Blue-Glow Progress Bar */}
        <div
          ref={resultsAnchorRef}
          className="scroll-mt-20 flex flex-col gap-2.5 mb-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)] font-mono-num">
            <div>
              {isKanjiMode
                ? `${filteredKanji.length} Kanji shown · Memorized: ${memorizedKanjis.size} / ${KANJI_CATALOG.length} (${(
                    (memorizedKanjis.size / KANJI_CATALOG.length) *
                    100
                  ).toFixed(1)}%)`
                : `${filteredWords.length.toLocaleString()} words shown · Memorized: ${memorizedIds.size} / ${ENTRIES.length} (${(
                    (memorizedIds.size / ENTRIES.length) *
                    100
                  ).toFixed(1)}%)`}
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] text-xs font-medium surface-card cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
          {settings.showProgressBar && (
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={
                isKanjiMode
                  ? Math.round((memorizedKanjis.size / KANJI_CATALOG.length) * 100)
                  : Math.round((memorizedIds.size / ENTRIES.length) * 100)
              }
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={isKanjiMode ? 'Kanji memorized progress' : 'Words memorized progress'}
            >
              <div
                className="progress-fill-blue"
                style={{
                  width: `${Math.min(
                    100,
                    isKanjiMode
                      ? (memorizedKanjis.size / KANJI_CATALOG.length) * 100
                      : (memorizedIds.size / ENTRIES.length) * 100
                  )}%`,
                }}
              />
            </div>
          )}
        </div>

        {/* Results */}
        {isKanjiMode ? (
          filteredKanji.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card p-12 text-center text-sm text-[var(--text-muted)]">
              No matching Kanji found.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3.5">
                {kanjiSlice.map((item) => {
                  const memo = memorizedKanjis.has(item.kanji);
                  return (
                    <div
                      key={item.kanji}
                      onClick={() => setActiveKanjiChar(item.kanji)}
                      className={`flex flex-col items-center justify-between p-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card cursor-pointer text-center hover:-translate-y-0.5 hover:border-[var(--accent)] transition-all ${
                        memo ? 'memorized-surface' : ''
                      }`}
                    >
                      <div className="w-full flex items-center justify-between">
                        <button
                          type="button"
                          onClick={(e) => toggleKanjiMemo(item.kanji, e)}
                          className={`w-6 h-6 rounded-full inline-flex items-center justify-center border-2 cursor-pointer transition-all ${
                            memo
                              ? 'tick-btn-checked'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:border-blue-400 hover:text-blue-500 dark:hover:text-sky-300'
                          }`}
                          aria-label="Mark Kanji memorized"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                        </button>
                        <span className="font-mono-num text-[11px] font-semibold">
                          {item.jlpt}
                        </span>
                      </div>
                      <div className="font-jp text-3xl font-bold my-2">{item.kanji}</div>
                      <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                        {item.wordCount} words
                      </div>
                    </div>
                  );
                })}
              </div>

              {kanjiSlice.length < filteredKanji.length && (
                <div className="text-center mt-6">
                  <button
                    type="button"
                    onClick={() => setVisibleKanji((v) => v + 120)}
                    className="px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                  >
                    Show more Kanji ({filteredKanji.length - kanjiSlice.length} remaining)
                  </button>
                </div>
              )}
            </>
          )
        ) : filteredWords.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card p-12 text-center text-sm text-[var(--text-muted)]">
            No matching vocabulary words found.
          </div>
        ) : view === 'list' ? (
          <>
            <div className="hidden sm:grid sm:grid-cols-[minmax(190px,1.05fr)_minmax(160px,0.95fr)_1.4fr_195px] gap-4 px-5 py-3 mb-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card text-xs font-medium text-[var(--text-muted)]">
              <span>Word</span>
              <span>Reading / Romaji</span>
              <span>Meaning</span>
              <span className="text-right">Actions</span>
            </div>

            <div className="flex flex-col gap-3.5">
              {wordsSlice.map((entry) => {
                const memo = memorizedIds.has(entry.id);
                const prac = practiceIds.has(entry.id);
                const saved = savedIds.has(entry.id);
                return (
                  <div
                    key={entry.id}
                    onClick={() => setActiveWordId(entry.id)}
                    className={`grid grid-cols-1 sm:grid-cols-[minmax(190px,1.05fr)_minmax(160px,0.95fr)_1.4fr_195px] gap-2.5 sm:gap-4 px-5 py-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card density-card cursor-pointer transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] ${
                      memo ? 'memorized-surface' : ''
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2">
                      <div>
                        <div className="font-jp jp-word-item text-lg font-bold text-[var(--text-primary)]">
                          <HighlightText text={entry.word} query={query} />
                        </div>
                        <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                          #{entry.id}
                        </div>
                      </div>

                      <div
                        className="flex sm:hidden items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={(e) => togglePractice(entry.id, e)}
                          className={`px-2 py-1 rounded-md border text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                            prac
                              ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-200 border-emerald-500/45'
                              : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {prac ? (section === 'practice' ? 'Remove' : 'Added') : '+ Practice'}
                        </button>
                        <button
                          type="button"
                          onClick={() => speakJapanese(entry.reading || entry.word)}
                          className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] cursor-pointer"
                          aria-label="Pronounce"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => toggleSave(entry.id, e)}
                          className={`p-1.5 rounded-md border cursor-pointer ${
                            saved
                              ? 'text-amber-400 border-amber-400/50'
                              : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                          }`}
                          aria-label="Save word"
                        >
                          <Star className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
                      {settings.showReading && (
                        <span className="font-jp">
                          <HighlightText text={entry.reading} query={query} />
                        </span>
                      )}
                      {settings.showRomaji && (
                        <span className="font-mono-num text-xs text-[var(--text-muted)]">
                          <HighlightText text={entry.romaji} query={query} />
                        </span>
                      )}
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <span className="text-sm text-[var(--text-primary)]">
                        <HighlightText text={entry.meaning} query={query} />
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleWordMemo(entry.id, e)}
                        className={`sm:hidden w-7 h-7 rounded-full inline-flex items-center justify-center border-2 shrink-0 cursor-pointer transition-all ${
                          memo
                            ? 'tick-btn-checked'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:border-blue-400 hover:text-blue-500 dark:hover:text-sky-300'
                        }`}
                        aria-label="Mark memorized"
                      >
                        <Check className="w-4 h-4 stroke-[2.6]" />
                      </button>
                    </div>

                    <div
                      className="hidden sm:flex flex-col items-end justify-between gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => togglePractice(entry.id, e)}
                          className={`px-2 py-1 rounded-md border text-xs font-medium whitespace-nowrap cursor-pointer ${
                            prac
                              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-200 border-emerald-500/45'
                              : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          {prac ? (section === 'practice' ? 'Remove' : 'Added') : '+ Practice'}
                        </button>
                        <button
                          type="button"
                          onClick={() => speakJapanese(entry.reading || entry.word)}
                          className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                          aria-label="Pronounce"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => toggleSave(entry.id, e)}
                          className={`p-1.5 rounded-md border hover:bg-[var(--bg-subtle)] cursor-pointer ${
                            saved
                              ? 'text-amber-400 border-amber-400/50'
                              : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                          }`}
                          aria-label="Save word"
                        >
                          <Star className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => toggleWordMemo(entry.id, e)}
                        className={`w-7 h-7 rounded-full inline-flex items-center justify-center border-2 cursor-pointer transition-all ${
                          memo
                            ? 'tick-btn-checked'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:border-blue-400 hover:text-blue-500 dark:hover:text-sky-300'
                        }`}
                        aria-label="Mark memorized"
                      >
                        <Check className="w-4 h-4 stroke-[2.6]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {wordsSlice.length < filteredWords.length && (
              <div className="text-center mt-6">
                <button
                  type="button"
                  onClick={() => setVisibleWords((v) => v + settings.pageSize)}
                  className="px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  Show more ({filteredWords.length - wordsSlice.length} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {wordsSlice.map((entry) => {
                const memo = memorizedIds.has(entry.id);
                const prac = practiceIds.has(entry.id);
                const saved = savedIds.has(entry.id);
                return (
                  <article
                    key={entry.id}
                    onClick={() => setActiveWordId(entry.id)}
                    className={`flex flex-col justify-between p-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card density-card cursor-pointer hover:-translate-y-0.5 hover:border-[var(--accent)] transition-all ${
                      memo ? 'memorized-surface' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                          #{entry.id} · {entry.scriptType}
                        </span>
                        <div
                          className="flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={(e) => togglePractice(entry.id, e)}
                            className={`px-2 py-1 rounded-md border text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                              prac
                                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-200 border-emerald-500/45'
                                : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            {prac ? (section === 'practice' ? 'Remove' : 'Added') : '+ Practice'}
                          </button>
                          <button
                            type="button"
                            onClick={() => speakJapanese(entry.reading || entry.word)}
                            className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                            aria-label="Pronounce"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => toggleSave(entry.id, e)}
                            className={`p-1.5 rounded-md border hover:bg-[var(--bg-subtle)] cursor-pointer ${
                              saved
                                ? 'text-amber-400 border-amber-400/50'
                                : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                            }`}
                            aria-label="Save word"
                          >
                            <Star className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>

                      <div className="font-jp jp-word-item text-2xl font-bold text-[var(--text-primary)]">
                        <HighlightText text={entry.word} query={query} />
                      </div>
                      {(settings.showReading || settings.showRomaji) && (
                        <div className="mt-1 text-sm text-[var(--text-secondary)]">
                          {settings.showReading && (
                            <span className="font-jp">
                              <HighlightText text={entry.reading} query={query} />
                            </span>
                          )}{' '}
                          {settings.showRomaji && (
                            <span className="font-mono-num text-xs text-[var(--text-muted)]">
                              (<HighlightText text={entry.romaji} query={query} />)
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-end justify-between gap-3">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        <HighlightText text={entry.meaning} query={query} />
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleWordMemo(entry.id, e)}
                        className={`w-7 h-7 rounded-full inline-flex items-center justify-center border-2 shrink-0 cursor-pointer transition-all ${
                          memo
                            ? 'tick-btn-checked'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:border-blue-400 hover:text-blue-500 dark:hover:text-sky-300'
                        }`}
                        aria-label="Mark memorized"
                      >
                        <Check className="w-4 h-4 stroke-[2.6]" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {wordsSlice.length < filteredWords.length && (
              <div className="text-center mt-6">
                <button
                  type="button"
                  onClick={() => setVisibleWords((v) => v + settings.pageSize)}
                  className="px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  Show more ({filteredWords.length - wordsSlice.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
          </div>
        )}
      </main>

      {/* Flashcard Modal */}

      <FlashcardModal
        isOpen={flashcardsOpen}
        cards={flashcards}
        index={fcIndex}
        flipped={fcFlipped}
        translations={wordTranslations}
        loadingWordIds={loadingWordIds}
        onClose={() => setFlashcardsOpen(false)}
        onFlip={() => setFcFlipped((f) => !f)}
        onStep={(dir) => {
          setFcIndex((prev) => Math.max(0, Math.min(flashcards.length - 1, prev + dir)));
          setFcFlipped(false);
        }}
        onShuffle={shuffleFlashcards}
        onSpeak={speakJapanese}
      />

      <SideDrawer
        isOpen={drawerOpen}
        activeSection={section}
        practiceCount={practiceIds.size}
        memorizedCount={totalMemo}
        kanjiCount={KANJI_CATALOG.length}
        dark={dark}
        palette={palette}
        viewMode={view}
        settings={settings}
        onClose={() => setDrawerOpen(false)}
        onNavigateHome={() => {
          closeDetailPages();
          setSection('dictionary');
        }}
        onNavigatePractice={() => {
          closeDetailPages();
          setSection('practice');
        }}
        onNavigateKanji={() => {
          closeDetailPages();
          setSection('kanji');
        }}
        onNavigateMemorized={() => {
          closeDetailPages();
          setSection('memorized');
        }}
        onToggleDark={() => setDark((d) => !d)}
        onChangePalette={setPalette}
        onChangeViewMode={setView}
        onUpdateSetting={updateSetting}
        onResetSettings={resetSettings}
        onClearProgress={clearProgress}
        onDownloadHtml={() => setDownloadModalOpen(true)}
        onSpeakSample={() => speakJapanese('みず、日本語')}
      />

      <DownloadModal
        isOpen={downloadModalOpen}
        practiceCount={practiceIds.size}
        wordCount={ENTRIES.length}
        kanjiCount={KANJI_CATALOG.length}
        downloadingHtml={downloadingHtml}
        onClose={() => setDownloadModalOpen(false)}
        onDownloadOfflineHtml={handleDownloadHtml}
        onDownloadPrintableBook={handleDownloadPrintableBook}
        onDownloadSourceZip={handleDownloadSourceZip}
        onDownloadSelectedPractice={handleDownloadSelectedPractice}
        onExportBackupJson={handleExportBackupJson}
        onImportBackupJson={handleImportBackupJson}
      />

      <OfflineIndicator />
    </div>
  );
}
