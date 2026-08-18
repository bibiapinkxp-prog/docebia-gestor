import React from 'react';
import { ABCProduct } from '../types/report.types';
import { formatCurrency } from '../utils/reportFormatters';

interface Props {
  data: ABCProduct[];
}

export const ABCAnalysis: React.FC<Props> = ({ data }) => {
  return (
    <div className="space-y-3 text-xs">
      <p className="text-slate-500 font-semibold text-[11px]">
        Classificação de produtos baseada no faturamento acumulado: <br />
        <strong className="text-emerald-700">Classe A:</strong> 70% do faturamento total |{' '}
        <strong className="text-amber-700">Classe B:</strong> 20% do faturamento |{' '}
        <strong className="text-slate-600">Classe C:</strong> 10% restantes.
      </p>

      <div className="space-y-2">
        {data.map((item) => (
          <div key={item.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs ${
                  item.class === 'A'
                    ? 'bg-emerald-100 text-emerald-800'
                    : item.class === 'B'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {item.class}
              </span>
              <div>
                <p className="font-extrabold text-slate-800">{item.name}</p>
                <p className="text-[10px] text-slate-400 font-bold">{item.percentageOfTotal}% do faturamento total</p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-black text-slate-900">{formatCurrency(item.revenue)}</p>
              <p className="text-[10px] text-slate-400 font-bold">Acumulado: {item.cumulativePercentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};