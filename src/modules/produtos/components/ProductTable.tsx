import React from 'react';
import { Product } from '../types/product.types';
import { formatCurrency } from '../utils/productFormatters';
import { ProductStatusBadge } from './ProductStatusBadge';
import { Edit2, Trash2, Layers } from 'lucide-react';

interface Props {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
}

export const ProductTable: React.FC<Props> = ({ products, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs text-xs">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-extrabold uppercase text-[10px]">
            <th className="p-3.5">Produto</th>
            <th className="p-3.5">Categoria</th>
            <th className="p-3.5">Preço Venda</th>
            <th className="p-3.5">Custo</th>
            <th className="p-3.5">Margem</th>
            <th className="p-3.5">Estoque</th>
            <th className="p-3.5">Status</th>
            <th className="p-3.5 text-right">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-slate-50/80 transition">
              <td className="p-3.5 font-bold text-slate-900 flex items-center gap-2">
                {p.type === 'combo' && <Layers size={14} className="text-pink-600 shrink-0" />}
                <span>{p.name}</span>
              </td>
              <td className="p-3.5 text-slate-500">{p.category}</td>
              <td className="p-3.5 font-black text-slate-900">{formatCurrency(p.price)}</td>
              <td className="p-3.5 text-slate-500">{formatCurrency(p.cost)}</td>
              <td className="p-3.5 text-emerald-600 font-extrabold">{p.marginPercent}%</td>
              <td className="p-3.5">
                {p.currentStock} {p.unit}
              </td>
              <td className="p-3.5">
                <ProductStatusBadge status={p.status} />
              </td>
              <td className="p-3.5 text-right">
                <div className="flex justify-end gap-1">
                  <button
                    onClick={() => onEdit(p)}
                    className="p-1.5 text-slate-500 hover:text-pink-600 hover:bg-pink-50 rounded-lg cursor-pointer"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    onClick={() => onDelete(p.id)}
                    className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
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
};