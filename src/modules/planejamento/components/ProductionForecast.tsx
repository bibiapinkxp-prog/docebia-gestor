import React from 'react';
import { ProductionSuggestion } from '../types/forecast.types';
import { ChefHat, Flame, AlertCircle } from 'lucide-react';

interface ProductionForecastProps {
  suggestions: ProductionSuggestion[];
  onConfirmProduction?: (suggestion: ProductionSuggestion) => void;
}

export const ProductionForecast: React.FC<ProductionForecastProps> = ({
  suggestions,
  onConfirmProduction,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 text-xs space-y-3">
      <div className="flex justify-between items-center border-b border-stone-100 pb-2">
        <h3 className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
          <ChefHat size={18} className="text-rose-600" />
          Sugestao de Producao (O que produzir?)
        </h3>
        <span className="text-stone-400 font-bold">{suggestions.length} itens recomendados</span>
      </div>

      <div className="divide-y divide-stone-100">
        {suggestions.map((item) => (
          <div key={item.productId} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-black text-stone-800 text-sm">{item.productName}</span>
                <span
                  className={`px-2 py-0.5 rounded-md font-black text-[10px] ${
                    item.priority === 'ALTA'
                      ? 'bg-rose-100 text-rose-700'
                      : item.priority === 'MEDIA'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {item.priority} PRIORIDADE
                </span>
              </div>
              <p className="text-stone-500 text-[11px] font-medium flex items-center gap-1">
                <AlertCircle size={12} className="text-stone-400 shrink-0" />
                {item.reason}
              </p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <div className="text-right">
                <span className="text-[10px] text-stone-400 font-bold block uppercase">Produzir</span>
                <span className="text-base font-black text-rose-600">
                  {item.suggestedQuantity} {item.unit}
                </span>
              </div>

              {onConfirmProduction && (
                <button
                  onClick={() => onConfirmProduction(item)}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition cursor-pointer"
                >
                  Lancar Producao
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};