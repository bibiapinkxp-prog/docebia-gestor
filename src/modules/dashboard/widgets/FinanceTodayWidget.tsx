import React from 'react';
import { DollarSign } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function FinanceTodayWidget({ total = 'R$ 0,00', count = 0 }) {
  return (
    <DashboardCard
      title="Faturamento de Hoje"
      counter={count}
      subtitle="Receitas do dia"
      icon={<DollarSign size={18} />}
    >
      <div className="mt-1">
        <span className="text-2xl font-extrabold text-stone-800">{total}</span>
      </div>
    </DashboardCard>
  );
}

export default FinanceTodayWidget;