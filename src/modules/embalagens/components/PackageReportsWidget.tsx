import React from 'react';
import { PieChart, TrendingUp, DollarSign } from 'lucide-react';
import { PackagingItem } from '../types/package.types';
import { formatCurrency } from '../utils/packageCalculators';
import { DashboardWidget } from '../../dashboard/components/DashboardWidget';

export function PackageReportsWidget({ items }: { items: PackagingItem[] }) {
  // Ordenar por maior valor imobilizado em estoque (Quantidade * Custo)
  const topValued = [...items]
    .sort((a, b) => b.currentStock * b.unitCost - a.currentStock * a.unitCost)
    .slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <DashboardWidget
        title="Embalagens mais Valorizadas"
        subtitle="Maior impacto no valor em estoque"
        icon={<DollarSign size={18} />}
      >
        <div className="space-y-2 text-xs">
          {topValued.map((pkg) => (
            <div key={pkg.id} className="flex justify-between items-center p-2.5 bg-stone-50 rounded-xl border border-stone-100">
              <div>
                <p className="font-bold text-stone-800">{pkg.name}</p>
                <p className="text-[10px] text-stone-400">{pkg.currentStock} {pkg.unit} × {formatCurrency(pkg.unitCost)}</p>
              </div>
              <span className="font-extrabold text-stone-800">
                {formatCurrency(pkg.currentStock * pkg.unitCost)}
              </span>
            </div>
          ))}
        </div>
      </DashboardWidget>

      <DashboardWidget
        title="Resumo de Consumo"
        subtitle="Integração de baixa com precificação"
        icon={<TrendingUp size={18} />}
      >
        <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100/60 text-xs text-stone-700 space-y-2">
          <p className="font-bold text-rose-700">💡 Precificação de Produtos</p>
          <p className="text-stone-600 leading-relaxed">
            As embalagens cadastradas ficam instantaneamente disponíveis na criação da **Ficha Técnica**, somando automaticamente o custo na precificação final do doce.
          </p>
        </div>
      </DashboardWidget>
    </div>
  );
}

export default PackageReportsWidget;