import React from 'react';
import { Order, OrderStatus } from '../types/order.types';
import { OrderStatusBadge } from './OrderStatusBadge';
import { formatCurrency } from '../utils/orderCalculators';
import { Eye, ArrowRight } from 'lucide-react';

interface Props {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onChangeStatus: (orderId: string, newStatus: OrderStatus) => void;
}

export function OrderTable({ orders, onSelectOrder, onChangeStatus }: Props) {
  const statusFlow: OrderStatus[] = ['NOVO', 'CONFIRMADO', 'EM_PRODUCAO', 'PRONTO', 'ENTREGUE'];

  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden text-xs shadow-xs">
      <table className="w-full text-left border-collapse">
        <thead className="bg-stone-50 font-bold uppercase text-[10px] text-stone-500 border-b border-stone-200">
          <tr>
            <th className="p-3">Pedido / Canal</th>
            <th className="p-3">Cliente</th>
            <th className="p-3">Data / Hora</th>
            <th className="p-3">Status</th>
            <th className="p-3 text-right">Total</th>
            <th className="p-3 text-center">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {orders.map((order) => {
            const currentIdx = statusFlow.indexOf(order.status);
            const nextStatus =
              currentIdx !== -1 && currentIdx < statusFlow.length - 1
                ? statusFlow[currentIdx + 1]
                : null;

            return (
              <tr key={order.id} className="hover:bg-stone-50/70 transition-colors">
                <td className="p-3">
                  <span className="font-black text-stone-900 block">#{order.orderNumber}</span>
                  <span className="text-[10px] font-bold text-stone-400">{order.channel}</span>
                </td>
                <td className="p-3 font-bold text-stone-800">
                  {order.customer.name}
                  <span className="block text-[10px] font-normal text-stone-400">
                    {order.customer.phone}
                  </span>
                </td>
                <td className="p-3 font-medium text-stone-600">
                  {order.delivery.deliveryDate}
                  <span className="block text-[10px] text-stone-400">
                    às {order.delivery.deliveryTime}
                  </span>
                </td>
                <td className="p-3">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="p-3 text-right font-black text-stone-900">
                  {formatCurrency(order.total)}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      onClick={() => onSelectOrder(order)}
                      className="p-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700 transition"
                      title="Ver Detalhes"
                    >
                      <Eye size={14} />
                    </button>
                    {nextStatus && (
                      <button
                        onClick={() => onChangeStatus(order.id, nextStatus)}
                        className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold border border-emerald-200 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                        title={`Avançar para ${nextStatus}`}
                      >
                        Avançar <ArrowRight size={12} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default OrderTable;