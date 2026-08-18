import React, { ReactNode } from 'react';

interface StockSummaryCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  variant?: 'default' | 'warning' | 'success';
}

export function StockSummaryCard({
  title,
  value,
  subtitle,
  icon,
  variant = 'default',
}: StockSummaryCardProps) {
  const bgColors = {
    default: 'bg-white border-rose-100/70',
    warning: 'bg-amber-50/50 border-amber-200/60',
    success: 'bg-emerald-50/50 border-emerald-200/60',
  };

  return (
    <div className={`rounded-2xl border p-4 shadow-xs flex items-center justify-between ${bgColors[variant]}`}>
      <div className="space-y-1">
        <span className="block text-xs font-semibold text-stone-500">{title}</span>
        <span className="block text-2xl font-extrabold text-stone-800">{value}</span>
        {subtitle && <span className="block text-[10px] text-stone-400">{subtitle}</span>}
      </div>
      {icon && <div className="p-2.5 bg-stone-50 rounded-xl text-stone-600">{icon}</div>}
    </div>
  );
}

export default StockSummaryCard;