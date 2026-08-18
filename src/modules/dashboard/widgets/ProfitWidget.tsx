import React from 'react';
import { TrendingUp } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function ProfitWidget({ profit = 'R$ 0,00', margin = '0%' }) {
  return (
    <DashboardCard
      title="Lucro Estimado"
      subtitle={`Margem: ${margin}`}
      icon={<TrendingUp size={18} className="text-emerald-600" />}
    >
      <div className="mt-1">
        <span className="text-2xl font-extrabold text-stone-800">{profit}</span>
      </div>
    </DashboardCard>
  );
}

export default ProfitWidget;