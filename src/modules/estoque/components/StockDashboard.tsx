import React from 'react';
import { StockItem } from '../types/stock.types';
import { formatCurrency } from '../utils/stockCalculators';

interface StockDashboardProps {
  items: StockItem[];
}

export function StockDashboard({ items }: StockDashboardProps) {
  const ingredients = items.filter((i) => i.category === 'Ingrediente');
  const finished = items.filter((i) => i.category === 'Produto Acabado');

  const ingredientsValue = ingredients.reduce((acc, i) => acc + i.currentStock * i.unitCost, 0);
  const finishedValue = finished.reduce((acc, i) => acc + i.currentStock * i.unitCost, 0);
  const totalValue = ingredientsValue + finishedValue;

  const ingredientsPerc = totalValue > 0 ? Math.round((ingredientsValue / totalValue) * 100) : 0;
  const finishedPerc = totalValue > 0 ? Math.round((finishedValue / totalValue) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl border border-rose-100 p-5 space-y-4 text-xs">
      <h3 className="font-bold text-stone-800 text-sm">Distribuição de Capital no Estoque</h3>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between mb-1 font-bold">
            <span className="text-stone-700">Ingredientes ({ingredientsPerc}%)</span>
            <span className="text-stone-800">{formatCurrency(ingredientsValue)}</span>
          </div>
          <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
            <div className="bg-rose-400 h-full transition-all" style={{ width: `${ingredientsPerc}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-1 font-bold">
            <span className="text-stone-700">Produtos Acabados ({finishedPerc}%)</span>
            <span className="text-stone-800">{formatCurrency(finishedValue)}</span>
          </div>
          <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full transition-all" style={{ width: `${finishedPerc}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default StockDashboard;