import { BackupPayload } from '../types/settings.types';

export class RestoreEngine {
  public static validateBackupFile(content: any): content is BackupPayload {
    return (
      typeof content === 'object' &&
      content !== null &&
      'metadata' in content &&
      'settings' in content &&
      'data' in content
    );
  }

  public static restoreFromJSON(payload: BackupPayload): boolean {
    try {
      if (!this.validateBackupFile(payload)) {
        throw new Error('Arquivo de backup inválido ou corrompido.');
      }

      // Restaura dados globais no localStorage
      if (payload.data && typeof payload.data === 'object') {
        Object.entries(payload.data).forEach(([key, value]) => {
          const stringVal = typeof value === 'string' ? value : JSON.stringify(value);
          localStorage.setItem(key, stringVal);
        });
      }

      return true;
    } catch (error) {
      console.error('Erro ao restaurar backup:', error);
      return false;
    }
  }
}