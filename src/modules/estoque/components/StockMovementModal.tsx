import React, { useState } from 'react';
import { X } from 'lucide-react';
import { StockItem, MovementType, MovementReason, StockMovement } from '../types/stock.types';

interface StockMovementModalProps {
  isOpen: boolean;
  item: StockItem | null;
  onClose: () => void;
  onConfirm: (movement: Omit<StockMovement, 'id' | 'totalValue'>) => void;
}

export function StockMovementModal({ isOpen, item, onClose, onConfirm }: StockMovementModalProps) {
  const [type, setType] = useState<MovementType>('Entrada');
  const [quantity, setQuantity] = useState<number>(1);
  const [reason, setReason] = useState<MovementReason>('Compra');
  const [unitCost, setUnitCost] = useState<number>(item?.unitCost || 0);
  const [notes, setNotes] = useState('');

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const formattedDate = `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;

    onConfirm({
      itemId: item.id,
      itemName: item.name,
      category: item.category,
      date: formattedDate,
      type,
      quantity: Number(quantity),
      unit: item.unit,
      reason,
      unitCost: Number(unitCost),
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-rose-100 max-w-sm w-full p-6 shadow-xl space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-stone-800">Movimentar Estoque</h3>
            <p className="text-stone-400">{item.name}</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Tipo de Movimentação</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Entrada', 'Saída', 'Ajuste'] as MovementType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setType(t);
                    if (t === 'Entrada') setReason('Compra');
                    if (t === 'Saída') setReason(item.category === 'Produto Acabado' ? 'Venda' : 'Produção');
                    if (t === 'Ajuste') setReason('Inventário/Ajuste');
                  }}
                  className={`py-2 rounded-xl font-bold border ${
                    type === t
                      ? 'bg-rose-500 text-white border-rose-500'
                      : 'bg-white text-stone-600 border-stone-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Quantidade ({item.unit})</label>
              <input
                type="number"
                step="any"
                min="0.01"
                required
                value={quantity}
                onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
                className="w-full p-2.5 rounded-xl border border-stone-200 font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Motivo</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value as MovementReason)}
                className="w-full p-2.5 rounded-xl border border-stone-200 bg-white"
              >
                <option value="Compra">Compra</option>
                <option value="Produção">Produção</option>
                <option value="Venda">Venda</option>
                <option value="Perda/Avaria">Perda / Avaria</option>
                <option value="Inventário/Ajuste">Inventário / Ajuste</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Custo Unitário no Lançamento (R$)</label>
            <input
              type="number"
              step="0.01"
              value={unitCost}
              onChange={(e) => setUnitCost(parseFloat(e.target.value) || 0)}
              className="w-full p-2.5 rounded-xl border border-stone-200"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold cursor-pointer"
            >
              Confirmar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}