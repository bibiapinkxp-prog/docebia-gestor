import React from 'react';
import { Edit2, Trash2, ArrowUpDown, History } from 'lucide-react';
import { PackagingItem } from '../types/package.types';
import { PackageStatusBadge } from './PackageStatusBadge';
import { formatCurrency } from '../utils/packageCalculators';

interface PackageTableProps {
  items: PackagingItem[];
  onEdit: (item: PackagingItem) => void;
  onDelete: (id: string) => void;
  onMoveStock: (item: PackagingItem) => void;
  onViewHistory: (item: PackagingItem) => void;
}

export function PackageTable({
  items,
  onEdit,
  onDelete,
  onMoveStock,
  onViewHistory,
}: PackageTableProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-rose-100/70 text-center text-stone-400 text-xs">
        📦 Nenhuma embalagem encontrada.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-rose-100/70 shadow-xs overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-stone-50/80 border-b border-stone-100 text-stone-500 font-bold">
            <th className="p-3.5 pl-5">Embalagem</th>
            <th className="p-3.5">Categoria</th>
            <th className="p-3.5 text-center">Estoque Atual</th>
            <th className="p-3.5 text-center">Mínimo</th>
            <th className="p-3.5 text-right">Custo Un.</th>
            <th className="p-3.5 text-center">Status</th>
            <th className="p-3.5 pr-5 text-right">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100 text-stone-700">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="p-3.5 pl-5 font-bold text-stone-800">
                {item.name}
                {item.notes && <span className="block text-[10px] font-normal text-stone-400">{item.notes}</span>}
              </td>
              <td className="p-3.5">
                <span className="bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md font-semibold text-[10px]">
                  {item.category}
                </span>
              </td>
              <td className="p-3.5 text-center font-bold">
                {item.currentStock} {item.unit}
              </td>
              <td className="p-3.5 text-center text-stone-400">
                {item.minStock} {item.unit}
              </td>
              <td className="p-3.5 text-right font-semibold">{formatCurrency(item.unitCost)}</td>
              <td className="p-3.5 text-center">
                <PackageStatusBadge status={item.status} />
              </td>
              <td className="p-3.5 pr-5 text-right">
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    onClick={() => onMoveStock(item)}
                    title="Movimentar Estoque"
                    className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <ArrowUpDown size={15} />
                  </button>
                  <button
                    onClick={() => onViewHistory(item)}
                    title="Histórico"
                    className="p-1.5 hover:bg-stone-100 text-stone-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <History size={15} />
                  </button>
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PackageTable;