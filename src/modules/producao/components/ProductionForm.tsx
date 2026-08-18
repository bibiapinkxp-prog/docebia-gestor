import React, { useState } from 'react';

interface Props {
  onSubmit: (productId: string, productName: string, qty: number) => void;
}

export const ProductionForm: React.FC<Props> = ({ onSubmit }) => {
  const [productId, setProductId] = useState('p1');
  const [productName, setProductName] = useState('Bolo de Pote Ninho c/ Nutella');
  const [targetQty, setTargetQty] = useState(20);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetQty <= 0) return;
    onSubmit(productId, productName, targetQty);
  };

  const handleProductSelect = (id: string) => {
    setProductId(id);
    if (id === 'p1') setProductName('Bolo de Pote Ninho c/ Nutella');
    if (id === 'p2') setProductName('Banoffee na Taça');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-4 text-xs shadow-xs">
      <h3 className="font-extrabold text-slate-800 text-sm">Nova Ordem de Produção</h3>

      <div>
        <label className="block font-bold text-slate-700 mb-1">Produto a Produzir</label>
        <select
          value={productId}
          onChange={(e) => handleProductSelect(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="p1">Bolo de Pote Ninho c/ Nutella</option>
          <option value="p2">Banoffee na Taça</option>
        </select>
      </div>

      <div>
        <label className="block font-bold text-slate-700 mb-1">Quantidade de Unidades (Meta)</label>
        <input
          type="number"
          min="1"
          value={targetQty}
          onChange={(e) => setTargetQty(Number(e.target.value))}
          className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white font-black rounded-xl shadow-xs transition cursor-pointer"
      >
        Gerar Ordem de Produção
      </button>
    </form>
  );
};