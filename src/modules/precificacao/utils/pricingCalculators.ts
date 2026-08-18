import { PricingCalculationInput, ChannelConfig, ChannelPricingResult } from '../types/pricing.types';

// Função auxiliar de arredondamento
function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Calcula o custo total unitário somando ingredientes, embalagem, mão de obra e custos operacionais.
 */
export function calculateTotalUnitCost(
  input: Omit<PricingCalculationInput, 'desiredMarginPercent' | 'taxPercent'>
): number {
  const totalBatch = input.ingredientsCost + input.packagingCost + input.laborCost + input.operationalCost;
  const yieldQty = input.batchYield > 0 ? input.batchYield : 1;
  return roundMoney(totalBatch / yieldQty);
}

/**
 * Calcula o Preço Recomendado com base na Margem de Lucro Desejada e Taxas usando a fórmula de Margem sobre Venda (Markup Por Dentro):
 * Preço = (CustoTotal + TaxaFixa) / (1 - (Margem% + Taxas% + Impostos%))
 */
export function calculateChannelPrice(
  unitCost: number,
  desiredMarginPercent: number,
  taxPercent: number,
  channel: ChannelConfig
): ChannelPricingResult {
  const channelPercent = channel.commissionPercent + channel.paymentFeePercent;
  const totalDeductionPercent = (desiredMarginPercent + taxPercent + channelPercent) / 100;

  let suggestedPrice = 0;

  // Trava para evitar divisão por zero ou negativa se as taxas ultrapassarem 95%
  if (totalDeductionPercent >= 0.95) {
    const maxAllowedDeduction = 0.95;
    suggestedPrice = (unitCost + (channel.fixedFee || 0)) / (1 - maxAllowedDeduction);
  } else {
    suggestedPrice = (unitCost + (channel.fixedFee || 0)) / (1 - totalDeductionPercent);
  }

  suggestedPrice = roundMoney(suggestedPrice);

  // Valores em R$ das deduções
  const channelFeesValue = roundMoney(
    suggestedPrice * (channelPercent / 100) + (channel.fixedFee || 0)
  );
  const taxValue = roundMoney(suggestedPrice * (taxPercent / 100));
  const netProfitValue = roundMoney(suggestedPrice - unitCost - channelFeesValue - taxValue);
  
  // Margem Bruta Real em %
  const grossMarginPercent = Math.round((netProfitValue / (suggestedPrice || 1)) * 1000) / 10;

  return {
    channelId: channel.id,
    channelName: channel.name,
    suggestedPrice,
    grossMarginPercent,
    netProfitValue,
    channelFeesValue,
    taxValue,
    totalCost: unitCost,
  };
}