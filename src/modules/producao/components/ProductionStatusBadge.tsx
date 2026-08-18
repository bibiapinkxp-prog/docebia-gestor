import React from 'react';
import { ProductionStatus } from '../types/production.types';

interface Props {
  status: ProductionStatus;
}

export const ProductionStatusBadge: React.FC<Props> = ({ status }) => {
  const config = {
    planejada: { label: 'Planejada', class: 'bg-blue-50 text-blue-700 border-blue-200' },
    em_andamento: { label: 'Em Andamento', class: 'bg-amber-50 text-amber-700 border-amber-200' },
    concluida: { label: 'Concluída', class: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    cancelada: { label: 'Cancelada', class: 'bg-rose-50 text-rose-700 border-rose-200' },
  }[status];

  return (
    <span className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold uppercase ${config.class}`}>
      {config.label}
    </span>
  );
};