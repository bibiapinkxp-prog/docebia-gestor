import React from 'react';
import { Clock } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function OrdersPendingWidget({ count = 0, onClick }: { count?: number; onClick?: () => void }) {
  return (
    <DashboardCard
      title="Pedidos Pendentes"
      counter={count}
      subtitle="Aguardando confirmação"
      icon={<Clock size={18} />}
      actionButton={onClick ? { label: 'Ver todos', onClick } : undefined}
    >
      <p className="text-xs text-stone-500">
        {count > 0 ? `Você tem ${count} pedido(s) pendente(s).` : 'Nenhum pedido pendente.'}
      </p>
    </DashboardCard>
  );
}

export default OrdersPendingWidget;