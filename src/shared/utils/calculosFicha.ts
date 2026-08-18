// src/utils/calculosFicha.js

export function calcularCustoFicha(ficha, listaIngredientes = [], listaEmbalagens = []) {
  if (!ficha) return { custoIngredientes: 0, custoEmbalagens: 0, custoTotalLote: 0, custoUnitario: 0 };

  // 1. Custo dos Ingredientes
  const custoIngredientes = (ficha.ingredientes || []).reduce((total, item) => {
    const ing = listaIngredientes.find(i => i.id === item.ingredienteId);
    if (!ing) return total;
    const custoUnitarioBase = ing.custoMedioUnitario || 0; 
    return total + (parseFloat(item.quantidade) || 0) * custoUnitarioBase;
  }, 0);

  // 2. Custo das Embalagens
  const custoEmbalagens = (ficha.embalagens || []).reduce((total, item) => {
    const emb = listaEmbalagens.find(e => e.id === item.embalagemId);
    if (!emb) return total;
    const custoUnitarioBase = emb.custoMedioUnitario || 0;
    return total + (parseFloat(item.quantidade) || 0) * custoUnitarioBase;
  }, 0);

  // 3. Totais
  const custoTotalLote = custoIngredientes + custoEmbalagens;
  const rendimento = parseFloat(ficha.rendimento) || 1;
  const custoUnitario = custoTotalLote / rendimento;

  return {
    custoIngredientes,
    custoEmbalagens,
    custoTotalLote,
    custoUnitario
  };
}