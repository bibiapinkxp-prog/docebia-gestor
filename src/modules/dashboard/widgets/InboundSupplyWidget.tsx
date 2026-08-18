import React from 'react';
import { Truck } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function InboundSupplyWidget({ items = [] }: { items?: Array<{ id: string; name: string; date: string }> }) {
  return (
    <DashboardWidget
      title="Recebimento de Insumos"
      subtitle="Entradas de estoque previstas"
      icon={<Truck size={18} />}
    >
      {items.length === 0 ? (
        <p className="text-xs text-stone-400 py-4 text-center">Nenhum insumo previsto.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-xs p-2 bg-stone-50 rounded-xl">
              <span className="font-semibold text-stone-700">{item.name}</span>
              <span className="text-stone-400 text-[10px]">{item.date}</span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default InboundSupplyWidget;