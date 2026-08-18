export const calcularCustoUnitarioInsumo = (precoEmbalagem: number, qtdEmbalagem: number): number => {
  if (qtdEmbalagem <= 0) return 0;
  return precoEmbalagem / qtdEmbalagem;
};

/**
 * Calcula a margem de lucro real (%)
 */
export const calcularMargemLucro = (precoVenda: number, custoTotal: number): number => {
  if (precoVenda <= 0) return 0;
  return ((precoVenda - custoTotal) / precoVenda) * 100;
};

/**
 * Calcula o preço de venda sugerido com base no custo e na margem desejada (%)
 */
export const calcularPrecoSugerido = (custoTotal: number, margemDesejadaPorcentagem: number): number => {
  return custoTotal * (1 + margemDesejadaPorcentagem / 100);
};