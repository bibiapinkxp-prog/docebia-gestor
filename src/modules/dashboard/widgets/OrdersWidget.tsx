import React from 'react';
import { Package } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function OrdersWidget({ orders = [] }: { orders?: Array<{ id: string; customer: string; total: string; status: string }> }) {
  return (
    <DashboardWidget
      title="Pedidos Recentes"
      subtitle="Últimas encomendas"
      icon={<Package size={18} />}
    >
      {orders.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">Nenhum pedido recente.</p>
      ) : (
        <div className="space-y-2">
          {orders.map((order) => (
            <div key={order.id} className="flex justify-between items-center p-2.5 bg-stone-50 rounded-xl text-xs">
              <div>
                <p className="font-bold text-stone-800">{order.customer}</p>
                <p className="text-[10px] text-stone-400">{order.status}</p>
              </div>
              <span className="font-bold text-stone-700">{order.total}</span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default OrdersWidget;