import React from 'react';
import { ArrowUpDown, Edit2, Trash2 } from 'lucide-react';
import { StockItem } from '../types/stock.types';
import { formatCurrency, getStockStatus } from '../utils/stockCalculators';

interface StockTableProps {
  items: StockItem[];
  onEdit: (item: StockItem) => void;
  onDelete: (id: string) => void;
  onMoveStock: (item: StockItem) => void;
}

export function StockTable({ items, onEdit, onDelete, onMoveStock }: StockTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-rose-100 overflow-x-auto shadow-xs">
      <table className="w-full text-left text-xs">
        <thead className="bg-stone-50 text-stone-500 border-b border-stone-100">
          <tr>
            <th className="p-3 font-bold">Item</th>
            <th className="p-3 font-bold">Categoria</th>
            <th className="p-3 font-bold text-center">Saldo</th>
            <th className="p-3 font-bold text-center">Mín / Máx</th>
            <th className="p-3 font-bold text-right">Custo Un.</th>
            <th className="p-3 font-bold text-right">Valor Total</th>
            <th className="p-3 font-bold text-center">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {items.length === 0 ? (
            <tr>
              <td colSpan={7} className="p-6 text-center text-stone-400 italic">
                Nenhum item cadastrado ou encontrado nos filtros.
              </td>
            </tr>
          ) : (
            items.map((item) => {
              const status = getStockStatus(item);
              return (
                <tr key={item.id} className="hover:bg-rose-50/30 transition-colors">
                  <td className="p-3 font-bold text-stone-800">{item.name}</td>
                  <td className="p-3">
                    <span className="bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md font-semibold text-[10px]">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <span
                      className={`font-extrabold px-2 py-0.5 rounded-md ${
                        status === 'out'
                          ? 'bg-rose-100 text-rose-700'
                          : status === 'low'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {item.currentStock} {item.unit}
                    </span>
                  </td>
                  <td className="p-3 text-center text-stone-500">
                    {item.minStock} {item.unit} / {item.maxStock ? `${item.maxStock} ${item.unit}` : '—'}
                  </td>
                  <td className="p-3 text-right font-medium">{formatCurrency(item.unitCost)}</td>
                  <td className="p-3 text-right font-bold text-emerald-600">
                    {formatCurrency(item.currentStock * item.unitCost)}
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onMoveStock(item)}
                        title="Movimentar Estoque"
                        className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg cursor-pointer"
                      >
                        <ArrowUpDown size={15} />
                      </button>
                      <button
                        onClick={() => onEdit(item)}
                        title="Editar"
                        className="p-1.5 hover:bg-stone-100 text-stone-600 rounded-lg cursor-pointer"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        title="Excluir"
                        className="p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StockTable;