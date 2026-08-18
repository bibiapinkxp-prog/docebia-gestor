import React, { useState } from 'react';

export const PricingForm: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [ingredientsCost, setIngredientsCost] = useState(5.0);
  const [packagingCost, setPackagingCost] = useState(0.8);
  const [laborCost, setLaborCost] = useState(1.0);
  const [operationalCost, setOperationalCost] = useState(0.7);
  const [desiredMargin, setDesiredMargin] = useState(40);

  const totalCost = ingredientsCost + packagingCost + laborCost + operationalCost;

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-xs">
      <div>
        <label className="block font-bold text-stone-700 mb-1">Nome do Produto</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Ex: Bolo de Pote Ninho c/ Nutella"
          className="w-full p-2.5 border border-stone-200 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-semibold text-stone-600 mb-1">Ingredientes (R$)</label>
          <input
            type="number"
            step="0.01"
            value={ingredientsCost}
            onChange={(e) => setIngredientsCost(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block font-semibold text-stone-600 mb-1">Embalagem (R$)</label>
          <input
            type="number"
            step="0.01"
            value={packagingCost}
            onChange={(e) => setPackagingCost(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block font-semibold text-stone-600 mb-1">Mão de Obra (R$)</label>
          <input
            type="number"
            step="0.01"
            value={laborCost}
            onChange={(e) => setLaborCost(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block font-semibold text-stone-600 mb-1">Custos Operacionais (R$)</label>
          <input
            type="number"
            step="0.01"
            value={operationalCost}
            onChange={(e) => setOperationalCost(Number(e.target.value))}
            className="w-full p-2 border border-stone-200 rounded-xl"
          />
        </div>
      </div>

      <div className="p-3 bg-stone-100 rounded-xl flex justify-between items-center font-bold">
        <span>Custo Total Estimado:</span>
        <span className="text-rose-600 font-mono text-sm">R$ {totalCost.toFixed(2).replace('.', ',')}</span>
      </div>

      <div>
        <label className="block font-bold text-stone-700 mb-1">Margem Desejada (%)</label>
        <input
          type="number"
          value={desiredMargin}
          onChange={(e) => setDesiredMargin(Number(e.target.value))}
          className="w-full p-2 border border-stone-200 rounded-xl"
        />
      </div>
    </form>
  );
};