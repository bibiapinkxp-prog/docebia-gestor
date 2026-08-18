import { CsvExporter } from './CsvExporter';

export class ExcelExporter {
  static exportToExcel(filename: string, rows: object[]) {
    // Exportação rápida formatada compatível com MS Excel
    CsvExporter.exportToCsv(`${filename}_excel`, rows);
  }
}