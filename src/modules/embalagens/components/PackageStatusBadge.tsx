import React from 'react';
import { PackagingStatus } from '../types/package.types';

export function PackageStatusBadge({ status }: { status: PackagingStatus }) {
  const styles = {
    NORMAL: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    LOW: 'bg-amber-50 text-amber-700 border-amber-200',
    OUT_OF_STOCK: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  const labels = {
    NORMAL: '🟢 Normal',
    LOW: '🟡 Estoque Baixo',
    OUT_OF_STOCK: '🔴 Sem Estoque',
  };

  return (
    <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default PackageStatusBadge;