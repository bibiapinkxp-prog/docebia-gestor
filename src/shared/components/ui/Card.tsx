import React from 'react';

interface CardProps {
  title?: string;
  value?: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ title, value, subtitle, icon, children, className = '' }) => {
  return (
    <div className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md ${className}`}>
      {title && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</span>
          {icon && <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">{icon}</div>}
        </div>
      )}
      {value !== undefined && <div className="mt-2 text-2xl font-bold text-slate-800">{value}</div>}
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
      {children}
    </div>
  );
};