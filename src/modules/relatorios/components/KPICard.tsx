import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  title: string;
  value: string;
  subtitle?: string;
  growth?: number;
  icon: React.ReactNode;
}

export const KPICard: React.FC<Props> = ({ title, value, subtitle, growth, icon }) => {
  const isPositive = growth !== undefined && growth >= 0;

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
      <div className="flex justify-between items-center text-slate-500">
        <span className="text-[11px] font-extrabold uppercase tracking-wide">{title}</span>
        <div className="p-2 bg-pink-50 text-pink-600 rounded-xl">{icon}</div>
      </div>

      <div className="text-xl font-black text-slate-900 tracking-tight">{value}</div>

      <div className="flex items-center justify-between text-[11px] font-bold">
        {growth !== undefined && (
          <span className={`flex items-center gap-0.5 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
            {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {Math.abs(growth)}%
          </span>
        )}
        {subtitle && <span className="text-slate-400 font-semibold">{subtitle}</span>}
      </div>
    </div>
  );
};