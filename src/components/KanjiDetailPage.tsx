import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  RotateCw,
  Volume2,
} from 'lucide-react';
import type { KanjiCatalogItem, VocabEntry } from '../utils/vocabUtils';
import type { KanjiDetails, WordTranslation } from '../data/vocabData';

interface KanjiDetailPageProps {
  item: KanjiCatalogItem;
  backLabel: string;
  details: KanjiDetails | undefined;
  isLoading: boolean;
  error: string | null;
  isMemorized: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  relatedWords: VocabEntry[];
  wordTranslations: Record<string, WordTranslation>;
  onBack: () => void;
  onRetryKanji: (kanji: string) => void;
  onToggleMemorized: (kanji: string) => void;
  onFindWords: (kanji: string) => void;
  onOpenWord: (id: number) => void;
  onSpeak: (text: string) => void;
  onStep: (dir: -1 | 1) => void;
}

export const KanjiDetailPage: React.FC<KanjiDetailPageProps> = ({
  item,
  backLabel,
  details,
  isLoading,
  error,
  isMemorized,
  hasPrev,
  hasNext,
  relatedWords,
  wordTranslations,
  onBack,
  onRetryKanji,
  onToggleMemorized,
  onFindWords,
  onOpenWord,
  onSpeak,
  onStep,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [item.kanji]);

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
    <div key={item.kanji} className="max-w-[920px] mx-auto flex flex-col gap-6 page-enter">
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

      {/* Kanji Hero Card */}
      <section
        className={`rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 surface-panel detail-hover-card ${
          isMemorized ? 'memorized-surface' : 'bg-[var(--bg-surface)]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-hairline)] font-mono-num text-xs text-[var(--text-secondary)]">
            {item.jlpt} · Used in {item.wordCount} Core words
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onSpeak(details && details.kunyomi !== '—' ? details.kunyomi : item.kanji)
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 text-[var(--accent)]" />
              Pronounce
            </button>

            <button
              type="button"
              onClick={() => onToggleMemorized(item.kanji)}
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
              onClick={() => onFindWords(item.kanji)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-theme-accent text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
            >
              View All {item.wordCount} Words
            </button>
          </div>
        </div>

        <div className="text-center py-6 sm:py-8 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)]">
          <h1 className="font-jp text-7xl sm:text-8xl font-bold leading-none text-[var(--text-primary)]">
            {item.kanji}
          </h1>
          <div className="text-base sm:text-lg font-medium text-[var(--accent-soft)] mt-4">
            {details?.englishMeaning || (isLoading ? 'Loading meaning...' : '—')}
          </div>
        </div>
      </section>

      {/* Readings Section */}
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
          Kanji Readings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 surface-card detail-hover-card">
            <div className="text-xs font-medium text-[var(--text-muted)]">
              Onyomi (音読み)
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
              Chinese-origin reading, commonly used in compound words
            </div>
            <div className="font-jp text-2xl font-bold text-[var(--text-primary)] mt-3">
              {details?.onyomi || (isLoading ? 'Loading...' : '—')}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 surface-card detail-hover-card">
            <div className="text-xs font-medium text-[var(--text-muted)]">
              Kunyomi (訓読み)
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
              Native Japanese reading, commonly used for standalone words
            </div>
            <div className="font-jp text-2xl font-bold text-[var(--text-primary)] mt-3">
              {details?.kunyomi || (isLoading ? 'Loading...' : '—')}
            </div>
          </div>
        </div>
      </section>

      {/* Clear Kanji Meanings */}
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
          Kanji Meanings
        </h2>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 surface-card detail-hover-card meaning-card-top">
          <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            English Meaning
          </div>
          <div className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            {details?.englishMeaning || (isLoading ? 'Loading meaning...' : '—')}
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
            {details?.urduMeaning ? (
              <div
                className="font-urdu text-2xl text-right text-[var(--text-primary)]"
                dir="rtl"
                lang="ur"
              >
                {details.urduMeaning}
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
                  onClick={() => onRetryKanji(item.kanji)}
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
            {details?.sindhiMeaning ? (
              <div
                className="font-sindhi text-2xl text-right text-[var(--text-primary)]"
                dir="rtl"
                lang="sd"
              >
                {details.sindhiMeaning}
              </div>
            ) : isLoading ? (
              <div className="text-sm text-[var(--text-muted)] text-right py-2">
                Translating Sindhi meaning...
              </div>
            ) : (
              <div className="text-sm text-[var(--text-muted)] text-right">—</div>
            )}
          </div>
        </div>
      </section>

      {/* Related Core 2000 Words */}
      {relatedWords.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                Words Using {item.kanji}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Tap any word card below to open its full word detail page.
              </p>
            </div>
            {item.wordCount > relatedWords.length && (
              <button
                type="button"
                onClick={() => onFindWords(item.kanji)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] surface-card hover:border-[var(--accent)] cursor-pointer"
              >
                <span>See all {item.wordCount} words</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedWords.map((w) => {
              const wt = wordTranslations[String(w.id)];
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onOpenWord(w.id)}
                  className="text-left p-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] surface-card detail-hover-card cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-jp text-xl font-bold text-[var(--text-primary)]">
                        {w.word}
                      </span>
                      <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                        #{w.id}
                      </span>
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      <span className="font-jp">{w.reading}</span> ·{' '}
                      <span className="font-mono-num text-[var(--text-muted)]">{w.romaji}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[var(--border-hairline)]">
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {w.meaning}
                    </div>
                    {wt?.urduMeaning && (
                      <div
                        className="font-urdu text-sm text-right text-[var(--text-secondary)] mt-1"
                        dir="rtl"
                        lang="ur"
                      >
                        {wt.urduMeaning}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
