export type PaletteTheme = 'mocha' | 'indigo' | 'matcha';
export type GlowColor = 'blue' | 'violet' | 'amber' | 'teal';
export type FontScale = 'compact' | 'normal' | 'large';
export type CardDensity = 'comfortable' | 'compact';

export interface AppSettings {
  glowColor: GlowColor;
  washiTexture: boolean;
  animations: boolean;
  fontScale: FontScale;
  cardDensity: CardDensity;
  showRomaji: boolean;
  showReading: boolean;
  autoScrollSearch: boolean;
  showProgressBar: boolean;
  rubyFurigana: boolean;
  speechRate: number;
  pageSize: number;
}

export const SETTINGS_STORAGE_KEY = 'core2000_settings_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  glowColor: 'blue',
  washiTexture: true,
  animations: true,
  fontScale: 'normal',
  cardDensity: 'comfortable',
  showRomaji: true,
  showReading: true,
  autoScrollSearch: true,
  showProgressBar: true,
  rubyFurigana: true,
  speechRate: 0.92,
  pageSize: 80,
};

export function readSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      glowColor:
        parsed.glowColor === 'violet' || parsed.glowColor === 'amber' || parsed.glowColor === 'teal'
          ? parsed.glowColor
          : 'blue',
      washiTexture: typeof parsed.washiTexture === 'boolean' ? parsed.washiTexture : true,
      animations: typeof parsed.animations === 'boolean' ? parsed.animations : true,
      fontScale:
        parsed.fontScale === 'compact' || parsed.fontScale === 'large' ? parsed.fontScale : 'normal',
      cardDensity: parsed.cardDensity === 'compact' ? 'compact' : 'comfortable',
      showRomaji: typeof parsed.showRomaji === 'boolean' ? parsed.showRomaji : true,
      showReading: typeof parsed.showReading === 'boolean' ? parsed.showReading : true,
      autoScrollSearch:
        typeof parsed.autoScrollSearch === 'boolean' ? parsed.autoScrollSearch : true,
      showProgressBar: typeof parsed.showProgressBar === 'boolean' ? parsed.showProgressBar : true,
      rubyFurigana: typeof parsed.rubyFurigana === 'boolean' ? parsed.rubyFurigana : true,
      speechRate:
        parsed.speechRate === 0.7 || parsed.speechRate === 1.15 ? parsed.speechRate : 0.92,
      pageSize:
        parsed.pageSize === 40 || parsed.pageSize === 120 || parsed.pageSize === 200
          ? parsed.pageSize
          : 80,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function writeSettings(settings: AppSettings) {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}
