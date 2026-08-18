export * from '@/modules/estoque/services/StockService';
import { StockService } from '@/modules/estoque/services/StockService';

export const EstoqueService = {
  consumirInsumosFichaTecnica: StockService.consumirInsumosFichaTecnica,
  gerarListaCompras: StockService.gerarListaCompras,
};