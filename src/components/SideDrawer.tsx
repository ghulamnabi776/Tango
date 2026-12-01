import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  Home,
  Languages,
  Moon,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type {
  AppSettings,
  CardDensity,
  FontScale,
  GlowColor,
  PaletteTheme,
} from '../types/settings';

type DrawerView = 'menu' | 'settings';

interface SideDrawerProps {
  isOpen: boolean;
  activeSection: 'dictionary' | 'practice' | 'kanji' | 'memorized';
  practiceCount: number;
  memorizedCount: number;
  kanjiCount: number;
  dark: boolean;
  palette: PaletteTheme;
  viewMode: 'list' | 'grid';
  settings: AppSettings;
  onClose: () => void;
  onNavigateHome: () => void;
  onNavigatePractice: () => void;
  onNavigateKanji: () => void;
  onNavigateMemorized: () => void;
  onToggleDark: () => void;
  onChangePalette: (palette: PaletteTheme) => void;
  onChangeViewMode: (view: 'list' | 'grid') => void;
  onUpdateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  onResetSettings: () => void;
  onClearProgress: () => void;
  onDownloadHtml: () => void;
  onSpeakSample: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  activeSection,
  practiceCount,
  memorizedCount,
  kanjiCount,
  dark,
  palette,
  viewMode,
  settings,
  onClose,
  onNavigateHome,
  onNavigatePractice,
  onNavigateKanji,
  onNavigateMemorized,
  onToggleDark,
  onChangePalette,
  onChangeViewMode,
  onUpdateSetting,
  onResetSettings,
  onClearProgress,
  onDownloadHtml,
  onSpeakSample,
}) => {
  const [drawerView, setDrawerView] = useState<DrawerView>('menu');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      return;
    }
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const toggleBool = (key: keyof AppSettings) => {
    onUpdateSetting(key, !settings[key] as AppSettings[typeof key]);
  };

  const ToggleRow = ({
    label,
    hint,
    checked,
    onToggle,
  }: {
    label: string;
    hint?: string;
    checked: boolean;
    onToggle: () => void;
  }) => (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={checked}
      className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] hover:border-[var(--accent)] transition-colors cursor-pointer text-left"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--text-primary)]">{label}</div>
        {hint && <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{hint}</div>}
      </div>
      <span
        aria-hidden="true"
        className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
          checked ? 'tick-btn-checked justify-end' : 'bg-[var(--bg-subtle)] border border-[var(--border-hairline)] justify-start'
        }`}
      >
        <span className="w-4.5 h-4.5 rounded-full bg-white shadow-sm block" />
      </span>
    </button>
  );

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />

      {/* Slide-out Left Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Navigation and Settings"
        className={`relative h-full w-[min(90vw,360px)] bg-[var(--bg-surface-solid)] border-r border-[var(--border-hairline)] shadow-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="h-16 px-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-2 shrink-0 bg-[var(--bg-header)] frosted-glass">
          {drawerView === 'settings' ? (
            <button
              type="button"
              onClick={() => setDrawerView('menu')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer bg-transparent border-0 p-1"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--accent)]" />
              <span>Customize Settings</span>
            </button>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex w-7 h-7 rounded-lg btn-theme-accent items-center justify-center text-xs font-jp font-bold shrink-0">
                語
              </span>
              <span className="font-display font-semibold text-base text-[var(--text-primary)] truncate">
                Core 2000 Menu
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {drawerView === 'menu' ? (
            <>
              {/* Primary Navigation */}
              <div className="flex flex-col gap-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] px-1">
                  Navigation
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onNavigateHome();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                    activeSection === 'dictionary'
                      ? 'btn-theme-accent border-transparent font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] surface-card'
                  }`}
                >
                  <span className="inline-flex items-center gap-3 text-sm">
                    <Home className="w-4 h-4 shrink-0" />
                    <span>Home</span>
                  </span>
                  <span className="font-mono-num text-xs opacity-80">2,007</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigatePractice();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                    activeSection === 'practice'
                      ? 'btn-theme-accent border-transparent font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] surface-card'
                  }`}
                >
                  <span className="inline-flex items-center gap-3 text-sm">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Practice</span>
                  </span>
                  <span className="font-mono-num text-xs opacity-80">{practiceCount}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerView('settings')}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] surface-card transition-all cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-3 text-sm font-medium">
                    <Settings className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <span>Settings</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <span>Customize</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </button>
              </div>

              {/* Additional Study Sections */}
              <div className="flex flex-col gap-2 pt-2 border-t border-[var(--border-hairline)]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] px-1">
                  Study Collections
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onNavigateKanji();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeSection === 'kanji'
                      ? 'btn-theme-accent border-transparent font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-3 text-sm">
                    <Languages className="w-4 h-4 shrink-0" />
                    <span>Kanji Index</span>
                  </span>
                  <span className="font-mono-num text-xs opacity-80">{kanjiCount}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigateMemorized();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeSection === 'memorized'
                      ? 'tick-btn-checked border-transparent font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-primary)] hover:border-blue-400'
                  }`}
                >
                  <span className="inline-flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Memorized</span>
                  </span>
                  <span className="font-mono-num text-xs opacity-80">{memorizedCount}</span>
                </button>
              </div>

              {/* Quick Theme & Offline Export */}
              <div className="flex flex-col gap-2 pt-2 border-t border-[var(--border-hairline)]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] px-1">
                  Quick Controls
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onToggleDark}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                  >
                    {dark ? <Sun className="w-4 h-4 text-[var(--accent-soft)]" /> : <Moon className="w-4 h-4 text-[var(--accent)]" />}
                    <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onDownloadHtml();
                      onClose();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4 text-[var(--accent)]" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Rich Customizable Settings View */
            <div className="flex flex-col gap-5 pb-4">
              {/* 1. Appearance & Theme */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Appearance &amp; Theme</span>
                </div>

                <ToggleRow
                  label="Dark Mode"
                  hint="Switch between warm light & rich dark"
                  checked={dark}
                  onToggle={onToggleDark}
                />

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    Color Palette
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ['mocha', 'Mocha'],
                        ['indigo', 'Indigo'],
                        ['matcha', 'Matcha'],
                      ] as Array<[PaletteTheme, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onChangePalette(id)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                          palette === id
                            ? 'btn-theme-accent font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    Memorized Tick &amp; Card Glow
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(
                      [
                        ['blue', 'Blue'],
                        ['violet', 'Violet'],
                        ['teal', 'Teal'],
                        ['amber', 'Gold'],
                      ] as Array<[GlowColor, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateSetting('glowColor', id)}
                        className={`py-1.5 px-1.5 rounded-lg text-[11px] font-medium cursor-pointer transition-all ${
                          settings.glowColor === id
                            ? 'tick-btn-checked font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <ToggleRow
                  label="Japanese Washi Texture"
                  hint="Subtle paper grain over canvas"
                  checked={settings.washiTexture}
                  onToggle={() => toggleBool('washiTexture')}
                />

                <ToggleRow
                  label="Smooth Animations & Glow Pulse"
                  hint="Page transitions and tick glow pulse"
                  checked={settings.animations}
                  onToggle={() => toggleBool('animations')}
                />
              </div>

              {/* 2. Layout & Typography */}
              <div className="flex flex-col gap-2.5 pt-3 border-t border-[var(--border-hairline)]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Layout &amp; Typography</span>
                </div>

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    Japanese Word Size
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ['compact', 'Compact'],
                        ['normal', 'Standard'],
                        ['large', 'Large'],
                      ] as Array<[FontScale, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateSetting('fontScale', id)}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                          settings.fontScale === id
                            ? 'btn-theme-accent font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    Card Spacing Density
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['comfortable', 'Comfortable'],
                        ['compact', 'Compact'],
                      ] as Array<[CardDensity, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateSetting('cardDensity', id)}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                          settings.cardDensity === id
                            ? 'btn-theme-accent font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    Dictionary Layout View
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['list', 'grid'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => onChangeViewMode(v)}
                        className={`py-1.5 px-2 rounded-lg text-xs font-medium capitalize cursor-pointer transition-all ${
                          viewMode === v
                            ? 'btn-theme-accent font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {v} View
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    Words Loaded Per Page
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[40, 80, 120, 200].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => onUpdateSetting('pageSize', num)}
                        className={`py-1.5 px-1.5 rounded-lg text-xs font-mono-num font-medium cursor-pointer transition-all ${
                          settings.pageSize === num
                            ? 'btn-theme-accent font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Study & Audio Options */}
              <div className="flex flex-col gap-2.5 pt-3 border-t border-[var(--border-hairline)]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Study &amp; Audio</span>
                </div>

                <ToggleRow
                  label="Show Reading (Kana) on Cards"
                  hint="Hide to test your Kanji reading recall"
                  checked={settings.showReading}
                  onToggle={() => toggleBool('showReading')}
                />

                <ToggleRow
                  label="Show Romaji on Cards"
                  hint="Hide to practice pure Japanese script"
                  checked={settings.showRomaji}
                  onToggle={() => toggleBool('showRomaji')}
                />

                <ToggleRow
                  label="Ruby Furigana on Word Detail"
                  hint="Show Furigana directly above Kanji"
                  checked={settings.rubyFurigana}
                  onToggle={() => toggleBool('rubyFurigana')}
                />

                <ToggleRow
                  label="Auto-Scroll on Search"
                  hint="Jump to result cards when searching"
                  checked={settings.autoScrollSearch}
                  onToggle={() => toggleBool('autoScrollSearch')}
                />

                <ToggleRow
                  label="Show Memorized Progress Bar"
                  hint="Display progress bar above results"
                  checked={settings.showProgressBar}
                  onToggle={() => toggleBool('showProgressBar')}
                />

                <div className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      Pronunciation Speed
                    </span>
                    <button
                      type="button"
                      onClick={onSpeakSample}
                      className="text-[11px] font-medium text-[var(--accent)] hover:underline cursor-pointer bg-transparent border-0 p-0"
                    >
                      Test Voice
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        [0.7, 'Slow (0.7x)'],
                        [0.92, 'Normal'],
                        [1.15, 'Fast (1.15x)'],
                      ] as Array<[number, string]>
                    ).map(([rate, label]) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => onUpdateSetting('speechRate', rate)}
                        className={`py-1.5 px-1.5 rounded-lg text-[11px] font-medium cursor-pointer transition-all ${
                          settings.speechRate === rate
                            ? 'btn-theme-accent font-semibold'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Reset & Data */}
              <div className="flex flex-col gap-2 pt-3 border-t border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={onResetSettings}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Reset Settings to Default</span>
                </button>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 text-xs font-medium text-rose-500 dark:text-rose-300 hover:bg-rose-500/15 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Saved &amp; Memorized Progress</span>
                  </button>
                ) : (
                  <div className="p-3 rounded-xl border border-rose-500/50 bg-rose-500/10 flex flex-col gap-2">
                    <div className="text-[11px] font-medium text-rose-600 dark:text-rose-200">
                      Clear all memorized, practice, and saved items?
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClearProgress();
                          setConfirmClear(false);
                        }}
                        className="py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Yes, Clear
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
