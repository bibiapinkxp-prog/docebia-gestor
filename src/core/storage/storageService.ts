import { StorageAdapter } from './StorageAdapter';
import { LocalStorageAdapter } from './LocalStorageAdapter';
import { STORAGE_KEYS, STORAGE_VERSION } from './storageKeys';

export class StorageService {
  private adapter: StorageAdapter;

  constructor(adapter: StorageAdapter = new LocalStorageAdapter()) {
    this.adapter = adapter;
    this.initStorageVersion();
  }

  private initStorageVersion(): void {
    try {
      const currentVersion = this.adapter.get<number>(STORAGE_KEYS.VERSION);
      if (!currentVersion) {
        this.adapter.set(STORAGE_KEYS.VERSION, STORAGE_VERSION);
      }
    } catch (error) {
      console.error('Erro ao inicializar versão do storage:', error);
    }
  }

  public get<T>(key: string): T | null {
    return this.adapter.get<T>(key);
  }

  public set<T>(key: string, value: T): void {
    this.adapter.set<T>(key, value);
  }

  // --- Aliases de compatibilidade (getItem e setItem) ---
  public getItem<T>(key: string): T | null {
    return this.get<T>(key);
  }

  public setItem<T>(key: string, value: T): void {
    this.set<T>(key, value);
  }

  public removeItem(key: string): void {
    this.remove(key);
  }

  public initSeedData<T>(key: string, seedData: T[]): T[] {
    const existing = this.adapter.get<T[]>(key);
    if (existing && Array.isArray(existing) && existing.length > 0) {
      return existing; // Mocks nunca sobrescrevem dados reais existentes
    }
    this.adapter.set(STORAGE_KEYS.VERSION, STORAGE_VERSION);
    this.adapter.set(key, seedData);
    return seedData;
  }

  public remove(key: string): void {
    this.adapter.remove(key);
  }

  public clear(): void {
    this.adapter.clear();
  }

  // --- Métodos estáticos auxiliares de compatibilidade com o ERPContext ---

  static getProducts(): any[] {
    return storageService.get<any[]>(STORAGE_KEYS.PRODUCTS) || [];
  }

  static saveProducts(products: any[]): void {
    storageService.set(STORAGE_KEYS.PRODUCTS, products);
  }
}

export const storageService = new StorageService();