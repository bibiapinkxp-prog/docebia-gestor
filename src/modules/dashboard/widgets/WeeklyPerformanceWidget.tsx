import React from 'react';
import { Activity } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function WeeklyPerformanceWidget({ data = [] }: { data?: Array<{ day: string; value: number }> }) {
  return (
    <DashboardWidget
      title="Desempenho Semanal"
      subtitle="Evolução dos últimos 7 dias"
      icon={<Activity size={18} />}
    >
      {data.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">Sem histórico nesta semana.</p>
      ) : (
        <div className="flex items-end justify-between h-24 gap-1 pt-2">
          {data.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-rose-400 rounded-t-sm"
                style={{ height: `${Math.min(item.value, 100)}%` }}
              />
              <span className="text-[9px] text-stone-400 uppercase">{item.day}</span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default WeeklyPerformanceWidget;