export interface AuditEntry {
  id: string;
  action: string;
  category: 'CONFIG' | 'STOCK' | 'FINANCE' | 'BACKUP' | 'SYSTEM';
  details: string;
  timestamp: string;
}

const AUDIT_STORAGE_KEY = '@app_audit_logs_v1';

export class AuditService {
  public static getLogs(): AuditEntry[] {
    try {
      const stored = localStorage.getItem(AUDIT_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  public static log(action: string, category: AuditEntry['category'], details: string): void {
    const logs = this.getLogs();
    const newEntry: AuditEntry = {
      id: Date.now().toString(),
      action,
      category,
      details,
      timestamp: new Date().toISOString(),
    };
    
    // Mantém no máximo 100 registros mais recentes
    const updated = [newEntry, ...logs].slice(0, 100);
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updated));
  }

  public static clearLogs(): void {
    localStorage.removeItem(AUDIT_STORAGE_KEY);
  }
}