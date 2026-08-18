import React from 'react';
import { ChefHat } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function ProductionTodayWidget({ count = 0 }) {
  return (
    <DashboardCard
      title="Produção de Hoje"
      counter={count}
      subtitle="Lotes na fila de preparo"
      icon={<ChefHat size={18} />}
    >
      <div className="mt-1">
        <span className="text-2xl font-extrabold text-stone-800">{count} itens</span>
      </div>
    </DashboardCard>
  );
}

export default ProductionTodayWidget;