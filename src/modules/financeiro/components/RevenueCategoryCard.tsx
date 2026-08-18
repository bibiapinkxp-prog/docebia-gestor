import React from 'react';

export function RevenueCategoryCard() {
  const categories = [
    { name: 'Venda de Produtos (Loja/Balcão)', type: 'Direta' },
    { name: 'Encomendas & Eventos', type: 'Personalizada' },
    { name: 'Vendas iFood / Delivery', type: 'Plataforma' },
    { name: 'Kits & Combos Comemorativos', type: 'Campanha' },
  ];

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3 text-xs">
      <h2 className="text-sm font-extrabold text-stone-800 border-b border-stone-100 pb-2">
        Fontes de Receita
      </h2>
      <div className="space-y-2">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex justify-between items-center p-2.5 bg-stone-50 rounded-xl border border-stone-100">
            <span className="font-bold text-stone-700">{cat.name}</span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md border bg-emerald-50 text-emerald-700 border-emerald-200">
              {cat.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RevenueCategoryCard;