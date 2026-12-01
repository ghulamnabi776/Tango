import type { AppSettings, PaletteTheme } from '../types/settings';
import type { KanjiCatalogItem, VocabEntry } from './vocabUtils';
import type { KanjiDetails, WordTranslation } from '../data/vocabData';

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function buildPrintableVocabHtml(params: {
  title: string;
  subtitle: string;
  entries: VocabEntry[];
  wordTranslations: Record<string, WordTranslation>;
  kanjiDetailsMap: Record<string, KanjiDetails>;
}): string {
  const { title, subtitle, entries, wordTranslations, kanjiDetailsMap } = params;
  const rowsHtml = entries
    .map((e) => {
      const t = wordTranslations[String(e.id)];
      const kanjiBreakdown =
        e.kanjiChars.length > 0
          ? `<div class="kanji-row">${e.kanjiChars
              .map((k) => {
                const kd = kanjiDetailsMap[k];
                return `<span class="kanji-chip"><strong>${escapeHtml(k)}</strong> ${escapeHtml(
                  kd ? `${kd.englishMeaning} (${kd.onyomi} / ${kd.kunyomi})` : ''
                )}</span>`;
              })
              .join('')}</div>`
          : '';
      return `
        <article class="entry-card">
          <div class="entry-head">
            <span class="rank">#${String(e.id).padStart(4, '0')} · ${escapeHtml(e.scriptType)}</span>
            <span class="romaji">${escapeHtml(e.romaji)}</span>
          </div>
          <div class="entry-main">
            <div>
              <div class="jp-word">${escapeHtml(e.word)}</div>
              <div class="jp-read">${escapeHtml(e.reading)}</div>
            </div>
            <div class="meanings">
              <div class="en">${escapeHtml(e.meaning)}</div>
              ${
                t?.urduMeaning
                  ? `<div class="ur" dir="rtl" lang="ur">${escapeHtml(t.urduMeaning)}</div>`
                  : ''
              }
              ${
                t?.sindhiMeaning
                  ? `<div class="sd" dir="rtl" lang="sd">${escapeHtml(t.sindhiMeaning)}</div>`
                  : ''
              }
            </div>
          </div>
          ${kanjiBreakdown}
        </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} — Core 2000 Lexicon</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Noto+Nastaliq+Urdu:wght@400;600&family=Noto+Sans+Arabic:wght@400;600&family=Noto+Sans+JP:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px 18px 60px;
      font-family: "Plus Jakarta Sans", "Noto Sans JP", system-ui, sans-serif;
      background: #f6efe6;
      color: #1f1815;
    }
    .wrap { max-width: 960px; margin: 0 auto; }
    .doc-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 20px 24px;
      background: #fffdf9;
      border: 1px solid rgba(164, 120, 100, 0.28);
      border-radius: 16px;
      margin-bottom: 20px;
      box-shadow: 0 10px 24px -10px rgba(72, 48, 34, 0.16);
    }
    .doc-header h1 {
      margin: 0;
      font-family: "Fraunces", Georgia, serif;
      font-size: 1.55rem;
    }
    .doc-header p { margin: 4px 0 0; font-size: 0.88rem; color: #5a483f; }
    .print-btn {
      border: none;
      padding: 10px 18px;
      border-radius: 12px;
      background: linear-gradient(135deg, #b88b76 0%, #a47864 56%, #875f4d 100%);
      color: #fff;
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
    }
    .grid { display: flex; flex-direction: column; gap: 12px; }
    .entry-card {
      background: #fffdf9;
      border: 1px solid rgba(164, 120, 100, 0.24);
      border-radius: 14px;
      padding: 14px 18px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .entry-head {
      display: flex;
      justify-content: space-between;
      font-size: 0.74rem;
      color: #846d62;
      margin-bottom: 6px;
      font-family: ui-monospace, monospace;
    }
    .entry-main {
      display: grid;
      grid-template-columns: minmax(150px, 0.9fr) 1.5fr;
      gap: 14px;
      align-items: start;
    }
    @media (max-width: 600px) {
      .entry-main { grid-template-columns: 1fr; }
    }
    .jp-word { font-family: "Noto Sans JP", sans-serif; font-size: 1.35rem; font-weight: 700; }
    .jp-read { font-family: "Noto Sans JP", sans-serif; font-size: 0.88rem; color: #8d6351; margin-top: 2px; }
    .en { font-size: 0.98rem; font-weight: 600; }
    .ur { font-family: "Noto Nastaliq Urdu", serif; font-size: 1.15rem; line-height: 2.1; text-align: right; margin-top: 4px; }
    .sd { font-family: "Noto Sans Arabic", sans-serif; font-size: 1.05rem; line-height: 1.85; text-align: right; color: #5a483f; }
    .kanji-row {
      margin-top: 10px;
      padding-top: 8px;
      border-top: 1px dashed rgba(164, 120, 100, 0.28);
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.78rem;
      color: #5a483f;
    }
    .kanji-chip {
      padding: 3px 8px;
      border-radius: 8px;
      background: #f6efe6;
      border: 1px solid rgba(164, 120, 100, 0.24);
    }
    @media print {
      body { background: #fff; padding: 0; }
      .print-btn { display: none; }
      .doc-header { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <header class="doc-header">
      <div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)} · ${entries.length.toLocaleString()} words</p>
      </div>
      <button type="button" class="print-btn" onclick="window.print()">Print / Save PDF</button>
    </header>
    <main class="grid">${rowsHtml}</main>
  </div>
</body>
</html>`;
}

export interface BackupPayload {
  app: string;
  version: number;
  exportedAt: string;
  progress: {
    memorizedIds: number[];
    memorizedKanjis: string[];
    practiceIds: number[];
    savedIds: number[];
  };
  appearance: {
    theme: 'dark' | 'light';
    palette: PaletteTheme;
    view: 'list' | 'grid';
    settings: AppSettings;
  };
  vocabulary: VocabEntry[];
  kanjiIndex: KanjiCatalogItem[];
  translations: Record<string, WordTranslation>;
  kanjiDetails: Record<string, KanjiDetails>;
}

export function exportBackupJsonFile(payload: BackupPayload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerBlobDownload(blob, 'Core-2000-Backup.json');
}
