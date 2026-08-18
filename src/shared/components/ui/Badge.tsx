import React from 'react';

export type OrderStatus = 'pending' | 'in_production' | 'ready' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'partially_paid' | 'paid';
export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface StatusBadgeProps {
  status: OrderStatus | PaymentStatus;
  type?: 'order' | 'payment';
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const ORDER_STATUS_CONFIG: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: 'Pendente', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  in_production: { label: 'Em Produção', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  ready: { label: 'Pronto', className: 'bg-purple-100 text-purple-800 border-purple-200' },
  delivered: { label: 'Entregue', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  cancelled: { label: 'Cancelado', className: 'bg-gray-100 text-gray-800 border-gray-200' },
};

const PAYMENT_STATUS_CONFIG: Record<PaymentStatus, { label: string; className: string }> = {
  pending: { label: 'Aguardando', className: 'bg-rose-100 text-rose-800 border-rose-200' },
  partially_paid: { label: 'Sinal Pago', className: 'bg-sky-100 text-sky-800 border-sky-200' },
  paid: { label: 'Pago', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral' }) => {
  const variants = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    error: 'bg-rose-50 text-rose-700 border-rose-200',
    info: 'bg-sky-50 text-sky-700 border-sky-200',
    neutral: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
};