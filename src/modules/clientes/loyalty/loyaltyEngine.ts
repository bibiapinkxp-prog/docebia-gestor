import { LoyaltyAccount, LoyaltyConfig } from '../types/customer.types';

export const DEFAULT_LOYALTY_CONFIG: LoyaltyConfig = {
  enabled: true,
  pointsPerReal: 1, // Ex: R$ 1,00 = 1 Ponto
  redemptionRate: 100, // Ex: 100 Pontos = R$ 10,00 de desconto
  cashbackPercentage: 0,
};

export class LoyaltyEngine {
  public static calculatePointsEarned(amountSpent: number, config: LoyaltyConfig = DEFAULT_LOYALTY_CONFIG): number {
    if (!config.enabled || amountSpent <= 0) return 0;
    return Math.floor(amountSpent * (config.pointsPerReal || 1));
  }

  public static calculateRedemptionDiscount(pointsToRedeem: number, config: LoyaltyConfig = DEFAULT_LOYALTY_CONFIG): number {
    if (!config.enabled || pointsToRedeem <= 0 || !config.redemptionRate) return 0;
    // Exemplo: 100 pontos com redemptionRate = 100 resulta em R$ 10,00 de desconto (proporção de 10:1)
    const discountPerRateUnit = 10;
    return (pointsToRedeem / config.redemptionRate) * discountPerRateUnit;
  }

  public static processEarn(
    currentLoyalty: LoyaltyAccount | undefined,
    amountSpent: number,
    config: LoyaltyConfig = DEFAULT_LOYALTY_CONFIG
  ): LoyaltyAccount {
    const safeLoyalty: LoyaltyAccount = currentLoyalty || {
      points: 0,
      totalEarnedPoints: 0,
      totalRedeemedPoints: 0,
      cashbackBalance: 0,
    };

    const pointsEarned = this.calculatePointsEarned(amountSpent, config);

    return {
      ...safeLoyalty,
      points: safeLoyalty.points + pointsEarned,
      totalEarnedPoints: safeLoyalty.totalEarnedPoints + pointsEarned,
    };
  }

  public static processRedeem(
    currentLoyalty: LoyaltyAccount | undefined,
    pointsToRedeem: number
  ): LoyaltyAccount {
    const safeLoyalty: LoyaltyAccount = currentLoyalty || {
      points: 0,
      totalEarnedPoints: 0,
      totalRedeemedPoints: 0,
      cashbackBalance: 0,
    };

    if (safeLoyalty.points < pointsToRedeem) {
      throw new Error('Saldo insuficiente de pontos para resgate.');
    }

    return {
      ...safeLoyalty,
      points: safeLoyalty.points - pointsToRedeem,
      totalRedeemedPoints: safeLoyalty.totalRedeemedPoints + pointsToRedeem,
    };
  }

  public static processRollback(
    currentLoyalty: LoyaltyAccount | undefined,
    amountSpent: number,
    config: LoyaltyConfig = DEFAULT_LOYALTY_CONFIG
  ): LoyaltyAccount {
    const safeLoyalty: LoyaltyAccount = currentLoyalty || {
      points: 0,
      totalEarnedPoints: 0,
      totalRedeemedPoints: 0,
      cashbackBalance: 0,
    };

    const pointsToDeduct = this.calculatePointsEarned(amountSpent, config);

    return {
      ...safeLoyalty,
      points: Math.max(0, safeLoyalty.points - pointsToDeduct),
      totalEarnedPoints: Math.max(0, safeLoyalty.totalEarnedPoints - pointsToDeduct),
    };
  }
}