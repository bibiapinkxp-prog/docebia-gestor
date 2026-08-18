export type ThemeMode = 'rose' | 'chocolate' | 'caramel' | 'vanilla' | 'pistachio';
export type DisplayDensity = 'compact' | 'comfortable';

export interface AppearanceConfig {
  theme: ThemeMode;
  density: DisplayDensity;
  compactMode: boolean;
}

const THEME_STORAGE_KEY = '@app_theme_config_v1';

export class ThemeService {
  public static getThemeConfig(): AppearanceConfig {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return stored
        ? JSON.parse(stored)
        : { theme: 'rose', density: 'comfortable', compactMode: false };
    } catch {
      return { theme: 'rose', density: 'comfortable', compactMode: false };
    }
  }

  public static saveThemeConfig(config: AppearanceConfig): void {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(config));
    this.applyTheme(config);
  }

  public static applyTheme(config: AppearanceConfig): void {
    const root = document.documentElement;
    root.setAttribute('data-theme', config.theme);
    
    if (config.compactMode) {
      root.classList.add('compact-ui');
    } else {
      root.classList.remove('compact-ui');
    }
  }
}