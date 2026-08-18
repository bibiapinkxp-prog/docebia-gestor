import React from 'react';
import { OrderStatus } from '../types/order.types';

interface Props {
  status: OrderStatus;
}

export function OrderStatusBadge({ status }: Props) {
  const statusConfig: Record<OrderStatus, { label: string; bg: string; text: string; border: string }> = {
    NOVO: { label: 'Novo', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    CONFIRMADO: { label: 'Confirmado', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    EM_PRODUCAO: { label: 'Em Produção', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    PRONTO: { label: 'Pronto', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    ENTREGUE: { label: 'Entregue', bg: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-300' },
    CANCELADO: { label: 'Cancelado', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  };

  const config = statusConfig[status] || statusConfig.NOVO;

  return (
    <span
      className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold border ${config.bg} ${config.text} ${config.border} flex items-center gap-1 w-fit`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.text.replace('text-', 'bg-')}`}></span>
      {config.label}
    </span>
  );
}

export default OrderStatusBadge;