import React from 'react';
import { ShoppingSuggestion } from '../types/automation.types';

interface Props {
  items: ShoppingSuggestion[];
}

export function ShoppingSuggestionCard({ items }: Props) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">🛒 Sugestão de Compras (Autogérada)</h4>
        <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
          {items.length} Insumos
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="p-2.5 bg-amber-50/50 border border-amber-200/60 rounded-xl flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-stone-800 block">{item.ingredientName}</span>
              <span className="text-[10px] text-stone-500">
                Estoque Atual: {item.currentStock} {item.unit} | Mínimo: {item.minStock} {item.unit}
              </span>
            </div>
            <span className="font-bold text-amber-800 bg-amber-200/60 px-2 py-1 rounded-lg text-[11px]">
              Comprar +{item.suggestedBuy} {item.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}