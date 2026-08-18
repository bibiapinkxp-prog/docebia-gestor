import React from 'react';
import { Award } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function TopProductWidget({ products = [] }: { products?: Array<{ id: string; name: string; salesCount: number }> }) {
  return (
    <DashboardWidget
      title="Mais Vendidos"
      subtitle="Campeões de vendas"
      icon={<Award size={18} />}
    >
      {products.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">Sem dados de vendas.</p>
      ) : (
        <div className="space-y-2">
          {products.map((prod, index) => (
            <div key={prod.id} className="flex justify-between items-center p-2.5 bg-stone-50 rounded-xl text-xs">
              <span className="font-bold text-stone-800">
                {index + 1}. {prod.name}
              </span>
              <span className="text-xs font-semibold text-stone-500">{prod.salesCount} un</span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default TopProductWidget;