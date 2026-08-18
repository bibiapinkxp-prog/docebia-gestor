import React from 'react';
import { Target } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function GoalsWidget({
  title = 'Meta Mensal',
  current = 0,
  target = 100,
  unit = 'R$',
}) {
  const percentage = Math.min(Math.round((current / target) * 100) || 0, 100);

  return (
    <DashboardWidget
      title={title}
      subtitle="Progresso atual"
      icon={<Target size={18} />}
    >
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold text-stone-700">
          <span>
            {unit} {current.toLocaleString('pt-BR')}
          </span>
          <span className="text-stone-400">
            {unit} {target.toLocaleString('pt-BR')} ({percentage}%)
          </span>
        </div>
        <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-rose-500 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </DashboardWidget>
  );
}

export default GoalsWidget;