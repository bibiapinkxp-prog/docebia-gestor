import React from 'react';

interface DashboardSectionProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function DashboardSection({
  title,
  subtitle,
  action,
  children,
  className = '',
}: DashboardSectionProps) {
  return (
    <section className={`space-y-3 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-1">
          <div>
            {title && (
              <h2 className="text-base font-bold text-stone-800 tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs text-stone-400 font-normal">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div>{children}</div>
    </section>
  );
}

export default DashboardSection;