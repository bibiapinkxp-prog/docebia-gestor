import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PackagingItem, MovementType } from '../types/package.types';

interface PackageMovementModalProps {
  isOpen: boolean;
  item: PackagingItem | null;
  onClose: () => void;
  onConfirm: (
    packageId: string,
    type: MovementType,
    quantity: number,
    reason?: string,
    newUnitCost?: number
  ) => void;
}

export function PackageMovementModal({ isOpen, item, onClose, onConfirm }: PackageMovementModalProps) {
  const [movementCategory, setMovementCategory] = useState<'IN' | 'OUT' | 'ADJUST'>('IN');
  const [quantity, setQuantity] = useState(10);
  const [reason, setReason] = useState('Compra de Reposição');
  const [newCost, setNewCost] = useState<number | ''>('');

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let finalType: MovementType = 'IN_MANUAL';
    let finalQty = Number(quantity);

    if (movementCategory === 'IN') {
      finalType = 'IN_PURCHASE';
    } else if (movementCategory === 'OUT') {
      finalType = 'OUT_LOSS';
      finalQty = -Math.abs(finalQty); // Negativo para saída
    } else {
      finalType = 'ADJUSTMENT';
    }

    onConfirm(
      item.id,
      finalType,
      finalQty,
      reason,
      newCost !== '' ? Number(newCost) : undefined
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-rose-100 max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-stone-800">Movimentar Estoque</h3>
            <p className="text-xs text-stone-400">{item.name} (Atual: {item.currentStock} {item.unit})</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-3 gap-2 p-1 bg-stone-100 rounded-xl text-center font-bold">
            <button
              type="button"
              onClick={() => { setMovementCategory('IN'); setReason('Compra de Reposição'); }}
              className={`py-1.5 rounded-lg transition-colors ${movementCategory === 'IN' ? 'bg-white text-emerald-700 shadow-xs' : 'text-stone-500'}`}
            >
              + Entrada
            </button>
            <button
              type="button"
              onClick={() => { setMovementCategory('OUT'); setReason('Perda / Danificado'); }}
              className={`py-1.5 rounded-lg transition-colors ${movementCategory === 'OUT' ? 'bg-white text-rose-600 shadow-xs' : 'text-stone-500'}`}
            >
              - Saída
            </button>
            <button
              type="button"
              onClick={() => { setMovementCategory('ADJUST'); setReason('Balanço / Inventário'); }}
              className={`py-1.5 rounded-lg transition-colors ${movementCategory === 'ADJUST' ? 'bg-white text-stone-800 shadow-xs' : 'text-stone-500'}`}
            >
              ↺ Ajuste
            </button>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">
              {movementCategory === 'ADJUST' ? 'Nova Contagem Física Real' : 'Quantidade'}
            </label>
            <input
              type="number"
              min="1"
              required
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400 font-bold text-sm"
            />
          </div>

          {movementCategory === 'IN' && (
            <div>
              <label className="block font-bold text-stone-700 mb-1">Atualizar Custo Unitário (Opcional - R$)</label>
              <input
                type="number"
                step="0.01"
                placeholder={`Atual: R$ ${item.unitCost.toFixed(2)}`}
                value={newCost}
                onChange={(e) => setNewCost(e.target.value !== '' ? parseFloat(e.target.value) : '')}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
              />
            </div>
          )}

          <div>
            <label className="block font-bold text-stone-700 mb-1">Motivo / Observação</label>
            <input
              type="text"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-900 text-white font-bold transition-colors cursor-pointer"
            >
              Confirmar Movimentação
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PackageMovementModal;