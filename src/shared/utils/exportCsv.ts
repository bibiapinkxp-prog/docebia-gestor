/**
 * Utilitário para exportar arrays de objetos para arquivo .csv
 */
export function exportToCSV(data, filename = 'relatorio.csv') {
  if (!data || !data.length) {
    alert('Não há dados disponíveis para exportação.');
    return;
  }

  // Pega as chaves dos objetos para criar o cabeçalho
  const headers = Object.keys(data[0]);
  const csvRows = [];

  // Linha 1: Cabeçalhos
  csvRows.push(headers.join(','));

  // Linhas seguintes: Conteúdo
  for (const row of data) {
    const values = headers.map((header) => {
      const val = row[header] !== undefined && row[header] !== null ? row[header] : '';
      const escaped = ('' + val).replace(/"/g, '""'); // Trata aspas duplas
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  }

  // Cria e dispara o download do arquivo no navegador
  const csvString = csvRows.join('\n');
  const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' }); // BOM para UTF-8 (Excel)
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}