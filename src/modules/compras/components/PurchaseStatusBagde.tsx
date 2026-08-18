import React from 'react';
import { PurchaseStatus } from '../types/purchase.types';

interface Props {
  status: PurchaseStatus;
}

export function PurchaseStatusBadge({ status }: Props) {
  const styles: Record<PurchaseStatus, string> = {
    recebido: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    pendente: 'bg-amber-100 text-amber-800 border-amber-200',
    cancelado: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  const labels: Record<PurchaseStatus, string> = {
    recebido: 'Recebido',
    pendente: 'Pendente',
    cancelado: 'Cancelado',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
        styles[status] || styles.pendente
      }`}
    >
      {labels[status] || status}
    </span>
  );
}

export default PurchaseStatusBadge;