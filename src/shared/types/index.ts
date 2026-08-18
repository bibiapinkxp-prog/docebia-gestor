// --- REEXPORTAÇÕES MODULARES ---
export * from './product';
export * from './ingredient';
export * from './customer';
export * from './order';
export * from './financial';
export * from './batch';
export * from './combo';

// --- INSUMOS / ESTOQUE ---
export interface Insumo {
  id: string;
  nome: string;
  categoria: string;
  unidadeMedida: 'g' | 'kg' | 'ml' | 'l' | 'un';
  quantidadeEmbalagem: number;
  precoCusto: number;
  custoUnitario: number;
  estoqueAtual: number;
  estoqueMinimo: number;
  updatedAt?: string;
}

// --- FICHA TÉCNICA / RECEITAS ---
export interface ItemFichaTecnica {
  insumoId: string;
  tipo: 'ingrediente' | 'embalagem';
  nome: string;
  quantidade: number;
  unidadeMedida: string;
  custoCalculado: number;
}

export interface Receita {
  id: string;
  nome: string;
  categoria: string;
  rendimentoUnidades: number;
  itens: ItemFichaTecnica[];
  custoTotal: number;
  custoUnitario: number;
  tempoPreparoMinutos?: number;
  observacoes?: string;
}