import React, { useEffect } from 'react';
import { Shuffle, X, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import type { VocabEntry } from '../utils/vocabUtils';
import type { WordTranslation } from '../data/vocabData';

interface FlashcardModalProps {
  isOpen: boolean;
  cards: VocabEntry[];
  index: number;
  flipped: boolean;
  translations: Record<string, WordTranslation>;
  loadingWordIds: Set<number>;
  onClose: () => void;
  onFlip: () => void;
  onStep: (dir: -1 | 1) => void;
  onShuffle: () => void;
  onSpeak: (text: string) => void;
}

export const FlashcardModal: React.FC<FlashcardModalProps> = ({
  isOpen,
  cards,
  index,
  flipped,
  translations,
  loadingWordIds,
  onClose,
  onFlip,
  onStep,
  onShuffle,
  onSpeak,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
      else if (ev.key === ' ') {
        ev.preventDefault();
        onFlip();
      } else if (ev.key === 'ArrowLeft') onStep(-1);
      else if (ev.key === 'ArrowRight') onStep(1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, onFlip, onStep]);

  if (!isOpen) return null;

  const card = cards[index];
  const t = card ? translations[String(card.id)] : undefined;
  const isLoading = card ? loadingWordIds.has(card.id) : false;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0907]/75 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Flashcard practice"
    >
      <div
        className="w-full max-w-[580px] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] surface-panel overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-hairline)]">
          <span className="font-semibold text-[var(--text-primary)]">Flashcard Practice</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              aria-label="Close flashcards"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div
            onClick={onFlip}
            className="min-h-[260px] flex flex-col items-center justify-center text-center p-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] surface-card cursor-pointer select-none"
          >
            {!card ? (
              <div className="text-sm text-[var(--text-muted)]">No cards available.</div>
            ) : (
              <>
                <div className="font-mono-num text-xs text-[var(--text-muted)] mb-3">
                  {index + 1} / {cards.length} · #{card.id}
                </div>
                {!flipped ? (
                  <>
                    <div className="font-jp text-5xl font-bold text-[var(--text-primary)]">
                      {card.word}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-3">
                      Tap card to reveal reading &amp; meanings
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 w-full">
                    <div className="flex items-center gap-2">
                      <span className="font-jp text-lg text-[var(--accent-soft)]">
                        {card.reading} · {card.romaji}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeak(card.reading || card.word);
                        }}
                        className="p-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        aria-label="Pronounce word"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-xl font-semibold text-[var(--text-primary)] mt-1">
                      {card.meaning}
                    </div>
                    {t ? (
                      <div className="mt-2 flex flex-col items-center gap-1">
                        <div className="font-urdu text-xl text-[var(--text-primary)]" dir="rtl" lang="ur">
                          {t.urduMeaning}
                        </div>
                        <div className="font-sindhi text-lg text-[var(--text-secondary)]" dir="rtl" lang="sd">
                          {t.sindhiMeaning}
                        </div>
                      </div>
                    ) : isLoading ? (
                      <div className="text-xs text-[var(--text-muted)] mt-2">
                        Loading Urdu &amp; Sindhi meanings...
                      </div>
                    ) : null}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-3.5 bg-[var(--bg-inset)] border-t border-[var(--border-hairline)]">
          <button
            type="button"
            disabled={index <= 0}
            onClick={() => onStep(-1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <button
            type="button"
            onClick={onFlip}
            className="px-4 py-2 rounded-xl btn-theme-accent text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
          >
            Flip Card
          </button>
          <button
            type="button"
            disabled={index >= cards.length - 1}
            onClick={() => onStep(1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
