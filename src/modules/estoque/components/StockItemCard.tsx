import React from 'react';
import { Package, ArrowUpDown, Edit2, Trash2 } from 'lucide-react';
import { StockItem } from '../types/stock.types';
import { formatCurrency, getStockStatus } from '../utils/stockCalculators';

interface StockItemCardProps {
  item: StockItem;
  onEdit: (item: StockItem) => void;
  onDelete: (id: string) => void;
  onMoveStock: (item: StockItem) => void;
}

export function StockItemCard({ item, onEdit, onDelete, onMoveStock }: StockItemCardProps) {
  const status = getStockStatus(item);

  return (
    <div className="bg-white rounded-2xl border border-rose-100/70 p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-3 text-stone-800">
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

        <span
          className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
            status === 'out'
              ? 'bg-rose-100 text-rose-700'
              : status === 'low'
              ? 'bg-amber-100 text-amber-700'
              : status === 'over'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {status === 'out'
            ? 'Sem Estoque'
            : status === 'low'
            ? 'Estoque Baixo'
            : status === 'over'
            ? 'Excesso'
            : 'Normal'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-stone-50 p-2.5 rounded-xl text-center border border-stone-100/80 text-xs">
        <div>
          <span className="block text-[10px] text-stone-400 font-medium">Estoque</span>
          <span className="font-extrabold text-stone-800">
            {item.currentStock} {item.unit}
          </span>
        </div>
        <div>
          <span className="block text-[10px] text-stone-400 font-medium">Mínimo</span>
          <span className="font-semibold text-stone-500">
            {item.minStock} {item.unit}
          </span>
        </div>
        <div>
          <span className="block text-[10px] text-stone-400 font-medium">Custo Un.</span>
          <span className="font-extrabold text-emerald-600">
            {formatCurrency(item.unitCost)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
        <button
          onClick={() => onMoveStock(item)}
          className="flex items-center gap-1 font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
        >
          <ArrowUpDown size={14} /> Movimentar
        </button>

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

export default StockItemCard;