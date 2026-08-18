import React from 'react';
import { PlanningSummary } from '../types/forecast.types';
import { DollarSign } from 'lucide-react';

interface FinanceForecastProps {
  summary: PlanningSummary;
}

export const FinanceForecast: React.FC<FinanceForecastProps> = ({ summary }) => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 text-xs space-y-3">
      <h3 className="font-extrabold text-stone-900 text-sm flex items-center gap-2 border-b border-stone-100 pb-2">
        <DollarSign size={18} className="text-emerald-600" />
        Previsao Financeira do Plano
      </h3>
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="p-2.5 bg-emerald-50 rounded-xl">
          <span className="text-[10px] text-emerald-700 font-bold block">Faturamento Est.</span>
          <span className="text-base font-black text-emerald-700">
            R$ {summary.projectedRevenue.toFixed(2).replace('.', ',')}
          </span>
        </div>
        <div className="p-2.5 bg-blue-50 rounded-xl">
          <span className="text-[10px] text-blue-700 font-bold block">Lucro Previsto</span>
          <span className="text-base font-black text-blue-700">
            R$ {summary.estimatedProfit.toFixed(2).replace('.', ',')}
          </span>
        </div>
      </div>
    </div>
  );
};