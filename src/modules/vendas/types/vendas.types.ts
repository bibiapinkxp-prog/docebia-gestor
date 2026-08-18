import { WeightUnit } from '../../fichas-tecnicas/types/recipe.types';

// Unificando os canais e pagamentos para garantir compatibilidade total no sistema
export type FormaPagamento = 'PIX' | 'DINHEIRO' | 'CARTAO_CREDITO' | 'CARTAO_DEBITO' | 'LINK_PAGAMENTO' | 'OUTRO';

export type CanalVenda = 'IFOOD' | 'WHATSAPP' | 'INSTAGRAM' | 'BALCAO' | 'TELEFONE' | 'OUTRO';

export type StatusVenda = 'PAGA' | 'CANCELADA' | 'EM_ANDAMENTO';

export interface ProdutoVendaItem {
  produtoId: string;
  nome: string;
  categoria?: string;
  precoUnitario: number;
  custoUnitario: number; // Custo derivado da ficha técnica
  quantidade: number;
  unidade?: WeightUnit;
  descontoItem: number;
  subtotal: number;
  fotoUrl?: string;
}

export interface TaxasVenda {
  taxaPlataformaPorcentagem: number; // ex: 27% do iFood
  taxaPlataformaValor: number;
  taxaEntrega: number;
  taxaPagamento: number; // Taxa de máquina de cartão / Pix
  outrasTaxas: number;
  totalTaxas: number;
}

export interface ClienteVenda {
  id?: string;
  nome: string;
  telefone?: string;
  totalGastoHistorico?: number;
  ultimaCompra?: string;
}

export interface Venda {
  id: string;
  codigoVenda: string; // Ex: #0045
  dataHora: string;
  cliente: ClienteVenda;
  itens: ProdutoVendaItem[];
  subtotal: number;
  descontoGeral: number;
  descontoTipo: 'brl' | 'percentual';
  valorDescontoGeral: number;
  taxas: TaxasVenda;
  valorTotal: number;
  receitaLiquida: number; // Valor final descontando taxas
  custoTotalIngredientes: number; // Custo dos insumos + embalagens
  lucroEstimado: number; // Receita Líquida - Custo Total
  formaPagamento: FormaPagamento;
  detalhesCartao?: {
    tipo: 'debito' | 'credito';
    parcelas: number;
    taxaMaquininhaPercentual: number;
  };
  canalVenda: CanalVenda;
  status: StatusVenda;
  motivoCancelamento?: string;
}

export interface VendaDashboardMetrics {
  faturamentoHoje: number;
  faturamentoMes: number;
  numeroVendas: number;
  ticketMedio: number;
  produtosVendidosCount: number;
  lucroEstimadoTotal: number;
}

export interface VendaFiltros {
  periodo: 'hoje' | 'ontem' | 'semana' | 'mes' | 'personalizado';
  dataInicio?: string;
  dataFim?: string;
  clienteId?: string;
  formaPagamento?: FormaPagamento | 'todos';
  canalVenda?: CanalVenda | 'todos';
  status?: StatusVenda | 'todos';
  buscaRapida?: string;
}