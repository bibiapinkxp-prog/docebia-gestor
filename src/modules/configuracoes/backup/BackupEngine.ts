import { SettingsService } from '../services/SettingsService';
import { BackupPayload } from '../types/settings.types';

export class BackupEngine {
  public static generateBackup(): BackupPayload {
    // Coleta todas as chaves do localStorage para exportação total
    const allData: Record<string, unknown> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        try {
          allData[key] = JSON.parse(localStorage.getItem(key) || '');
        } catch {
          allData[key] = localStorage.getItem(key);
        }
      }
    }

    const settings = SettingsService.getSettings();

    return {
      metadata: {
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        appVersion: '1.0.0',
        totalRecords: Object.keys(allData).length
      },
      settings,
      data: allData
    };
  }

  public static downloadJSONBackup(): void {
    const payload = this.generateBackup();
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    const dateStr = new Date().toISOString().split('T')[0];
    
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `backup_sistema_${dateStr}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }
}