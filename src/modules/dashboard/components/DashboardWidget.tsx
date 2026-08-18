import React from 'react';

export interface DashboardWidgetProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function DashboardWidget({
  title,
  subtitle,
  icon,
  action,
  children,
  className = '',
}: DashboardWidgetProps) {
  return (
    <div
      className={`bg-white rounded-2xl p-5 border border-rose-100/70 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between w-full overflow-hidden ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center font-semibold text-base shrink-0">
                {icon}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-stone-800 tracking-tight truncate">
                {title}
              </h3>
              {subtitle && (
                <p className="text-[11px] text-stone-400 font-normal truncate mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        <div className="w-full">{children}</div>
      </div>
    </div>
  );
}

export default DashboardWidget;