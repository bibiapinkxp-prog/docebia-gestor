export interface ImportSummary {
  successCount: number;
  errorCount: number;
  message: string;
}

export class MultiModuleImporter {
  /**
   * Converte o conteúdo textual de um arquivo CSV em um array de objetos JSON.
   */
  public static parseCSV(csvText: string): Record<string, string>[] {
    const lines = csvText.trim().split(/\r\n|\n/);
    if (lines.length < 2) return [];

    // Trata cabeçalhos e remove aspas extras se existirem
    const headers = lines[0].split(',').map((h) => h.replace(/^"(.*)"$/, '$1').trim());
    const results: Record<string, string>[] = [];

    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      const values = lines[i].split(',').map((v) => v.replace(/^"(.*)"$/, '$1').trim());
      const entry: Record<string, string> = {};

      headers.forEach((header, index) => {
        entry[header] = values[index] ?? '';
      });

      results.push(entry);
    }

    return results;
  }

  /**
   * Armazena ou mescla os dados importados no LocalStorage sob a chave especificada.
   */
  public static processImport(storageKey: string, newData: any[]): ImportSummary {
    try {
      if (!Array.isArray(newData) || newData.length === 0) {
        return { successCount: 0, errorCount: 1, message: 'O arquivo não contém registros válidos.' };
      }

      const existingDataRaw = localStorage.getItem(storageKey);
      const existingData: any[] = existingDataRaw ? JSON.parse(existingDataRaw) : [];

      // Garante IDs para novos registros se não existirem
      const processed = newData.map((item, idx) => ({
        id: item.id || `${Date.now()}_${idx}`,
        ...item,
      }));

      const mergedData = [...existingData, ...processed];
      localStorage.setItem(storageKey, JSON.stringify(mergedData));

      return {
        successCount: processed.length,
        errorCount: 0,
        message: `${processed.length} registros importados com sucesso!`,
      };
    } catch (err) {
      return {
        successCount: 0,
        errorCount: 1,
        message: 'Erro de formatação nos dados fornecidos.',
      };
    }
  }
}