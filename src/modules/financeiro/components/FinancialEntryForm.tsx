import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { Account, FinancialCategory, TransactionType } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  accounts: Account[];
  categories: FinancialCategory[];
  onSave: (transactionData: any) => void;
  defaultType?: TransactionType;
}

export const FinancialEntryForm: React.FC<Props> = ({
  isOpen,
  onClose,
  accounts,
  categories,
  onSave,
  defaultType = 'income',
}) => {
  const [type, setType] = useState<TransactionType>(defaultType);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [grossAmount, setGrossAmount] = useState('');
  const [discount, setDiscount] = useState('0');
  const [feeAmount, setFeeAmount] = useState('0');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState('Pix');
  const [status, setStatus] = useState<'paid' | 'pending'>('paid');
  const [clientOrSupplier, setClientOrSupplier] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !grossAmount) return;

    onSave({
      date: new Date().toISOString().split('T')[0],
      type,
      description,
      category: category || (type === 'income' ? 'Venda de produtos' : 'Ingredientes'),
      grossAmount: Number(grossAmount),
      discount: Number(discount),
      feeAmount: Number(feeAmount),
      accountId,
      paymentMethod,
      status,
      origin: 'manual',
      clientOrSupplier,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xl w-full max-w-lg p-5 space-y-4 text-xs">
        <div className="flex justify-between items-center border-b border-stone-100 pb-3">
          <h3 className="font-extrabold text-stone-800 text-sm">Novo Lançamento Financeiro</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Alternador de Tipo */}
          <div className="flex bg-stone-100 p-1 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
                type === 'income' ? 'bg-emerald-500 text-white shadow-xs' : 'text-stone-600'
              }`}
            >
              + Receita
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
                type === 'expense' ? 'bg-rose-500 text-white shadow-xs' : 'text-stone-600'
              }`}
            >
              - Despesa
            </button>
          </div>

          <div>
            <label className="block text-stone-600 font-bold mb-1">Descrição</label>
            <input
              type="text"
              required
              placeholder="Ex: Compra de Chocolate Ninho"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2.5 border border-stone-200 rounded-xl focus:border-rose-500 font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-600 font-bold mb-1">Valor Bruto (R$)</label>
              <input
                type="number"
                step="0.01"
                required
                value={grossAmount}
                onChange={(e) => setGrossAmount(e.target.value)}
                className="w-full p-2.5 border border-stone-200 rounded-xl focus:border-rose-500 font-extrabold"
              />
            </div>
            <div>
              <label className="block text-stone-600 font-bold mb-1">Taxa / Comissão (R$)</label>
              <input
                type="number"
                step="0.01"
                value={feeAmount}
                onChange={(e) => setFeeAmount(e.target.value)}
                className="w-full p-2.5 border border-stone-200 rounded-xl focus:border-rose-500 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-600 font-bold mb-1">Categoria</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-bold text-stone-700"
              >
                {categories
                  .filter((c) => c.type === type)
                  .map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-bold mb-1">Conta / Carteira</label>
              <select
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-bold text-stone-700"
              >
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl shadow-xs"
            >
              <Save size={16} /> Salvar Lançamento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};