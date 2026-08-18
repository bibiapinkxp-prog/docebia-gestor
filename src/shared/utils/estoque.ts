import React from 'react';
export function processarBaixaProducao({
  fichaTecnica,
  quantidadeProduzida, // ex: 10 unidades
  ingredientes,
  setIngredientes,
  embalagens,
  setEmbalagens,
  setMovimentacoes // Histórico global de entradas e saídas
}) {
  if (!fichaTecnica || quantidadeProduzida <= 0) return { sucesso: false, erro: 'Dados inválidos' };

  // O fator multiplica as quantidades da receita pela quantidade de lotes/unidades fabricadas
  const rendimentoBase = parseFloat(fichaTecnica.rendimento) || 1;
  const fatorMultiplicador = quantidadeProduzida / rendimentoBase;

  const novasMovimentacoes = [];
  const alertasEstoqueBaixo = [];

  // --- 1. BAIXA DE INGREDIENTES ---
  const novosIngredientes = ingredientes.map(ing => {
    const itemFicha = (fichaTecnica.ingredientes || []).find(i => i.ingredienteId === ing.id);
    if (!itemFicha) return ing;

    const quantidadeConsumida = (parseFloat(itemFicha.quantidade) || 0) * fatorMultiplicador;
    const novoEstoque = Math.max(0, (parseFloat(ing.estoqueAtual) || 0) - quantidadeConsumida);

    // Registra a movimentação
    novasMovimentacoes.push({
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      data: new Date().toISOString(),
      tipo: 'SAIDA_PRODUCAO',
      itemNome: ing.nome,
      categoria: 'Ingrediente',
      quantidadeConsumida,
      unidade: ing.unidade,
      estoqueAnterior: ing.estoqueAtual,
      estoqueAtual: novoEstoque,
      referencia: fichaTecnica.produtoNome
    });

    // Checa alerta de estoque baixo
    if (novoEstoque <= (parseFloat(ing.estoqueMinimo) || 0)) {
      alertasEstoqueBaixo.push(`${ing.nome} está abaixo do estoque mínimo! (${novoEstoque} ${ing.unidade})`);
    }

    return { ...ing, estoqueAtual: novoEstoque };
  });

  // --- 2. BAIXA DE EMBALAGENS ---
  const novasEmbalagens = embalagens.map(emb => {
    const itemFicha = (fichaTecnica.embalagens || []).find(e => e.embalagemId === emb.id);
    if (!itemFicha) return emb;

    const quantidadeConsumida = (parseFloat(itemFicha.quantidade) || 0) * fatorMultiplicador;
    const novoEstoque = Math.max(0, (parseFloat(emb.estoqueAtual) || 0) - quantidadeConsumida);

    novasMovimentacoes.push({
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      data: new Date().toISOString(),
      tipo: 'SAIDA_PRODUCAO',
      itemNome: emb.nome,
      categoria: 'Embalagem',
      quantidadeConsumida,
      unidade: emb.unidade || 'un',
      estoqueAnterior: emb.estoqueAtual,
      estoqueAtual: novoEstoque,
      referencia: fichaTecnica.produtoNome
    });

    if (novoEstoque <= (parseFloat(emb.estoqueMinimo) || 0)) {
      alertasEstoqueBaixo.push(`${emb.nome} está abaixo do estoque mínimo! (${novoEstoque} un)`);
    }

    return { ...emb, estoqueAtual: novoEstoque };
  });

  // --- 3. ATUALIZA ESTADOS NO STORAGE ---
  setIngredientes(novosIngredientes);
  setEmbalagens(novasEmbalagens);
  if (setMovimentacoes) {
    setMovimentacoes(prev => [...novasMovimentacoes, ...(prev || [])]);
  }

  return {
    sucesso: true,
    alertas: alertasEstoqueBaixo
  };
}