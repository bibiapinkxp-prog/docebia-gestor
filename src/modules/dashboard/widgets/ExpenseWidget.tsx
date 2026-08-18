import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function ExpenseWidget({ amount = 'R$ 0,00', period = 'Este mês' }) {
  return (
    <DashboardCard
      title="Despesas Totais"
      subtitle={period}
      icon={<ArrowDownRight size={18} className="text-rose-600" />}
    >
      <div className="mt-1">
        <span className="text-xl font-bold text-stone-800">{amount}</span>
      </div>
    </DashboardCard>
  );
}

export default ExpenseWidget;