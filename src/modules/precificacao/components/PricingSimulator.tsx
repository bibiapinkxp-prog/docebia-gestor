import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const PricingSimulator: React.FC = () => {
  const [cost, setCost] = useState(7.5);
  const [margin, setMargin] = useState(40);
  const [tax, setTax] = useState(3);

  const price = (cost) / (1 - (margin + tax) / 100);

  return (
    <div className="p-4 bg-white rounded-2xl border border-stone-200 space-y-3 text-xs">
      <h4 className="font-extrabold text-stone-800 flex items-center gap-2">
        <Calculator size={16} className="text-rose-600" /> Simulador Rápido de Preço
      </h4>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="text-[10px] text-stone-500 font-bold block">Custo Total (R$)</label>
          <input
            type="number"
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
        <div>
          <label className="text-[10px] text-stone-500 font-bold block">Margem (%)</label>
          <input
            type="number"
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
        <div>
          <label className="text-[10px] text-stone-500 font-bold block">Imposto (%)</label>
          <input
            type="number"
            value={tax}
            onChange={(e) => setTax(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
      </div>

      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex justify-between items-center">
        <span className="font-bold text-emerald-800">Preço Sugerido:</span>
        <span className="text-lg font-black text-emerald-700">
          R$ {isNaN(price) || price < 0 ? '0,00' : price.toFixed(2).replace('.', ',')}
        </span>
      </div>
    </div>
  );
};