import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function OrdersTodayWidget({ count = 0, onClick }: { count?: number; onClick?: () => void }) {
  return (
    <DashboardCard
      title="Pedidos de Hoje"
      counter={count}
      subtitle="Agendados para hoje"
      icon={<ShoppingBag size={18} />}
      actionButton={onClick ? { label: 'Detalhes', onClick } : undefined}
    >
      <p className="text-2xl font-extrabold text-stone-800">{count}</p>
    </DashboardCard>
  );
}

export default OrdersTodayWidget;