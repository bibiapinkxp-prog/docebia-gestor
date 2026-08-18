import React from 'react';

interface Props {
  orders?: any[];
}

export function CustomerOrders({ orders = [] }: Props) {
  if (orders.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-stone-200 text-center text-stone-400">
        Nenhum pedido encontrado para este cliente.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm space-y-4">
      <h3 className="text-base font-bold text-stone-800">Histórico de Pedidos</h3>
      <div className="divide-y divide-stone-100">
        {orders.map((order) => (
          <div key={order.id} className="py-3 flex justify-between items-center">
            <div>
              <p className="text-sm font-semibold text-stone-800">Pedido #{order.id.slice(0, 6)}</p>
              <p className="text-xs text-stone-500">
                {new Date(order.createdAt).toLocaleDateString('pt-BR')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-emerald-600">
                R$ {(order.total || 0).toFixed(2)}
              </p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}