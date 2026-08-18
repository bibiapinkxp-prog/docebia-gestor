import React from 'react';
import { CookingPot } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function ProductionWidget({ items = [] }: { items?: Array<{ id: string; name: string; status: string }> }) {
  return (
    <DashboardWidget
      title="Status da Produção"
      subtitle="Itens em andamento"
      icon={<CookingPot size={18} />}
    >
      {items.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">Nenhum item em produção.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-2.5 bg-stone-50 rounded-xl text-xs">
              <span className="font-bold text-stone-800">{item.name}</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-rose-100 text-rose-700 rounded-full">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default ProductionWidget;