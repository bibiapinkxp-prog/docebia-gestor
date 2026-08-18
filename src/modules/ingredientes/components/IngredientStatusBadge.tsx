import React from 'react';

interface Props {
  stock: number;
  minStock: number;
  active?: boolean;
}

export function IngredientStatusBadge({ stock, minStock, active = true }: Props) {
  if (!active) {
    return (
      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-stone-100 text-stone-500 border border-stone-200">
        Inativo
      </span>
    );
  }

  if (stock === 0) {
    return (
      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1 w-fit">
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span> Sem Estoque
      </span>
    );
  }

  if (stock <= minStock) {
    return (
      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1 w-fit">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Estoque Baixo
      </span>
    );
  }

  return (
    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 w-fit">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Normal
    </span>
  );
}

export default IngredientStatusBadge;