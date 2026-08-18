import { ProductPricing, ChannelConfig } from '../types/pricing.types';
import { calculateTotalUnitCost, calculateChannelPrice } from '../utils/pricingCalculators';

export const DEFAULT_CHANNELS: ChannelConfig[] = [
  { id: 'direta', name: 'Venda Direta / WhatsApp', commissionPercent: 0, paymentFeePercent: 1.99, fixedFee: 0 },
  { id: 'ifood', name: 'iFood (Entrega Parceira)', commissionPercent: 23, paymentFeePercent: 3.2, fixedFee: 0 },
  { id: 'outros', name: 'Outros Canais / Encomenda', commissionPercent: 10, paymentFeePercent: 2.5, fixedFee: 0 },
];

export class PricingService {
  static async getProductsPricing(): Promise<ProductPricing[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mock: ProductPricing[] = [
          {
            id: '1',
            productName: 'Bolo de Pote Ninho c/ Nutella',
            category: 'Bolos de Pote',
            ingredientsCost: 5.0,
            packagingCost: 0.8,
            laborCost: 1.0,
            operationalCost: 0.7,
            totalCostUnit: 7.5,
            taxPercent: 3.0, // MEI / Simples
            desiredMarginPercent: 40.0,
            basePriceDirect: 13.15,
            lastUpdated: '2026-08-10',
            isAlertMargin: false,
            channels: [
              calculateChannelPrice(7.5, 40, 3, DEFAULT_CHANNELS[0]),
              calculateChannelPrice(7.5, 40, 3, DEFAULT_CHANNELS[1]),
              calculateChannelPrice(7.5, 40, 3, DEFAULT_CHANNELS[2]),
            ],
          },
          {
            id: '2',
            productName: 'Cone Trufado Banoffee',
            category: 'Cones Trufados',
            ingredientsCost: 3.2,
            packagingCost: 0.5,
            laborCost: 0.8,
            operationalCost: 0.5,
            totalCostUnit: 5.0,
            taxPercent: 3.0,
            desiredMarginPercent: 35.0,
            basePriceDirect: 8.62,
            lastUpdated: '2026-08-01',
            isAlertMargin: false,
            channels: [
              calculateChannelPrice(5.0, 35, 3, DEFAULT_CHANNELS[0]),
              calculateChannelPrice(5.0, 35, 3, DEFAULT_CHANNELS[1]),
              calculateChannelPrice(5.0, 35, 3, DEFAULT_CHANNELS[2]),
            ],
          },
          {
            id: '3',
            productName: 'Mini Pudim Tradicional',
            category: 'Sobremesas',
            ingredientsCost: 2.0,
            packagingCost: 0.6,
            laborCost: 0.7,
            operationalCost: 0.4,
            totalCostUnit: 3.7,
            taxPercent: 3.0,
            desiredMarginPercent: 20.0, // Margem baixa alerta
            basePriceDirect: 4.8,
            lastUpdated: '2026-07-25',
            isAlertMargin: true,
            channels: [
              calculateChannelPrice(3.7, 20, 3, DEFAULT_CHANNELS[0]),
              calculateChannelPrice(3.7, 20, 3, DEFAULT_CHANNELS[1]),
              calculateChannelPrice(3.7, 20, 3, DEFAULT_CHANNELS[2]),
            ],
          },
        ];
        resolve(mock);
      }, 300);
    });
  }
}