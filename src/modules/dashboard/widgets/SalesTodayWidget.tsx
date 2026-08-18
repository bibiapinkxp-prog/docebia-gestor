import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function SalesTodayWidget({ amount = 'R$ 0,00' }) {
  return (
    <DashboardCard
      title="Vendas Hoje"
      subtitle="Valor acumulado"
      icon={<ArrowUpRight size={18} className="text-emerald-600" />}
    >
      <div className="mt-1">
        <span className="text-2xl font-extrabold text-stone-800">{amount}</span>
      </div>
    </DashboardCard>
  );
}

export default SalesTodayWidget;