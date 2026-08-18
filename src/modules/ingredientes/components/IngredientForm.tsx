import React, { useState, useEffect } from 'react';
import { Ingredient, IngredientCategory, UnitOfMeasure } from '../types/ingredient.types';
import { ingredientService } from '../services/IngredientService';
import { X, Save, Scale, Package, DollarSign, Calendar } from 'lucide-react';

interface Props {
  initialData?: Ingredient | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const CATEGORIES: IngredientCategory[] = [
  'Chocolates',
  'Leites e derivados',
  'Açúcares',
  'Farinhas',
  'Cremes e recheios',
  'Frutas',
  'Castanhas',
  'Confeitos',
  'Essências',
  'Corantes',
  'Bebidas',
  'Conservantes',
  'Outros',
];

const UNITS: { value: UnitOfMeasure; label: string }[] = [
  { value: 'g', label: 'Grama (g)' },
  { value: 'kg', label: 'Quilograma (kg)' },
  { value: 'ml', label: 'Mililitro (ml)' },
  { value: 'L', label: 'Litro (L)' },
  { value: 'un', label: 'Unidade (un)' },
  { value: 'pacote', label: 'Pacote' },
  { value: 'lata', label: 'Lata' },
  { value: 'caixa', label: 'Caixa' },
];

export function IngredientForm({ initialData, onSuccess, onCancel }: Props) {
  const [formData, setFormData] = useState<Partial<Ingredient>>({
    name: '',
    category: 'Chocolates',
    brand: '',
    sku: '',
    description: '',
    active: true,
    minStock: 2,
    currentStock: 0,
    lastPurchasePrice: 0,
    averageCost: 0,
    primarySupplierName: '',
    conversion: {
      purchaseUnit: 'kg',
      stockUnit: 'kg',
      recipeUnit: 'g',
      conversionFactor: 1000,
    },
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ingredientService.saveIngredient(formData);
    onSuccess();
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-md space-y-5 text-xs">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center border-b border-stone-100 pb-3">
        <div>
          <h3 className="font-black text-stone-900 text-sm">
            {initialData ? '✏️ Editar Ingrediente' : '➕ Novo Ingrediente'}
          </h3>
          <p className="text-[11px] text-stone-500 font-medium">
            Preencha as informações do insumo para integração com receitas e estoque.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="p-1.5 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-100 transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 1. Informações Básicas */}
        <div className="space-y-2">
          <h4 className="font-extrabold text-stone-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
            <Package size={14} className="text-rose-500" /> 1. Informações Básicas
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            <div className="col-span-1 sm:col-span-2">
              <label className="block font-bold text-stone-700 mb-1">
                Nome do Ingrediente *
              </label>
              <input
                type="text"
                required
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-medium focus:border-rose-500 outline-none"
                placeholder="Ex: Leite Condensado 395g"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Categoria *</label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value as IngredientCategory })
                }
                className="w-full p-2.5 border border-stone-200 rounded-xl font-bold bg-white focus:border-rose-500 outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Marca</label>
              <input
                type="text"
                value={formData.brand || ''}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-medium focus:border-rose-500 outline-none"
                placeholder="Ex: Nestlé / Moça"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Código / SKU</label>
              <input
                type="text"
                value={formData.sku || ''}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-medium focus:border-rose-500 outline-none"
                placeholder="Ex: ING-0012"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Status</label>
              <select
                value={formData.active ? 'active' : 'inactive'}
                onChange={(e) => setFormData({ ...formData, active: e.target.value === 'active' })}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-bold bg-white focus:border-rose-500 outline-none"
              >
                <option value="active">🟢 Ativo</option>
                <option value="inactive">🔴 Inativo</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2. Conversão de Unidades */}
        <div className="p-3.5 bg-rose-50/40 rounded-2xl border border-rose-100 space-y-3">
          <h4 className="font-extrabold text-stone-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
            <Scale size={14} className="text-rose-600" /> 2. Conversão de Unidades (Compra ➔ Estoque ➔ Receita)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-stone-600 font-bold text-[10px] mb-1">
                Unidade de Compra
              </label>
              <select
                value={formData.conversion?.purchaseUnit}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    conversion: {
                      ...formData.conversion!,
                      purchaseUnit: e.target.value as UnitOfMeasure,
                    },
                  })
                }
                className="w-full p-2 border border-stone-200 rounded-xl font-bold bg-white"
              >
                {UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-bold text-[10px] mb-1">
                Unidade de Estoque
              </label>
              <select
                value={formData.conversion?.stockUnit}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    conversion: {
                      ...formData.conversion!,
                      stockUnit: e.target.value as UnitOfMeasure,
                    },
                  })
                }
                className="w-full p-2 border border-stone-200 rounded-xl font-bold bg-white"
              >
                {UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-bold text-[10px] mb-1">
                Unidade de Receita (Ficha)
              </label>
              <select
                value={formData.conversion?.recipeUnit}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    conversion: {
                      ...formData.conversion!,
                      recipeUnit: e.target.value as UnitOfMeasure,
                    },
                  })
                }
                className="w-full p-2 border border-stone-200 rounded-xl font-bold bg-white"
              >
                {UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-bold text-[10px] mb-1">
                Fator de Conversão
              </label>
              <input
                type="number"
                step="any"
                min="0.001"
                value={formData.conversion?.conversionFactor || 1}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    conversion: {
                      ...formData.conversion!,
                      conversionFactor: parseFloat(e.target.value) || 1,
                    },
                  })
                }
                className="w-full p-2 border border-stone-200 rounded-xl font-black bg-white"
                placeholder="Ex: 395"
              />
            </div>
          </div>
        </div>

        {/* 3. Estoque e Custos */}
        <div className="space-y-2">
          <h4 className="font-extrabold text-stone-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
            <DollarSign size={14} className="text-emerald-600" /> 3. Custos e Estoque Inicial
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Estoque Atual</label>
              <input
                type="number"
                step="any"
                min="0"
                value={formData.currentStock || 0}
                onChange={(e) =>
                  setFormData({ ...formData, currentStock: parseFloat(e.target.value) || 0 })
                }
                className="w-full p-2.5 border border-stone-200 rounded-xl font-black text-stone-800 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Estoque Mínimo *</label>
              <input
                type="number"
                step="any"
                min="0"
                required
                value={formData.minStock || 0}
                onChange={(e) =>
                  setFormData({ ...formData, minStock: parseFloat(e.target.value) || 0 })
                }
                className="w-full p-2.5 border border-stone-200 rounded-xl font-black text-stone-800 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Custo Última Compra (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.lastPurchasePrice || 0}
                onChange={(e) => {
                  const val = parseFloat(e.target.value) || 0;
                  setFormData({
                    ...formData,
                    lastPurchasePrice: val,
                    averageCost: formData.averageCost || val,
                  });
                }}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-black text-stone-800 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Fornecedor Principal</label>
              <input
                type="text"
                value={formData.primarySupplierName || ''}
                onChange={(e) => setFormData({ ...formData, primarySupplierName: e.target.value })}
                className="w-full p-2.5 border border-stone-200 rounded-xl font-medium outline-none"
                placeholder="Ex: Atacadão / Zaffari"
              />
            </div>
          </div>
        </div>

        {/* Botoes de Ação */}
        <div className="flex justify-end items-center gap-2 pt-3 border-t border-stone-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex items-center gap-1.5 px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Save size={15} />
            {initialData ? 'Atualizar Ingrediente' : 'Cadastrar Ingrediente'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default IngredientForm;