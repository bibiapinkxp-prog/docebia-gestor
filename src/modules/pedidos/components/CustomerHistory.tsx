import React from 'react';
import { Order } from '../types/order.types';
import { formatCurrency } from '../utils/orderCalculators';
import { ShoppingBag, Calendar, DollarSign } from 'lucide-react';

interface Props {
  orders: Order[];
  customerPhone?: string;
}

export function CustomerHistory({ orders, customerPhone }: Props) {
  const customerOrders = orders.filter(
    (o) => customerPhone && o.customer.phone === customerPhone
  );

  const totalSpent = customerOrders.reduce((acc, o) => acc + o.total, 0);

  return (
    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <h4 className="font-black text-stone-900 flex items-center gap-1.5 text-xs">
          <ShoppingBag size={15} className="text-rose-600" />
          Histórico do Cliente
        </h4>
        <span className="text-[10px] font-bold text-stone-500">
          {customerOrders.length} pedido(s)
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 bg-white p-2.5 rounded-xl border border-stone-200">
        <div>
          <span className="text-stone-400 font-bold block text-[10px]">Total Consumido</span>
          <span className="font-black text-emerald-600 text-sm">
            {formatCurrency(totalSpent)}
          </span>
        </div>
        <div>
          <span className="text-stone-400 font-bold block text-[10px]">Ticket Médio</span>
          <span className="font-black text-stone-800 text-sm">
            {formatCurrency(customerOrders.length ? totalSpent / customerOrders.length : 0)}
          </span>
        </div>
      </div>

      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        {customerOrders.length === 0 ? (
          <p className="text-stone-400 italic text-center py-2 text-[11px]">
            Nenhum pedido anterior registrado.
          </p>
        ) : (
          customerOrders.map((ord) => (
            <div
              key={ord.id}
              className="flex justify-between items-center p-2 bg-white rounded-lg border border-stone-100 text-[11px]"
            >
              <div className="flex items-center gap-2">
                <span className="font-black text-stone-800">#{ord.orderNumber}</span>
                <span className="text-stone-400 font-medium flex items-center gap-1">
                  <Calendar size={11} /> {ord.delivery.deliveryDate}
                </span>
              </div>
              <span className="font-extrabold text-stone-900">
                {formatCurrency(ord.total)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CustomerHistory;