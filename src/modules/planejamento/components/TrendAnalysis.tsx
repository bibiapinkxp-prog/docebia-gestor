import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const TrendAnalysis: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 text-xs space-y-2">
      <h4 className="font-black text-stone-800 text-xs uppercase tracking-wider">Tendencias da Semana</h4>
      <div className="space-y-1.5">
        <div className="flex justify-between items-center font-semibold">
          <span className="text-stone-600">Bolos de Pote (Gourmet)</span>
          <span className="text-emerald-600 flex items-center font-bold">
            <ArrowUpRight size={14} /> +24%
          </span>
        </div>
        <div className="flex justify-between items-center font-semibold">
          <span className="text-stone-600">Mini Pudins</span>
          <span className="text-rose-600 flex items-center font-bold">
            <ArrowDownRight size={14} /> -5%
          </span>
        </div>
      </div>
    </div>
  );
};