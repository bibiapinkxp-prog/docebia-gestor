import React from 'react';
import { MaterialRequirement } from '../types/forecast.types';
import { ShoppingCart, AlertOctagon } from 'lucide-react';

interface PurchaseForecastProps {
  purchases: MaterialRequirement[];
}

export const PurchaseForecast: React.FC<PurchaseForecastProps> = ({ purchases }) => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 text-xs space-y-3">
      <div className="flex justify-between items-center border-b border-stone-100 pb-2">
        <h3 className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
          <ShoppingCart size={18} className="text-blue-600" />
          Necessidade de Compras (O que comprar?)
        </h3>
        <span className="text-stone-400 font-bold">
          Total est.: R${' '}
          {purchases.reduce((a, b) => a + b.estimatedCost, 0).toFixed(2).replace('.', ',')}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-stone-100 text-stone-400 text-[10px] uppercase tracking-wider font-extrabold">
              <th className="py-2">Insumo / Ingrediente</th>
              <th className="py-2 text-center">Estoque Atual</th>
              <th className="py-2 text-center">Necessario</th>
              <th className="py-2 text-center">Sugerido Comprar</th>
              <th className="py-2 text-right">Custo Est.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 font-semibold">
            {purchases.map((item) => (
              <tr key={item.ingredientId} className="hover:bg-stone-50 transition">
                <td className="py-2.5">
                  <div className="font-bold text-stone-800 flex items-center gap-1.5">
                    {item.isCritical && <AlertOctagon size={13} className="text-rose-600 shrink-0" />}
                    {item.ingredientName}
                  </div>
                  <span className="text-[10px] text-stone-400 font-normal">{item.supplierName}</span>
                </td>
                <td className="py-2.5 text-center text-stone-500">
                  {item.currentStock} {item.unit}
                </td>
                <td className="py-2.5 text-center text-stone-700">
                  {item.requiredForProduction} {item.unit}
                </td>
                <td className="py-2.5 text-center">
                  <span
                    className={`font-black px-2 py-0.5 rounded-md ${
                      item.suggestedPurchase > 0
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {item.suggestedPurchase} {item.unit}
                  </span>
                </td>
                <td className="py-2.5 text-right font-black text-stone-900">
                  R$ {item.estimatedCost.toFixed(2).replace('.', ',')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};