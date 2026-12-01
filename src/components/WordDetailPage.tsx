import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  RotateCw,
  Star,
  Volume2,
} from 'lucide-react';
import type { KanjiCatalogItem, VocabEntry } from '../utils/vocabUtils';
import type { KanjiDetails, WordTranslation } from '../data/vocabData';

interface WordDetailPageProps {
  entry: VocabEntry;
  backLabel: string;
  translation: WordTranslation | undefined;
  isLoading: boolean;
  error: string | null;
  isMemorized: boolean;
  isPractice: boolean;
  isSaved: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  rubyFurigana?: boolean;
  kanjiCatalogByChar: Map<string, KanjiCatalogItem>;
  kanjiDetailsMap: Record<string, KanjiDetails>;
  loadingKanjis: Set<string>;
  onBack: () => void;
  onRetryTranslation: (entry: VocabEntry) => void;
  onToggleMemorized: (id: number) => void;
  onTogglePractice: (id: number) => void;
  onToggleSaved: (id: number) => void;
  onSpeak: (text: string) => void;
  onOpenKanji: (kanji: string) => void;
  onStep: (dir: -1 | 1) => void;
}

export const WordDetailPage: React.FC<WordDetailPageProps> = ({
  entry,
  backLabel,
  translation,
  isLoading,
  error,
  isMemorized,
  isPractice,
  isSaved,
  hasPrev,
  hasNext,
  rubyFurigana = true,
  kanjiCatalogByChar,
  kanjiDetailsMap,
  loadingKanjis,
  onBack,
  onRetryTranslation,
  onToggleMemorized,
  onTogglePractice,
  onToggleSaved,
  onSpeak,
  onOpenKanji,
  onStep,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [entry.id]);

  useEffect(() => {
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onBack();
      else if (ev.key === 'ArrowLeft' && hasPrev) onStep(-1);
      else if (ev.key === 'ArrowRight' && hasNext) onStep(1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [hasPrev, hasNext, onBack, onStep]);

  return (
    <div key={entry.id} className="max-w-[920px] mx-auto flex flex-col gap-6 page-enter">
      {/* Page Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] surface-card hover:border-[var(--accent)] transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--accent)]" />
          <span>{backLabel}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onStep(-1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] surface-card hover:text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onStep(1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] surface-card hover:text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Card */}
      <section
        className={`rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 surface-panel detail-hover-card ${
          isMemorized ? 'memorized-surface' : 'bg-[var(--bg-surface)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-hairline)] font-mono-num text-xs text-[var(--text-secondary)]">
            #{String(entry.id).padStart(4, '0')} · {entry.scriptType}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSpeak(entry.reading || entry.word)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-[var(--accent)]" />
              Pronounce
            </button>

            <button
              type="button"
              onClick={() => onToggleSaved(entry.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'border-amber-400/60 text-amber-500 dark:text-amber-300 bg-amber-500/10'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
              }`}
            >
              <Star className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={() => onToggleMemorized(entry.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                isMemorized
                  ? 'tick-btn-checked'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-blue-400 hover:text-blue-500 dark:hover:text-sky-300'
              }`}
            >
              {isMemorized ? <Check className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              {isMemorized ? 'Memorized' : 'Mark Memorized'}
            </button>

            <button
              type="button"
              onClick={() => onTogglePractice(entry.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-theme-accent text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
            >
              {isPractice ? 'In Practice ✓' : '+ Add to Practice'}
            </button>
          </div>
        </div>

        <div className="text-center py-5 sm:py-7 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
          <h1 className="font-jp text-5xl sm:text-6xl font-bold text-[var(--text-primary)] tracking-tight leading-tight">
            {rubyFurigana && entry.reading && entry.reading !== entry.word ? (
              <ruby className="ruby-furigana">
                {entry.word}
                <rt>{entry.reading}</rt>
              </ruby>
            ) : (
              entry.word
            )}
          </h1>
          <div className="font-jp text-sm sm:text-base text-[var(--accent-soft)] mt-3">
            {entry.reading}
          </div>
          <div className="font-mono-num text-sm text-[var(--text-muted)] mt-1">
            {entry.romaji}
          </div>
        </div>
      </section>

      {/* Word Meanings (Separated Cards) */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
          Word Meanings
        </h2>

        <div className="grid grid-cols-1 gap-4">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 surface-card detail-hover-card meaning-card-top">
            <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              English Meaning
            </div>
            <div className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] leading-relaxed">
              {entry.meaning}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 surface-card detail-hover-card meaning-card-top">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)] mb-2">
                <span className="uppercase tracking-wider">Urdu Meaning</span>
                <span className="font-urdu text-sm text-[var(--accent-soft)]" dir="rtl" lang="ur">
                  اردو معنی
                </span>
              </div>
              {translation?.urduMeaning ? (
                <div
                  className="font-urdu text-2xl text-right text-[var(--text-primary)]"
                  dir="rtl"
                  lang="ur"
                >
                  {translation.urduMeaning}
                </div>
              ) : isLoading ? (
                <div className="text-sm text-[var(--text-muted)] text-right py-2">
                  Translating Urdu meaning...
                </div>
              ) : error ? (
                <div className="flex items-center justify-between gap-3 text-xs text-rose-400 py-2">
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={() => onRetryTranslation(entry)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer shrink-0"
                  >
                    <RotateCw className="w-3 h-3" />
                    Retry
                  </button>
                </div>
              ) : (
                <div className="text-sm text-[var(--text-muted)] text-right">—</div>
              )}
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 surface-card detail-hover-card meaning-card-top">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)] mb-2">
                <span className="uppercase tracking-wider">Sindhi Meaning</span>
                <span className="font-sindhi text-sm text-[var(--accent-soft)]" dir="rtl" lang="sd">
                  سنڌي معنيٰ
                </span>
              </div>
              {translation?.sindhiMeaning ? (
                <div
                  className="font-sindhi text-2xl text-right text-[var(--text-primary)]"
                  dir="rtl"
                  lang="sd"
                >
                  {translation.sindhiMeaning}
                </div>
              ) : isLoading ? (
                <div className="text-sm text-[var(--text-muted)] text-right py-2">
                  Translating Sindhi meaning...
                </div>
              ) : error ? (
                <div className="text-xs text-rose-400 text-right py-2">
                  Unable to load Sindhi meaning
                </div>
              ) : (
                <div className="text-sm text-[var(--text-muted)] text-right">—</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Kanji Breakdown & Clear Meanings */}
      {entry.kanjiChars.length > 0 && (
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
              Kanji Details &amp; Meanings ({entry.kanjiChars.length})
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              Each Kanji character used in this word is broken down clearly with readings and meanings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {entry.kanjiChars.map((k) => {
              const info = kanjiCatalogByChar.get(k);
              const kd = kanjiDetailsMap[k];
              const kLoading = loadingKanjis.has(k);

              return (
                <article
                  key={k}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 surface-card detail-hover-card flex flex-col gap-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenKanji(k)}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex items-center justify-center font-jp text-4xl sm:text-5xl font-bold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer shrink-0"
                        title={`Open full Kanji page for ${k}`}
                      >
                        {k}
                      </button>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-md bg-[var(--bg-inset)] border border-[var(--border-hairline)] font-mono-num text-xs font-semibold text-[var(--accent-soft)]">
                            {info?.jlpt || 'Kanji'}
                          </span>
                          {info && (
                            <span className="font-mono-num text-xs text-[var(--text-muted)]">
                              Used in {info.wordCount} Core words
                            </span>
                          )}
                        </div>
                        <div className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                          {kd?.englishMeaning || (kLoading ? 'Loading Kanji meaning...' : '—')}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenKanji(k)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Kanji Page</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                    </button>
                  </div>

                  {/* Readings */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                      <div className="text-[11px] font-medium text-[var(--text-muted)]">
                        Onyomi (音読み · Compound Reading)
                      </div>
                      <div className="font-jp text-base font-semibold text-[var(--text-primary)] mt-1">
                        {kd?.onyomi || (kLoading ? 'Loading...' : '—')}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                      <div className="text-[11px] font-medium text-[var(--text-muted)]">
                        Kunyomi (訓読み · Native Reading)
                      </div>
                      <div className="font-jp text-base font-semibold text-[var(--text-primary)] mt-1">
                        {kd?.kunyomi || (kLoading ? 'Loading...' : '—')}
                      </div>
                    </div>
                  </div>

                  {/* Urdu & Sindhi Meanings for this Kanji */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1">
                        <span>Kanji Urdu Meaning</span>
                        <span className="font-urdu text-xs" dir="rtl" lang="ur">
                          اردو
                        </span>
                      </div>
                      <div
                        className="font-urdu text-lg text-right text-[var(--text-primary)]"
                        dir="rtl"
                        lang="ur"
                      >
                        {kd?.urduMeaning || (kLoading ? '...' : '—')}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)]">
                      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1">
                        <span>Kanji Sindhi Meaning</span>
                        <span className="font-sindhi text-xs" dir="rtl" lang="sd">
                          سنڌي
                        </span>
                      </div>
                      <div
                        className="font-sindhi text-lg text-right text-[var(--text-primary)]"
                        dir="rtl"
                        lang="sd"
                      >
                        {kd?.sindhiMeaning || (kLoading ? '...' : '—')}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
