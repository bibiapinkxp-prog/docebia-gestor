import React, { useState } from 'react';
import { Customer } from '../types/customer.types';
import { LoyaltyEngine } from '../loyalty/loyaltyEngine';

interface Props {
  customer: Customer;
  onRedeemSuccess?: (updatedCustomer: Customer) => void;
}

export function CustomerLoyalty({ customer }: Props) {
  const [pointsToRedeem, setPointsToRedeem] = useState<number>(100);
  const points = customer.loyalty?.points || 0;
  const discountAmount = LoyaltyEngine.calculateRedemptionDiscount(pointsToRedeem);

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h3 className="text-lg font-bold text-stone-800">Programa de Fidelidade</h3>
          <p className="text-xs text-stone-500">Saldo acumulado e resgate de pontos</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl text-right">
          <p className="text-xs font-semibold text-amber-700">Saldo Atual</p>
          <p className="text-2xl font-extrabold text-amber-900">{points} pts</p>
        </div>
      </div>

      {/* Exemplo de Exibição / Simulação de Resgate */}
      <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-3">
        <h4 className="text-sm font-semibold text-stone-700">Simular Resgate de Desconto</h4>
        <div className="flex gap-3 items-center">
          <input
            type="number"
            min="10"
            step="10"
            value={pointsToRedeem}
            onChange={(e) => setPointsToRedeem(Number(e.target.value))}
            className="p-2 text-sm border rounded-lg w-32 border-stone-300"
          />
          <span className="text-sm text-stone-600">
            pontos = <strong className="text-emerald-600">R$ {discountAmount.toFixed(2)}</strong> de desconto
          </span>
        </div>
      </div>
    </div>
  );
}