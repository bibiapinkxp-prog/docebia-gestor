import React from 'react';
import { Edit2, Trash2, ArrowUpDown, History, Package } from 'lucide-react';
import { PackagingItem } from '../types/package.types';
import { PackageStatusBadge } from './PackageStatusBadge';
import { formatCurrency } from '../utils/packageCalculators';

interface PackageCardProps {
  item: PackagingItem;
  onEdit: (item: PackagingItem) => void;
  onDelete: (id: string) => void;
  onMoveStock: (item: PackagingItem) => void;
  onViewHistory: (item: PackagingItem) => void;
}

export function PackageCard({
  item,
  onEdit,
  onDelete,
  onMoveStock,
  onViewHistory,
}: PackageCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-rose-100/70 p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-3 text-stone-800">
      {/* Cabeçalho do Card */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-50 text-rose-500 shrink-0">
            <Package size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-stone-800 leading-tight">{item.name}</h4>
            <span className="inline-block mt-0.5 bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md font-semibold text-[10px]">
              {item.category}
            </span>
          </div>
        </div>
        <PackageStatusBadge status={item.status} />
      </div>

      {/* Observações */}
      {item.notes && (
        <p className="text-[11px] text-stone-400 line-clamp-2 italic">
          {item.notes}
        </p>
      )}

      {/* Detalhes de Estoque e Custo */}
      <div className="grid grid-cols-3 gap-2 bg-stone-50 p-2.5 rounded-xl text-center border border-stone-100/80">
        <div>
          <span className="block text-[10px] text-stone-400 font-medium">Estoque</span>
          <span className="font-extrabold text-xs text-stone-800">
            {item.currentStock} {item.unit}
          </span>
        </div>
        <div>
          <span className="block text-[10px] text-stone-400 font-medium">Mínimo</span>
          <span className="font-semibold text-xs text-stone-500">
            {item.minStock} {item.unit}
          </span>
        </div>
        <div>
          <span className="block text-[10px] text-stone-400 font-medium">Custo Un.</span>
          <span className="font-extrabold text-xs text-emerald-600">
            {formatCurrency(item.unitCost)}
          </span>
        </div>
      </div>

      {/* Ações */}
      <div className="flex items-center justify-between pt-1 border-t border-stone-100">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onMoveStock(item)}
            title="Movimentar Estoque"
            className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowUpDown size={15} />
          </button>
          <button
            onClick={() => onViewHistory(item)}
            title="Ver Histórico"
            className="p-1.5 hover:bg-stone-100 text-stone-600 rounded-lg transition-colors cursor-pointer"
          >
            <History size={15} />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(item)}
            title="Editar"
            className="p-1.5 hover:bg-stone-100 text-stone-600 rounded-lg transition-colors cursor-pointer"
          >
            <Edit2 size={15} />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            title="Excluir"
            className="p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg transition-colors cursor-pointer"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default PackageCard;