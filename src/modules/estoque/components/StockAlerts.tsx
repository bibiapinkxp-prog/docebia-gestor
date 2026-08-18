import React from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { StockItem } from '../types/stock.types';
import { getStockStatus } from '../utils/stockCalculators';

interface StockAlertsProps {
  items: StockItem[];
  onMoveStock: (item: StockItem) => void;
}

export function StockAlerts({ items, onMoveStock }: StockAlertsProps) {
  const criticalItems = items.filter((i) => {
    const status = getStockStatus(i);
    return status === 'low' || status === 'out';
  });

  if (criticalItems.length === 0) return null;

  return (
    <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
        <AlertTriangle size={16} className="text-amber-600 shrink-0" />
        <span>Atenção: {criticalItems.length} item(ns) precisam de reposição urgente</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {criticalItems.map((item) => (
          <div
            key={item.id}
            className="bg-white p-2.5 rounded-xl border border-amber-200/60 flex items-center justify-between text-xs"
          >
            <div>
              <p className="font-bold text-stone-800 leading-tight">{item.name}</p>
              <p className="text-[10px] text-amber-700 font-semibold">
                Atual: {item.currentStock} {item.unit} | Mín: {item.minStock} {item.unit}
              </p>
            </div>
            <button
              onClick={() => onMoveStock(item)}
              className="p-1.5 hover:bg-amber-100 text-amber-800 rounded-lg transition-colors cursor-pointer"
              title="Repor Estoque"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StockAlerts;