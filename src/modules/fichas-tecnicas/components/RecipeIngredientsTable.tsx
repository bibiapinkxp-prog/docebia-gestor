import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { IngredientItem, WeightUnit } from '../types/recipe.types';
import { formatCurrency } from '../utils/recipeCalculators';

interface RecipeIngredientsTableProps {
  ingredients: IngredientItem[];
  onChange: (ingredients: IngredientItem[]) => void;
}

export function RecipeIngredientsTable({ ingredients, onChange }: RecipeIngredientsTableProps) {
  const handleAdd = () => {
    const newItem: IngredientItem = {
      id: `ing_item_${Date.now()}`,
      ingredientId: 'ing_1', // Selecionaria do estoque
      name: 'Novo Ingrediente',
      quantity: 100,
      unit: 'g',
      unitCost: 0.05,
      totalCost: 5.0,
    };
    onChange([...ingredients, newItem]);
  };

  const handleRemove = (id: string) => {
    onChange(ingredients.filter((i) => i.id !== id));
  };

  const handleUpdate = (id: string, field: keyof IngredientItem, value: any) => {
    const updated = ingredients.map((item) => {
      if (item.id === id) {
        const newItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitCost') {
          newItem.totalCost = Number(newItem.quantity) * Number(newItem.unitCost);
        }
        return newItem;
      }
      return item;
    });
    onChange(updated);
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-stone-800">1. Ingredientes da Receita</h4>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 text-rose-600 hover:text-rose-700 font-bold bg-rose-50 px-2.5 py-1.5 rounded-xl border border-rose-100 cursor-pointer"
        >
          <Plus size={14} /> Adicionar Ingrediente
        </button>
      </div>

      <div className="overflow-x-auto border border-stone-200 rounded-xl">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-semibold">
            <tr>
              <th className="p-2.5">Ingrediente</th>
              <th className="p-2.5 w-24 text-center">Qtd.</th>
              <th className="p-2.5 w-20">Unidade</th>
              <th className="p-2.5 text-right">Custo Un.</th>
              <th className="p-2.5 text-right">Subtotal</th>
              <th className="p-2.5 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {ingredients.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-stone-400 italic">
                  Nenhum ingrediente adicionado.
                </td>
              </tr>
            ) : (
              ingredients.map((ing) => (
                <tr key={ing.id} className="hover:bg-stone-50/50">
                  <td className="p-2.5 font-bold text-stone-800">{ing.name}</td>
                  <td className="p-2.5">
                    <input
                      type="number"
                      value={ing.quantity}
                      onChange={(e) => handleUpdate(ing.id, 'quantity', Number(e.target.value))}
                      className="w-full text-center border border-stone-200 rounded-lg p-1 font-bold"
                    />
                  </td>
                  <td className="p-2.5">
                    <select
                      value={ing.unit}
                      onChange={(e) => handleUpdate(ing.id, 'unit', e.target.value as WeightUnit)}
                      className="w-full border border-stone-200 rounded-lg p-1 bg-white font-medium"
                    >
                      <option value="g">g</option>
                      <option value="kg">kg</option>
                      <option value="ml">ml</option>
                      <option value="l">l</option>
                      <option value="un">un</option>
                    </select>
                  </td>
                  <td className="p-2.5 text-right text-stone-500 font-medium">
                    {formatCurrency(ing.unitCost)}/{ing.unit}
                  </td>
                  <td className="p-2.5 text-right font-extrabold text-stone-800">
                    {formatCurrency(ing.totalCost)}
                  </td>
                  <td className="p-2.5 text-center">
                    <button
                      type="button"
                      onClick={() => handleRemove(ing.id)}
                      className="text-stone-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}