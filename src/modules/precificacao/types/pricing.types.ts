import { WeightUnit } from '../../fichas-tecnicas/types/recipe.types';

export interface IngredientCost {
  id: string;
  name: string;
  quantityUsed: number;
  unit: WeightUnit; // Reutilizando a tipagem global de unidades
  costPerUnit: number; // Ex: custo por grama/unidade
  totalCost: number;
}

export interface ChannelConfig {
  id: 'direta' | 'ifood' | 'outros' | string;
  name: string;
  commissionPercent: number; // Taxa de comissão do canal (ex: 12% ou 27% iFood)
  paymentFeePercent: number;  // Taxa do meio de pagamento (ex: 3.2% cartão/Pix)
  fixedFee: number;           // Taxa fixa por pedido/item se houver
  markupMultiplier?: number;
}

export interface PricingCalculationInput {
  ingredientsCost: number;
  packagingCost: number;
  laborCost: number;
  operationalCost: number; // Custos fixos rateados
  taxPercent: number;       // Imposto / MEI
  desiredMarginPercent: number; // Margem de lucro líquida desejada sobre o preço de venda
  batchYield: number;       // Rendimento da receita em unidades
}

export interface ChannelPricingResult {
  channelId: string;
  channelName: string;
  suggestedPrice: number;
  grossMarginPercent: number;
  netProfitValue: number;
  channelFeesValue: number;
  taxValue: number;
  totalCost: number;
}

export interface ProductPricing {
  id: string;
  productName: string;
  category: string;
  ingredientsCost: number;
  packagingCost: number;
  laborCost: number;
  operationalCost: number;
  totalCostUnit: number;
  taxPercent: number;
  desiredMarginPercent: number;
  basePriceDirect: number; // Venda Direta
  channels: ChannelPricingResult[];
  lastUpdated: string;
  isAlertMargin: boolean;
}

export interface PricingHistoryItem {
  id: string;
  date: string;
  oldPrice: number;
  newPrice: number;
  reason: string;
}