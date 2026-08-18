import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  entryTitle?: string;
  amount?: number;
  onConfirm: (paymentData: { method: string; date: string }) => void;
}

export function PaymentModal({ isOpen, onClose, entryTitle, amount, onConfirm }: ModalProps) {
  const [method, setMethod] = useState('PIX');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-xs p-4 text-xs">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xl w-full max-w-md p-5 space-y-4">
        <div className="flex justify-between items-center border-b border-stone-100 pb-3">
          <h3 className="font-extrabold text-stone-800 text-sm">Confirmar Baixa / Pagamento</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 cursor-pointer">
            <X size={18} />
          </button>
        </div>

        {entryTitle && (
          <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
            <span className="text-stone-400 font-bold block">Lançamento</span>
            <span className="font-extrabold text-stone-800 text-sm">{entryTitle}</span>
            {amount && <span className="block mt-1 font-black text-rose-600 text-sm">R$ {amount.toFixed(2)}</span>}
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-stone-600 font-bold mb-1">Forma de Pagamento</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full p-2.5 border border-stone-200 rounded-xl font-bold text-stone-700"
            >
              <option value="PIX">Pix</option>
              <option value="DINHEIRO">Dinheiro</option>
              <option value="CARTAO_DEBITO">Cartão de Débito</option>
              <option value="CARTAO_CREDITO">Cartão de Crédito</option>
              <option value="IFOOD">iFood / App</option>
            </select>
          </div>

          <div>
            <label className="block text-stone-600 font-bold mb-1">Data Efetiva</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2.5 border border-stone-200 rounded-xl font-medium"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              onConfirm({ method, date });
              onClose();
            }}
            className="flex items-center gap-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs"
          >
            <CheckCircle size={16} /> Dar Baixa
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;