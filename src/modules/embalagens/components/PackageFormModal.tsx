import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { PackagingItem, PackagingCategory } from '../types/package.types';

interface PackageFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<PackagingItem, 'id' | 'status' | 'createdAt' | 'updatedAt'> & { id?: string }) => void;
  initialData?: PackagingItem | null;
}

export function PackageFormModal({ isOpen, onClose, onSave, initialData }: PackageFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Potes' as PackagingCategory,
    unit: 'un',
    unitCost: 0,
    currentStock: 0,
    minStock: 5,
    notes: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        category: initialData.category,
        unit: initialData.unit,
        unitCost: initialData.unitCost,
        currentStock: initialData.currentStock,
        minStock: initialData.minStock,
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        name: '',
        category: 'Potes',
        unit: 'un',
        unitCost: 0,
        currentStock: 0,
        minStock: 5,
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
      unitCost: Number(formData.unitCost),
      currentStock: Number(formData.currentStock),
      minStock: Number(formData.minStock),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-rose-100 max-w-lg w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h3 className="text-base font-bold text-stone-800">
            {initialData ? 'Editar Embalagem' : 'Cadastrar Nova Embalagem'}
          </h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Nome da Embalagem *</label>
            <input
              type="text"
              required
              placeholder="Ex: Pote 250ml"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Categoria *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as PackagingCategory })}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400 bg-white"
              >
                <option value="Potes">Potes</option>
                <option value="Tampas">Tampas</option>
                <option value="Sacolas">Sacolas</option>
                <option value="Caixas">Caixas</option>
                <option value="Etiquetas">Etiquetas</option>
                <option value="Fitas">Fitas</option>
                <option value="Outros">Outros</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Unidade de Medida</label>
              <input
                type="text"
                placeholder="un, pct, rolo"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Custo Unitário (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.unitCost}
                onChange={(e) => setFormData({ ...formData, unitCost: parseFloat(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Estoque Inicial</label>
              <input
                type="number"
                min="0"
                value={formData.currentStock}
                onChange={(e) => setFormData({ ...formData, currentStock: parseInt(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Estoque Mínimo</label>
              <input
                type="number"
                min="0"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) || 0 })}
                className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-rose-400"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Observações</label>
            <textarea
              rows={2}
              placeholder="Detalhes adicionais ou fornecedor preferencial..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
              className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition-colors cursor-pointer"
            >
              Salvar Embalagem
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PackageFormModal;