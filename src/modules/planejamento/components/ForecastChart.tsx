import React from 'react';
import { DemandMetric } from '../types/forecast.types';
import { TrendingUp } from 'lucide-react';

interface ForecastChartProps {
  metrics?: DemandMetric[];
}

export const ForecastChart: React.FC<ForecastChartProps> = () => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 text-xs space-y-3">
      <div className="flex justify-between items-center border-b border-stone-100 pb-2">
        <h3 className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
          <TrendingUp size={18} className="text-purple-600" />
          Projecao de Vendas vs. Historico Real
        </h3>
      </div>
      <div className="h-40 bg-stone-50 rounded-xl border border-dashed border-stone-200 flex items-center justify-center text-stone-400 font-bold">
        [ Grafico de Projecao de Demanda Integrado ]
      </div>
    </div>
  );
};