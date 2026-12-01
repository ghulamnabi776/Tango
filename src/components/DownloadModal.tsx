import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  BookmarkCheck,
  Code2,
  Download,
  FileCode2,
  FileJson,
  Upload,
  X,
} from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  practiceCount: number;
  wordCount: number;
  kanjiCount: number;
  downloadingHtml: boolean;
  onClose: () => void;
  onDownloadOfflineHtml: () => Promise<string>;
  onDownloadPrintableBook: () => void;
  onDownloadSourceZip: () => Promise<void>;
  onDownloadSelectedPractice: () => void;
  onExportBackupJson: () => void;
  onImportBackupJson: (file: File) => Promise<string>;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  practiceCount,
  wordCount,
  kanjiCount,
  downloadingHtml,
  onClose,
  onDownloadOfflineHtml,
  onDownloadPrintableBook,
  onDownloadSourceZip,
  onDownloadSelectedPractice,
  onExportBackupJson,
  onImportBackupJson,
}) => {
  const [zipLoading, setZipLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [htmlError, setHtmlError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStatusMsg(null);
      setHtmlError(null);
      return;
    }
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleHtmlClick = async () => {
    if (downloadingHtml) return;
    setStatusMsg(null);
    setHtmlError(null);
    try {
      const msg = await onDownloadOfflineHtml();
      setStatusMsg(msg);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save offline HTML.';
      setHtmlError(msg);
      setStatusMsg(msg);
    }
  };

  const handleZipClick = async () => {
    if (zipLoading) return;
    setZipLoading(true);
    setStatusMsg(null);
    try {
      await onDownloadSourceZip();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Unable to download ZIP archive.');
    } finally {
      setZipLoading(false);
    }
  };

  const handleFileChange = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    ev.target.value = '';
    if (!file) return;
    try {
      const msg = await onImportBackupJson(file);
      setStatusMsg(msg);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Invalid backup JSON file.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0907]/75 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Download Program and Offline HTML"
    >
      <div
        className="w-full max-w-[580px] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] surface-panel overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 sm:px-6 pt-5 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <div className="text-xs font-medium text-[var(--text-muted)]">
              Export &amp; Offline Browser Use
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)] mt-0.5">
              Download Program &amp; Offline HTML
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download menu"
            className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] inline-flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Export Options */}
        <div className="p-4 sm:p-5 flex flex-col gap-3">
          {/* 1. Full Offline Interactive App (.html) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl border-2 border-[var(--accent)]/60 bg-[var(--bg-inset)]">
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] inline-flex items-center justify-center shrink-0 text-[var(--text-primary)]">
                <FileCode2 className="w-5 h-5 text-[var(--accent)]" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  Full Offline Interactive App (.html)
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Single self-contained HTML file — open directly in Chrome, Safari, or mobile browser with zero internet (includes all {wordCount.toLocaleString()} words, {kanjiCount.toLocaleString()} Kanji, Flashcards, Settings &amp; Practice).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleHtmlClick}
              disabled={downloadingHtml}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl btn-theme-accent text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 disabled:opacity-50 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloadingHtml ? 'Saving...' : 'Download HTML'}</span>
            </button>
          </div>

          {/* 2. Printable Book (.html) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl border border-rose-400/35 bg-rose-500/10 inline-flex items-center justify-center shrink-0 text-rose-500 dark:text-rose-300">
                <BookOpen className="w-4.5 h-4.5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  Printable Vocabulary &amp; Kanji Book (.html)
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Clean readable &amp; printable document of all {wordCount.toLocaleString()} Core words with English, Urdu, Sindhi &amp; Kanji meanings.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onDownloadPrintableBook}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Save Book</span>
            </button>
          </div>

          {/* 3. Complete App Source Code (.zip) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] inline-flex items-center justify-center shrink-0 text-[var(--text-secondary)]">
                <Code2 className="w-4.5 h-4.5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  Complete App Source Code (.zip)
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Download full React, Vite &amp; server source project to customize or host anywhere.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleZipClick}
              disabled={zipLoading}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{zipLoading ? 'Zipping...' : 'Download ZIP'}</span>
            </button>
          </div>

          {/* 4. My Practice Selected Words */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl border border-emerald-500/35 bg-emerald-500/10 inline-flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-300">
                <BookmarkCheck className="w-4.5 h-4.5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  My Practice Selected Words ({practiceCount})
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  {practiceCount === 0
                    ? 'Add words to Practice first to export a custom study sheet.'
                    : `Export your ${practiceCount} selected Practice words into a printable study sheet.`}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={practiceCount === 0}
              onClick={onDownloadSelectedPractice}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Save Selected</span>
            </button>
          </div>

          {/* 5. Vocabulary Data & Progress Backup (.json) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl border border-amber-500/35 bg-amber-500/10 inline-flex items-center justify-center shrink-0 text-amber-600 dark:text-amber-300">
                <FileJson className="w-4.5 h-4.5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  Vocabulary Data &amp; Progress Backup (.json)
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Structured JSON export of all words, Kanji, memorized items, saved words, practice picks &amp; settings.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onExportBackupJson}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Export JSON</span>
            </button>
          </div>

          {/* Restore Backup & Status Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-[var(--accent-soft)] hover:underline font-medium cursor-pointer bg-transparent border-0 p-0"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Restore from .json backup</span>
            </button>
            {statusMsg && (
              <span className="text-[var(--text-secondary)] font-medium">{statusMsg}</span>
            )}
            {htmlError && (
              <a
                href="/api/download-single-html"
                download="Core-2000-Lexicon.html"
                className="text-[var(--accent-soft)] underline font-semibold"
              >
                Direct HTML Download
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
