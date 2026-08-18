import React from 'react';

export function ExpenseCategoryCard() {
  const categories = [
    { name: 'Insumos / Ingredientes', type: 'Variável', badgeClass: 'bg-amber-50 text-amber-700 border-amber-200' },
    { name: 'Embalagens & Mantimentos', type: 'Variável', badgeClass: 'bg-amber-50 text-amber-700 border-amber-200' },
    { name: 'Aluguel / Espaço Físico', type: 'Fixo', badgeClass: 'bg-stone-100 text-stone-700 border-stone-200' },
    { name: 'Energia / Água / Gás', type: 'Fixo', badgeClass: 'bg-stone-100 text-stone-700 border-stone-200' },
    { name: 'Marketing & Divulgação', type: 'Fixo', badgeClass: 'bg-stone-100 text-stone-700 border-stone-200' },
  ];

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3 text-xs">
      <h2 className="text-sm font-extrabold text-stone-800 border-b border-stone-100 pb-2">
        Categorias de Despesas
      </h2>
      <div className="space-y-2">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex justify-between items-center p-2.5 bg-stone-50 rounded-xl border border-stone-100">
            <span className="font-bold text-stone-700">{cat.name}</span>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${cat.badgeClass}`}>
              {cat.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpenseCategoryCard;