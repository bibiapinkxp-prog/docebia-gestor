import React from 'react';
import { ProductionSuggestion } from '../types/automation.types';

interface Props {
  suggestions: ProductionSuggestion[];
}

export function ProductionSuggestionCard({ suggestions }: Props) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">👩‍🍳 Sugestão de Produção</h4>
        <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
          {suggestions.length} Lotes
        </span>
      </div>

      <div className="space-y-2">
        {suggestions.map((item) => (
          <div key={item.id} className="p-2.5 bg-purple-50/50 border border-purple-200/60 rounded-xl flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-stone-800 block">{item.recipeName}</span>
              <span className="text-[10px] text-stone-500">
                {item.pendingOrdersCount} pedidos pendentes aguardando este item
              </span>
            </div>
            <span className="font-bold text-purple-800 bg-purple-200/60 px-2 py-1 rounded-lg text-[11px]">
              Produzir {item.suggestedBatches} Lote(s)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}