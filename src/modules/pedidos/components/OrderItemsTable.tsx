import React from 'react';
import { OrderItem } from '../types/order.types';
import { formatCurrency } from '../utils/orderCalculators';

interface Props {
  items: OrderItem[];
}

export function OrderItemsTable({ items }: Props) {
  return (
    <div className="border border-stone-200 rounded-xl overflow-hidden text-xs">
      <table className="w-full text-left border-collapse">
        <thead className="bg-stone-50 font-bold uppercase text-[10px] text-stone-500 border-b border-stone-200">
          <tr>
            <th className="p-2.5">Item / Produto</th>
            <th className="p-2.5 text-center">Qtd</th>
            <th className="p-2.5 text-right">Unitário</th>
            <th className="p-2.5 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-stone-50/50">
              <td className="p-2.5 font-bold text-stone-800">
                {item.productName}
                {item.notes && <span className="block font-normal text-[10px] text-stone-400">{item.notes}</span>}
              </td>
              <td className="p-2.5 text-center font-black text-stone-700">{item.quantity}</td>
              <td className="p-2.5 text-right font-medium text-stone-600">{formatCurrency(item.unitPrice)}</td>
              <td className="p-2.5 text-right font-extrabold text-stone-900">{formatCurrency(item.subtotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderItemsTable;