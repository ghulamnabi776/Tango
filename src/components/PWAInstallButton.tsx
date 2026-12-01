import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-medium surface-card hover:border-[var(--accent)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
        title="Install app or create Chrome shortcut"
        aria-label={isInstallable ? 'Install App' : 'Add Shortcut'}
      >
        {isInstallable ? (
          <>
            <Download className="w-4 h-4 text-[var(--accent)]" />
            <span className="hidden sm:inline">Install App</span>
          </>
        ) : (
          <>
            <Smartphone className="w-4 h-4 text-[var(--accent)]" />
            <span className="hidden sm:inline">Add Shortcut</span>
          </>
        )}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0907]/75 backdrop-blur-xs p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] surface-panel p-6 text-[var(--text-primary)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 className="font-display text-lg font-semibold">
                {isIOS ? 'Add to Home Screen (iPhone / iPad)' : 'Install / Create Chrome Shortcut'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 text-sm text-[var(--text-secondary)] list-decimal list-inside leading-relaxed">
                <li>
                  Tap the <strong>Share</strong> icon in Safari&apos;s toolbar.
                </li>
                <li>
                  Scroll down and tap <strong>Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong>Add</strong> to launch Core 2000 Lexicon as a standalone app.
                </li>
              </ol>
            ) : (
              <div className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                <p>
                  <strong>Android Chrome:</strong> Tap the <strong>⋮ Menu</strong> (top right) and select{' '}
                  <strong>Add to home screen</strong> or <strong>Install app</strong>.
                </p>
                <p>
                  <strong>Desktop Chrome:</strong> Click the <strong>⋮ Menu</strong> →{' '}
                  <strong>Cast, save, and share</strong> → <strong>Create shortcut...</strong> (or{' '}
                  <strong>Install Core 2000 Lexicon</strong>).
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full py-2.5 rounded-xl btn-theme-accent text-sm font-semibold cursor-pointer hover:opacity-95 transition-opacity"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
