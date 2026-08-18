import React from 'react';
import { Ingredient } from '../types/ingredient.types';
import { IngredientStatusBadge } from './IngredientStatusBadge';
import { Eye, Edit3, ArrowUpRight, ArrowDownLeft, History, AlertTriangle } from 'lucide-react';

interface Props {
  ingredients: Ingredient[];
  onSelect: (ingredient: Ingredient) => void;
  onEdit: (ingredient: Ingredient) => void;
  onQuickMovement: (ingredient: Ingredient, type: 'ENTRADA' | 'SAIDA') => void;
}

export function IngredientTable({ ingredients, onSelect, onEdit, onQuickMovement }: Props) {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden text-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3">Ingrediente</th>
              <th className="p-3">Categoria</th>
              <th className="p-3 text-right">Estoque</th>
              <th className="p-3 text-center">Unidade</th>
              <th className="p-3 text-right">Custo Médio</th>
              <th className="p-3 text-right">Estoque Mín.</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {ingredients.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-stone-400 italic">
                  Nenhum ingrediente encontrado com os filtros aplicados.
                </td>
              </tr>
            ) : (
              ingredients.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="p-3">
                    <span className="font-bold text-stone-900 block">{item.name}</span>
                    {item.brand && <span className="text-[10px] text-stone-400">{item.brand}</span>}
                  </td>
                  <td className="p-3 font-medium text-stone-600">{item.category}</td>
                  <td className="p-3 text-right font-black text-stone-800">
                    {item.currentStock} {item.conversion.stockUnit}
                  </td>
                  <td className="p-3 text-center font-bold text-stone-500">
                    {item.conversion.stockUnit}
                  </td>
                  <td className="p-3 text-right font-extrabold text-stone-800">
                    {formatCurrency(item.averageCost)} / {item.conversion.stockUnit}
                  </td>
                  <td className="p-3 text-right font-medium text-stone-500">
                    {item.minStock} {item.conversion.stockUnit}
                  </td>
                  <td className="p-3 text-center">
                    <IngredientStatusBadge stock={item.currentStock} minStock={item.minStock} active={item.active} />
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex justify-center items-center gap-1">
                      <button
                        title="Detalhes e Histórico"
                        onClick={() => onSelect(item)}
                        className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-600 transition-colors"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        title="Editar Ingrediente"
                        onClick={() => onEdit(item)}
                        className="p-1.5 hover:bg-stone-100 rounded-lg text-stone-600 transition-colors"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        title="Entrada Rápida"
                        onClick={() => onQuickMovement(item, 'ENTRADA')}
                        className="p-1.5 hover:bg-emerald-50 rounded-lg text-emerald-600 transition-colors"
                      >
                        <ArrowUpRight size={15} />
                      </button>
                      <button
                        title="Saída / Perda"
                        onClick={() => onQuickMovement(item, 'SAIDA')}
                        className="p-1.5 hover:bg-rose-50 rounded-lg text-rose-600 transition-colors"
                      >
                        <ArrowDownLeft size={15} />
                      </button>
                    </div>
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

export default IngredientTable;