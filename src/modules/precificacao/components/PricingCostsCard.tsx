import React from 'react';

interface PricingCostsCardProps {
  ingredientsCost: number;
  packagingCost: number;
  laborCost: number;
  operationalCost: number;
  totalCostUnit: number;
}

export const PricingCostsCard: React.FC<PricingCostsCardProps> = ({
  ingredientsCost,
  packagingCost,
  laborCost,
  operationalCost,
  totalCostUnit,
}) => {
  const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

  return (
    <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-xs space-y-1.5 font-mono">
      <div className="flex justify-between text-stone-600">
        <span>Custo dos ingredientes</span>
        <span>{fmt(ingredientsCost)}</span>
      </div>
      <div className="flex justify-between text-stone-600">
        <span>Embalagem</span>
        <span>{fmt(packagingCost)}</span>
      </div>
      <div className="flex justify-between text-stone-600">
        <span>Mão de obra</span>
        <span>{fmt(laborCost)}</span>
      </div>
      <div className="flex justify-between text-stone-600">
        <span>Custos operacionais</span>
        <span>{fmt(operationalCost)}</span>
      </div>
      <div className="border-t border-stone-300 pt-1.5 flex justify-between font-black text-stone-900 text-sm">
        <span>Custo total unitário</span>
        <span className="text-rose-600">{fmt(totalCostUnit)}</span>
      </div>
    </div>
  );
};