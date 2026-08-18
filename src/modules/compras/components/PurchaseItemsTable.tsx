import React from 'react';
import { PurchaseItem } from '../types/purchase.types';

interface Props {
  items: PurchaseItem[];
}

export function PurchaseItemsTable({ items }: Props) {
  return (
    <div className="overflow-x-auto border border-slate-200 rounded-xl">
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
          <tr>
            <th className="p-3">Ingrediente / Item</th>
            <th className="p-3 text-center">Quantidade</th>
            <th className="p-3 text-right">Valor Un.</th>
            <th className="p-3 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.map((item, idx) => (
            <tr key={item.id || idx}>
              <td className="p-3 font-semibold text-slate-800">{item.ingredientName}</td>
              <td className="p-3 text-center font-medium text-slate-600">
                {item.quantity} {item.unit}
              </td>
              <td className="p-3 text-right text-slate-600">
                R$ {(item.unitPrice || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </td>
              <td className="p-3 text-right font-bold text-pink-600">
                R$ {(item.totalPrice || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PurchaseItemsTable;