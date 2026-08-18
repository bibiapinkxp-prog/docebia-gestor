import React from 'react';

interface Props {
  title: string;
  currentValue: string;
  previousValue: string;
  percentageChange: number;
}

export const ComparisonCard: React.FC<Props> = ({ title, currentValue, previousValue, percentageChange }) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
      <h4 className="text-xs font-extrabold text-slate-700">{title}</h4>
      <div className="flex justify-between items-baseline">
        <span className="text-base font-black text-slate-900">{currentValue}</span>
        <span className="text-[10px] text-slate-400 font-bold">Anterior: {previousValue}</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div
          className={`h-full ${percentageChange >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}
          style={{ width: `${Math.min(Math.abs(percentageChange), 100)}%` }}
        ></div>
      </div>
    </div>
  );
};