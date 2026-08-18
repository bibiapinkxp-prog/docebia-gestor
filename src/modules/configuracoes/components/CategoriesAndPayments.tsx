import React, { useState } from 'react';
import { Category, PaymentMethod } from '../types/settings.types';

interface CategoriesAndPaymentsProps {
  categories: Category[];
  paymentMethods: PaymentMethod[];
  onUpdateCategories: (categories: Category[]) => void;
  onUpdatePayments: (payments: PaymentMethod[]) => void;
}

export function CategoriesAndPayments({
  categories,
  paymentMethods,
  onUpdateCategories,
  onUpdatePayments,
}: CategoriesAndPaymentsProps) {
  const [newCatName, setNewCatName] = useState('');
  const [newPayName, setNewPayName] = useState('');

  const handleAddCategory = () => {
    if (!newCatName.trim()) return;
    const newCat: Category = {
      id: Date.now().toString(),
      name: newCatName.trim(),
      color: '#f43f5e',
    };
    onUpdateCategories([...categories, newCat]);
    setNewCatName('');
  };

  const handleRemoveCategory = (id: string) => {
    onUpdateCategories(categories.filter((c) => c.id !== id));
  };

  const handleAddPayment = () => {
    if (!newPayName.trim()) return;
    const newPay: PaymentMethod = {
      id: Date.now().toString(),
      name: newPayName.trim(),
      active: true,
      type: 'OTHER',
    };
    onUpdatePayments([...paymentMethods, newPay]);
    setNewPayName('');
  };

  const handleTogglePayment = (id: string) => {
    onUpdatePayments(
      paymentMethods.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  return (
    <div className="space-y-6">
      {/* Categorias de Produtos */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-stone-800">🏷️ Categorias de Produtos</h2>
          <p className="text-xs text-stone-500 mt-0.5">Organize seu cardápio e insumos em grupos.</p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Nova categoria (ex: Copos da Felicidade)"
            className="flex-1 px-3 py-2 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
          <button
            onClick={handleAddCategory}
            className="px-4 py-2 bg-rose-500 text-white rounded-xl text-xs font-semibold hover:bg-rose-600 transition-all"
          >
            Adicionar
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-stone-100 text-stone-700 rounded-xl text-xs font-medium border border-stone-200"
            >
              {cat.name}
              <button
                onClick={() => handleRemoveCategory(cat.id)}
                className="text-stone-400 hover:text-rose-500 text-xs ml-1"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Formas de Pagamento */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-stone-800">💳 Formas de Pagamento</h2>
          <p className="text-xs text-stone-500 mt-0.5">Opções aceitas no checkout de vendas.</p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newPayName}
            onChange={(e) => setNewPayName(e.target.value)}
            placeholder="Nova forma (ex: Vale Refeição)"
            className="flex-1 px-3 py-2 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
          <button
            onClick={handleAddPayment}
            className="px-4 py-2 bg-rose-500 text-white rounded-xl text-xs font-semibold hover:bg-rose-600 transition-all"
          >
            Adicionar
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
          {paymentMethods.map((pay) => (
            <div
              key={pay.id}
              onClick={() => handleTogglePayment(pay.id)}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                pay.active
                  ? 'bg-stone-50 border-stone-200 text-stone-800'
                  : 'bg-stone-50/40 border-stone-200/60 text-stone-400 line-through'
              }`}
            >
              <span className="text-xs font-semibold">{pay.name}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                pay.active ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-500'
              }`}>
                {pay.active ? 'Ativo' : 'Inativo'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoriesAndPayments;