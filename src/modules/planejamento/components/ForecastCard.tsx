import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ForecastCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  colorClass,
  bgClass,
}) => {
  return (
    <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between text-xs">
      <div>
        <span className="text-stone-500 font-bold block">{title}</span>
        <p className={`text-2xl font-black mt-0.5 ${colorClass}`}>{value}</p>
        <span className="text-[10px] font-semibold text-stone-400 mt-1 block">{subtitle}</span>
      </div>
      <div className={`p-3 rounded-xl ${bgClass} ${colorClass} shrink-0`}>
        <Icon size={20} />
      </div>
    </div>
  );
};