export interface StockConfig {
  notifyLowStock: boolean;
  autoDeductOnProduction: boolean;
  defaultLowStockThresholdPct: number;
}

const STOCK_CONFIG_STORAGE_KEY = '@app_stock_config_v1';

export class StockSettingsService {
  public static getConfig(): StockConfig {
    try {
      const stored = localStorage.getItem(STOCK_CONFIG_STORAGE_KEY);
      return stored
        ? JSON.parse(stored)
        : { notifyLowStock: true, autoDeductOnProduction: true, defaultLowStockThresholdPct: 20 };
    } catch {
      return { notifyLowStock: true, autoDeductOnProduction: true, defaultLowStockThresholdPct: 20 };
    }
  }

  public static saveConfig(config: StockConfig): void {
    localStorage.setItem(STOCK_CONFIG_STORAGE_KEY, JSON.stringify(config));
  }
}