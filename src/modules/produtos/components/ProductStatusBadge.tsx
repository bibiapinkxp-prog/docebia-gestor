import React from 'react';
import { ProductStatus } from '../types/product.types';

interface Props {
  status: ProductStatus;
}

export const ProductStatusBadge: React.FC<Props> = ({ status }) => {
  const isActive = status === 'ativo';
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
        isActive
          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
          : 'bg-slate-100 text-slate-600 border border-slate-200'
      }`}
    >
      {isActive ? 'Ativo' : 'Inativo'}
    </span>
  );
};