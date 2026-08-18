import { SystemSettings } from '../types/settings.types';

const STORAGE_KEY = '@app_settings_v1';

const DEFAULT_SETTINGS: SystemSettings = {
  company: {
    name: '',
    phone: '',
    instagram: '',
    address: '',
    logoUrl: ''
  },
  finance: {
    currency: 'BRL',
    defaultMargin: 100, // 100% de margem padrão
    ifoodFee: 12.0 // Taxa padrão iFood
  },
  stock: {
    enableLowStockAlerts: true,
    defaultMinStock: 5
  },
  categories: [
    { id: '1', name: 'Bolos no Pote', color: '#f43f5e' },
    { id: '2', name: 'Sobremesas / Copos', color: '#ec4899' },
    { id: '3', name: 'Brigadeiros Gourmet', color: '#8b5cf6' },
    { id: '4', name: 'Combos / Kits', color: '#3b82f6' }
  ],
  paymentMethods: [
    { id: '1', name: 'Pix', active: true, type: 'PIX' },
    { id: '2', name: 'Cartão de Crédito', active: true, type: 'CREDIT' },
    { id: '3', name: 'Cartão de Débito', active: true, type: 'DEBIT' },
    { id: '4', name: 'Dinheiro', active: true, type: 'CASH' },
    { id: '5', name: 'iFood App', active: true, type: 'OTHER' }
  ],
  theme: 'light',
  updatedAt: new Date().toISOString()
};

export class SettingsService {
  public static getSettings(): SystemSettings {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  public static saveSettings(settings: SystemSettings): SystemSettings {
    const updated = {
      ...settings,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }

  public static resetToDefaults(): SystemSettings {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
}