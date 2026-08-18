export class MultiModuleExporter {
  /**
   * Converte um array de objetos para formato CSV e dispara o download no navegador.
   */
  public static exportToCSV(data: Record<string, any>[], filename: string): void {
    if (!data || data.length === 0) {
      alert('Nenhum dado encontrado para exportação.');
      return;
    }

    const headers = Object.keys(data[0]);
    const csvRows: string[] = [];

    // Cabeçalho
    csvRows.push(headers.join(','));

    // Linhas de dados
    for (const row of data) {
      const values = headers.map((header) => {
        const value = row[header] ?? '';
        const escaped = ('' + value).replace(/"/g, '""');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    }

    const csvContent = '\uFEFF' + csvRows.join('\n'); // Add BOM para acentuação correta no Excel
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Obtém os dados gravados no LocalStorage por chave.
   */
  public static getStorageData(key: string): any[] {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
}