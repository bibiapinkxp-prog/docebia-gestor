import React from 'react';
import { DollarSign, PieChart, Clock, Percent } from 'lucide-react';
import { Recipe } from '../types/recipe.types';
import { calculateRecipeSummary, formatCurrency } from '../utils/recipeCalculators';

interface RecipeCostsCardProps {
  recipe: Partial<Recipe>;
}

export const RecipeCostsCard: React.FC<RecipeCostsCardProps> = ({ recipe }) => {
  const summary = calculateRecipeSummary(recipe);

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4 text-xs">
      <h3 className="font-bold text-sm text-stone-800 flex items-center gap-2 border-b border-stone-100 pb-2">
        <PieChart size={18} className="text-rose-500" />
        Detalhamento Financeiro do Lote
      </h3>

      <div className="space-y-2">
        <div className="flex justify-between items-center text-stone-600">
          <span>Ingredientes Total</span>
          <span className="font-bold text-stone-800">{formatCurrency(summary.ingredientsCost)}</span>
        </div>

        <div className="flex justify-between items-center text-stone-600">
          <span>Embalagens Total</span>
          <span className="font-bold text-stone-800">{formatCurrency(summary.packagesCost)}</span>
        </div>

        <div className="flex justify-between items-center text-stone-600">
          <span className="flex items-center gap-1">
            <Percent size={12} className="text-amber-500" /> Perdas ({recipe.wastePercentage || 0}%)
          </span>
          <span className="font-bold text-stone-800">{formatCurrency(summary.wasteCost)}</span>
        </div>

        <div className="flex justify-between items-center text-stone-600">
          <span className="flex items-center gap-1">
            <Clock size={12} className="text-blue-500" /> Mão de Obra ({recipe.laborTimeMinutes || 0} min)
          </span>
          <span className="font-bold text-stone-800">{formatCurrency(summary.laborCost)}</span>
        </div>

        <div className="flex justify-between items-center text-stone-600">
          <span>Custos Adicionais (Gás/Energia)</span>
          <span className="font-bold text-stone-800">{formatCurrency(summary.additionalCosts)}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-stone-200 flex justify-between items-center">
        <span className="font-extrabold text-stone-800 text-sm">Custo Total Consolidado</span>
        <span className="font-black text-rose-600 text-base">{formatCurrency(summary.totalCost)}</span>
      </div>

      <div className="bg-rose-50/60 p-3 rounded-xl border border-rose-100 flex justify-between items-center">
        <div>
          <span className="block text-[10px] text-rose-500 font-bold uppercase">Custo / Unidade</span>
          <span className="text-xs text-stone-500">
            Rendimento: {recipe.yieldQuantity || 1} {recipe.yieldUnit || 'un'}
          </span>
        </div>
        <span className="text-lg font-extrabold text-rose-600">{formatCurrency(summary.costPerUnit)}</span>
      </div>
    </div>
  );
};

export default RecipeCostsCard;