export const INITIAL_PRODUTOS = [
  {
    id: '1',
    nome: 'Bolo de Pote Ninho com Nutella',
    categoria: 'Bolo de Pote',
    custoProducao: 4.50,
    precoVenda: 15.00,
    estoqueMinimo: 10,
    estoqueAtual: 18,
    unidade: 'un',
  },
  {
    id: '2',
    nome: 'Mini Pudim Tradicional',
    categoria: 'Pudim',
    custoProducao: 2.80,
    precoVenda: 10.00,
    estoqueMinimo: 15,
    estoqueAtual: 8, // Alerta de baixo estoque
    unidade: 'un',
  },
  {
    id: '3',
    nome: 'Banoffee no Copo 250ml',
    categoria: 'Sobremesa',
    custoProducao: 5.20,
    precoVenda: 18.00,
    estoqueMinimo: 8,
    estoqueAtual: 12,
    unidade: 'un',
  },
];

export const INITIAL_RECEITAS = [
  {
    id: '101',
    nome: 'Massa Base Bolo de Pote',
    rendimento: 12,
    unidadeRendimento: 'potes',
    custoTotal: 18.00,
    ingredientes: [
      { nome: 'Farinha de Trigo', quantidade: 500, unidade: 'g', custo: 3.50 },
      { nome: 'Açúcar', quantidade: 400, unidade: 'g', custo: 2.20 },
      { nome: 'Ovos', quantidade: 4, unidade: 'un', custo: 4.00 },
      { nome: 'Leite', quantidade: 250, unidade: 'ml', custo: 1.80 },
    ],
  },
];