export interface CSVParseOptions {
  delimiter?: string;
  hasHeader?: boolean;
}

export class CSVParser {
  /**
   * Converte uma string CSV em um array de objetos ou linhas.
   */
  public static parse(csvContent: string, options: CSVParseOptions = {}): Record<string, string>[] {
    const delimiter = options.delimiter || ',';
    const cleanContent = csvContent.replace(/^\uFEFF/, ''); // Remove Byte Order Mark (BOM) do Excel
    
    const rows = this.parseRows(cleanContent, delimiter);
    if (rows.length === 0) return [];

    const headers = rows[0].map((h) => h.trim());
    const dataRows = rows.slice(1);

    return dataRows
      .filter((row) => row.some((field) => field.trim() !== '')) // Descarta linhas vazias
      .map((row) => {
        const entry: Record<string, string> = {};
        headers.forEach((header, index) => {
          entry[header] = row[index] !== undefined ? row[index].trim() : '';
        });
        return entry;
      });
  }

  /**
   * Divide o conteúdo em linhas e colunas respeitando aspas e caracteres de escape.
   */
  private static parseRows(text: string, delimiter: string): string[][] {
    const rows: string[][] = [];
    let currentRow: string[] = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const nextChar = text[i + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          // Trata aspas duplas ("") dentro de um campo entre aspas
          currentField += '"';
          i++;
        } else {
          // Alterna o estado de estar dentro ou fora de aspas
          inQuotes = !inQuotes;
        }
      } else if (char === delimiter && !inQuotes) {
        // Fim de um campo
        currentRow.push(currentField);
        currentField = '';
      } else if ((char === '\r' || char === '\n') && !inQuotes) {
        // Fim de uma linha
        if (char === '\r' && nextChar === '\n') {
          i++; // Ignora \n em quebras de linha Windows (\r\n)
        }
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += char;
      }
    }

    if (currentField !== '' || currentRow.length > 0) {
      currentRow.push(currentField);
      rows.push(currentRow);
    }

    return rows;
  }
}