import { StorageAdapter } from './StorageAdapter';

export class LocalStorageAdapter implements StorageAdapter {
  public get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch (error) {
      console.error(`[LocalStorageAdapter] Erro ao ler chave "${key}":`, error);
      return null;
    }
  }

  public set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`[LocalStorageAdapter] Erro ao gravar chave "${key}":`, error);
    }
  }

  public remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`[LocalStorageAdapter] Erro ao remover chave "${key}":`, error);
    }
  }

  public clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('[LocalStorageAdapter] Erro ao limpar storage:', error);
    }
  }

  public has(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }

  public keys(): string[] {
    return Object.keys(localStorage);
  }
}