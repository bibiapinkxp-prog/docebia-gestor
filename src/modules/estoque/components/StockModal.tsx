import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { StockItem, StockCategory } from '../types/stock.types';

interface StockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<StockItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => void;
  initialData?: StockItem | null;
}

export function StockModal({ isOpen, onClose, onSave, initialData }: StockModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Ingrediente' as StockCategory,
    unit: 'kg',
    currentStock: 0,
    minStock: 1,
    maxStock: 10,
    unitCost: 0,
    notes: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        category: initialData.category,
        unit: initialData.unit,
        currentStock: initialData.currentStock,
        minStock: initialData.minStock,
        maxStock: initialData.maxStock || 0,
        unitCost: initialData.unitCost,
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        name: '',
        category: 'Ingrediente',
        unit: 'kg',
        currentStock: 0,
        minStock: 1,
        maxStock: 10,
        unitCost: 0,
        notes: '',
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(initialData?.id ? { id: initialData.id } : {}),
      ...formData,
      currentStock: Number(formData.currentStock),
      minStock: Number(formData.minStock),
      maxStock: Number(formData.maxStock) || undefined,
      unitCost: Number(formData.unitCost),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-rose-100 max-w-md w-full p-6 shadow-xl space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h3 className="text-base font-bold text-stone-800">
            {initialData ? 'Editar Item de Estoque' : 'Novo Item no Estoque'}
          </h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Nome do Item *</label>
            <input
              type="text"
              required
              placeholder="Ex: Leite Condensado ou Bolo de Pote"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Tipo de Item</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as StockCategory })}
                className="w-full p-2.5 rounded-xl border border-stone-200 bg-white"
              >
                <option value="Ingrediente">Ingrediente</option>
                <option value="Produto Acabado">Produto Acabado</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Unidade</label>
              <input
                type="text"
                placeholder="kg, g, un, ml"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Qtd Atual</label>
              <input
                type="number"
                step="any"
                min="0"
                value={formData.currentStock}
                onChange={(e) => setFormData({ ...formData, currentStock: parseFloat(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl border border-stone-200"
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Est. Mínimo</label>
              <input
                type="number"
                step="any"
                min="0"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: parseFloat(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl border border-stone-200"
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Est. Máximo</label>
              <input
                type="number"
                step="any"
                min="0"
                value={formData.maxStock}
                onChange={(e) => setFormData({ ...formData, maxStock: parseFloat(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl border border-stone-200"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Custo Unitário (R$)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.unitCost}
              onChange={(e) => setFormData({ ...formData, unitCost: parseFloat(e.target.value) || 0 })}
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
              Salvar Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}