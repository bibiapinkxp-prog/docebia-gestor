import React from 'react';

export interface DashboardCardProps {
  title: string;
  icon?: React.ReactNode;
  counter?: number | string;
  subtitle?: string;
  actionButton?: {
    label: string;
    onClick?: () => void;
    href?: string;
  };
  children?: React.ReactNode;
  className?: string;
}

export function DashboardCard({
  title,
  icon,
  counter,
  subtitle,
  actionButton,
  children,
  className = '',
}: DashboardCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl p-5 border border-rose-100/70 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between w-full overflow-hidden ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center font-semibold text-base shrink-0">
                {icon}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-bold text-stone-800 tracking-tight truncate">
                  {title}
                </h3>
                {counter !== undefined && (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-rose-100 text-rose-700 shrink-0">
                    {counter}
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="text-[11px] text-stone-400 font-normal truncate mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {actionButton && (
            <div className="shrink-0">
              {actionButton.href ? (
                <a
                  href={actionButton.href}
                  className="text-xs font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  {actionButton.label}
                  <span aria-hidden="true">→</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={actionButton.onClick}
                  className="text-xs font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  {actionButton.label}
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          )}
        </div>

        {children && <div className="mt-3 w-full">{children}</div>}
      </div>
    </div>
  );
}

export default DashboardCard;