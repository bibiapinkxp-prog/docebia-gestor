import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function SummaryTodayWidget({
  ordersCount = 0,
  salesTotal = 'R$ 0,00',
  pendingCount = 0,
}) {
  return (
    <DashboardWidget
      title="Resumo do Dia"
      subtitle="Panorama rápido"
      icon={<LayoutDashboard size={18} />}
    >
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2 bg-stone-50 rounded-xl">
          <p className="text-[10px] text-stone-400">Pedidos</p>
          <p className="text-sm font-bold text-stone-800">{ordersCount}</p>
        </div>
        <div className="p-2 bg-stone-50 rounded-xl">
          <p className="text-[10px] text-stone-400">Vendas</p>
          <p className="text-sm font-bold text-stone-800">{salesTotal}</p>
        </div>
        <div className="p-2 bg-stone-50 rounded-xl">
          <p className="text-[10px] text-stone-400">Pendentes</p>
          <p className="text-sm font-bold text-rose-600">{pendingCount}</p>
        </div>
      </div>
    </DashboardWidget>
  );
}

export default SummaryTodayWidget;