import React from 'react';
import { DashboardWidget } from './DashboardWidget';
import { SystemAlert } from '../types';

interface AlertCenterProps {
  alerts: SystemAlert[];
  onDismiss?: (id: string) => void;
  className?: string;
}

export function AlertCenter({ alerts = [], className = '' }: AlertCenterProps) {
  const getBadgeStyle = (priority: string) => {
    switch (priority) {
      case 'CRITICAL':
      case 'danger':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'HIGH':
      case 'warning':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-stone-100 text-stone-600 border-stone-200';
    }
  };

  return (
    <DashboardWidget
      title="Central de Alertas"
      subtitle="Avisos importantes do sistema em tempo real"
      icon="🔔"
      className={className}
    >
      {alerts.length === 0 ? (
        <div className="py-8 text-center text-stone-400 text-xs font-medium">
          ✨ Tudo em ordem! Nenhum alerta pendente no momento.
        </div>
      ) : (
        <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-3 rounded-xl bg-stone-50/80 border border-stone-100 flex items-start justify-between gap-3 transition-colors hover:bg-stone-100/60"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${getBadgeStyle(
                      alert.priority
                    )}`}
                  >
                    {alert.priority}
                  </span>
                  <span className="text-xs font-bold text-stone-800 truncate">
                    {alert.title}
                  </span>
                </div>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {alert.message}
                </p>
              </div>
              {alert.timestamp && (
                <span className="text-[10px] text-stone-400 whitespace-nowrap shrink-0 mt-0.5">
                  {alert.timestamp}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default AlertCenter;