export interface ValidationResult<T> {
  validRows: T[];
  invalidRowsCount: number;
  errors: string[];
}

export class ImportValidator {
  /**
   * Valida e sanitiza os dados brutos de acordo com o módulo de destino.
   */
  public static validate(targetModule: string, rawData: Record<string, any>[]): ValidationResult<any> {
    const validRows: any[] = [];
    const errors: string[] = [];
    let invalidRowsCount = 0;

    rawData.forEach((row, index) => {
      const rowNum = index + 2; // +2 considerando cabeçalho na linha 1

      switch (targetModule) {
        case '@app_ingredients_v1': {
          const name = row['ingrediente'] || row['nome'] || row['Ingrediente'];
          const price = parseFloat(row['precoUnidade'] || row['preco'] || row['Preço'] || '0');

          if (!name) {
            errors.push(`Linha ${rowNum}: Nome do insumo é obrigatório.`);
            invalidRowsCount++;
          } else {
            validRows.push({
              id: row.id || `insumo_${Date.now()}_${index}`,
              ingrediente: String(name).trim(),
              marca: row['marca'] || row['Marca'] || '',
              unidade: row['unidade'] || row['Unidade'] || 'un',
              precoUnidade: isNaN(price) ? 0 : price,
              estoqueAtual: parseFloat(row['estoqueAtual'] || row['estoque'] || '0') || 0,
            });
          }
          break;
        }

        case '@app_recipes_v1': {
          const recipeName = row['nome'] || row['receita'] || row['Nome'];

          if (!recipeName) {
            errors.push(`Linha ${rowNum}: Nome da ficha técnica é obrigatório.`);
            invalidRowsCount++;
          } else {
            validRows.push({
              id: row.id || `recipe_${Date.now()}_${index}`,
              nome: String(recipeName).trim(),
              rendimento: row['rendimento'] || row['Rendimento'] || '1 un',
              custoTotal: parseFloat(row['custoTotal'] || row['custo'] || '0') || 0,
              precoSugerido: parseFloat(row['precoSugerido'] || row['preco'] || '0') || 0,
              ingredientes: Array.isArray(row.ingredientes) ? row.ingredientes : [],
            });
          }
          break;
        }

        case '@app_sales_v1': {
          const client = row['cliente'] || row['Cliente'] || 'Balcão';
          const total = parseFloat(row['valorTotal'] || row['valor'] || row['Total'] || '0');

          if (isNaN(total) || total <= 0) {
            errors.push(`Linha ${rowNum}: Valor total da venda é inválido.`);
            invalidRowsCount++;
          } else {
            validRows.push({
              id: row.id || `sale_${Date.now()}_${index}`,
              data: row['data'] || row['Data'] || new Date().toISOString().split('T')[0],
              cliente: String(client).trim(),
              valorTotal: total,
              formaPagamento: row['formaPagamento'] || row['Pagamento'] || 'PIX',
              canal: row['canal'] || row['Canal'] || 'Direto',
            });
          }
          break;
        }

        default: {
          validRows.push({
            id: row.id || `${Date.now()}_${index}`,
            ...row,
          });
          break;
        }
      }
    });

    return {
      validRows,
      invalidRowsCount,
      errors,
    };
  }
}