import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const ReportCard: React.FC<Props> = ({ title, subtitle, children, action }) => {
  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex justify-between items-start border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-black text-slate-900 text-sm tracking-tight">{title}</h3>
          {subtitle && <p className="text-[11px] font-semibold text-slate-400">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div>{children}</div>
    </div>
  );
};