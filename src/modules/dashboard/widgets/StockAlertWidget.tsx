import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function StockAlertWidget({ items = [] }: { items?: Array<{ id: string; name: string; quantity: number; min: number }> }) {
  return (
    <DashboardWidget
      title="Alerta de Estoque"
      subtitle="Insumos em nível crítico"
      icon={<AlertTriangle size={18} className="text-amber-500" />}
    >
      {items.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">Estoque regularizado.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-2.5 bg-amber-50/50 rounded-xl text-xs border border-amber-100">
              <span className="font-bold text-stone-800">{item.name}</span>
              <span className="text-xs font-semibold text-amber-700">
                {item.quantity} (mín: {item.min})
              </span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default StockAlertWidget;