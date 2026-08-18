import React from 'react';
import { DollarSign, Percent, TrendingUp } from 'lucide-react';

interface PricingSummaryProps {
  desiredMarginPercent: number;
  suggestedPriceDirect: number;
  netProfit: number;
}

export const PricingSummary: React.FC<PricingSummaryProps> = ({
  desiredMarginPercent,
  suggestedPriceDirect,
  netProfit,
}) => {
  const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-emerald-700 uppercase">Preço Sugerido (Venda Direta)</span>
          <p className="text-xl font-black text-emerald-700 mt-0.5">{fmt(suggestedPriceDirect)}</p>
        </div>
        <div className="bg-emerald-200/60 p-2.5 rounded-xl text-emerald-800">
          <DollarSign size={20} />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-blue-700 uppercase">Margem Desejada</span>
          <p className="text-xl font-black text-blue-700 mt-0.5">{desiredMarginPercent}%</p>
        </div>
        <div className="bg-blue-200/60 p-2.5 rounded-xl text-blue-800">
          <Percent size={20} />
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 p-3.5 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-purple-700 uppercase">Lucro Líquido p/ Unidade</span>
          <p className="text-xl font-black text-purple-700 mt-0.5">{fmt(netProfit)}</p>
        </div>
        <div className="bg-purple-200/60 p-2.5 rounded-xl text-purple-800">
          <TrendingUp size={20} />
        </div>
      </div>
    </div>
  );
};