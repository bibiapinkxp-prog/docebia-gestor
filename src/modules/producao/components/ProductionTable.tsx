import React from 'react';
import { ProductionOrder } from '../types/production.types';
import { ProductionStatusBadge } from './ProductionStatusBadge';

interface Props {
  orders: ProductionOrder[];
  selectedOrderId?: string;
  onSelectOrder: (order: ProductionOrder) => void;
}

export const ProductionTable: React.FC<Props> = ({ orders, selectedOrderId, onSelectOrder }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs text-xs">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-extrabold uppercase text-[10px]">
            <th className="p-3">Código</th>
            <th className="p-3">Produto</th>
            <th className="p-3 text-center">Meta</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {orders.map((order) => {
            const isSelected = order.id === selectedOrderId;
            return (
              <tr
                key={order.id}
                onClick={() => onSelectOrder(order)}
                className={`cursor-pointer transition hover:bg-slate-50/80 ${
                  isSelected ? 'bg-pink-50/40 font-semibold' : ''
                }`}
              >
                <td className="p-3 font-bold text-pink-600">{order.code}</td>
                <td className="p-3 font-bold text-slate-800">{order.productName}</td>
                <td className="p-3 text-center font-black">{order.targetQuantity} un</td>
                <td className="p-3">
                  <ProductionStatusBadge status={order.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};