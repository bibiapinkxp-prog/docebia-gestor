import React, { useState } from 'react';
import { Ingredient, IngredientCategory, UnitOfMeasure } from '../types/ingredient.types';
import { ingredientService } from '../services/IngredientService';

interface Props {
  initialData?: Ingredient | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export function IngredientForm({ initialData, onSuccess, onCancel }: Props) {
  const [formData, setFormData] = useState<Partial<Ingredient>>(
    initialData || {
      name: '',
      category: 'Chocolates',
      brand: '',
      sku: '',
      active: true,
      minStock: 2,
      currentStock: 0,
      lastPurchasePrice: 0,
      conversion: {
        purchaseUnit: 'kg',
        stockUnit: 'kg',
        recipeUnit: 'g',
        conversionFactor: 1000,
      },
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ingredientService.saveIngredient(formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4 text-xs">
      <h3 className="font-black text-stone-900 text-sm">
        {initialData ? 'Editar Ingrediente' : '➕ Novo Ingrediente'}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-stone-700 mb-1">Nome do Ingrediente *</label>
          <input
            type="text"
            required
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-medium"
            placeholder="Ex: Chocolate 50%"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Categoria *</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as IngredientCategory })}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-bold bg-white"
          >
            <option value="Chocolates">Chocolates</option>
            <option value="Leites e derivados">Leites e derivados</option>
            <option value="Açúcares">Açúcares</option>
            <option value="Farinhas">Farinhas</option>
            <option value="Cremes e recheios">Cremes e recheios</option>
            <option value="Frutas">Frutas</option>
            <option value="Outros">Outros</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Marca</label>
          <input
            type="text"
            value={formData.brand || ''}
            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-medium"
            placeholder="Ex: Sicao"
          />
        </div>
      </div>

      {/* Seção Conversão de Unidades */}
      <div className="p-3 bg-stone-50 rounded-xl border border-stone-100 space-y-2">
        <h4 className="font-extrabold text-stone-800">⚖️ Unidades e Conversão</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div>
            <label className="block text-stone-500 font-bold text-[10px]">Unidade de Compra</label>
            <select
              value={formData.conversion?.purchaseUnit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  conversion: { ...formData.conversion!, purchaseUnit: e.target.value as UnitOfMeasure },
                })
              }
              className="w-full p-2 border border-stone-200 rounded-lg font-bold bg-white"
            >
              <option value="kg">kg</option>
              <option value="g">g</option>
              <option value="L">L</option>
              <option value="ml">ml</option>
              <option value="caixa">caixa</option>
              <option value="lata">lata</option>
              <option value="pacote">pacote</option>
            </select>
          </div>

          <div>
            <label className="block text-stone-500 font-bold text-[10px]">Unidade de Estoque</label>
            <select
              value={formData.conversion?.stockUnit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  conversion: { ...formData.conversion!, stockUnit: e.target.value as UnitOfMeasure },
                })
              }
              className="w-full p-2 border border-stone-200 rounded-lg font-bold bg-white"
            >
              <option value="kg">kg</option>
              <option value="g">g</option>
              <option value="L">L</option>
              <option value="ml">ml</option>
              <option value="un">unidade</option>
            </select>
          </div>

          <div>
            <label className="block text-stone-500 font-bold text-[10px]">Unidade de Receita</label>
            <select
              value={formData.conversion?.recipeUnit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  conversion: { ...formData.conversion!, recipeUnit: e.target.value as UnitOfMeasure },
                })
              }
              className="w-full p-2 border border-stone-200 rounded-lg font-bold bg-white"
            >
              <option value="g">g</option>
              <option value="ml">ml</option>
              <option value="un">unidade</option>
            </select>
          </div>

          <div>
            <label className="block text-stone-500 font-bold text-[10px]">Fator Conversão</label>
            <input
              type="number"
              value={formData.conversion?.conversionFactor || 1}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  conversion: { ...formData.conversion!, conversionFactor: Number(e.target.value) },
                })
              }
              className="w-full p-2 border border-stone-200 rounded-lg font-bold"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs"
        >
          Salvar Ingrediente
        </button>
      </div>
    </form>
  );
}

export default IngredientForm;