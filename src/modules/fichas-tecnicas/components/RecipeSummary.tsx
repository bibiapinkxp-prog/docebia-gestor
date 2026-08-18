import React from 'react';
import { Recipe } from '../types/recipe.types';
import { calculateRecipeSummary, formatCurrency } from '../utils/recipeCalculators';

interface RecipeSummaryProps {
  recipe: Partial<Recipe>;
}

export function RecipeSummary({ recipe }: RecipeSummaryProps) {
  const summary = calculateRecipeSummary(recipe);

  return (
    <div className="space-y-4">
      {/* CARD DE CUSTOS */}
      <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs space-y-2.5">
        <h4 className="font-bold text-stone-800 text-sm border-b border-stone-200 pb-2">
          💰 Resumo de Custos
        </h4>
        <div className="flex justify-between text-stone-600">
          <span>Ingredientes</span>
          <span className="font-semibold text-stone-800">{formatCurrency(summary.ingredientsCost)}</span>
        </div>
        <div className="flex justify-between text-stone-600">
          <span>Embalagens</span>
          <span className="font-semibold text-stone-800">{formatCurrency(summary.packagesCost)}</span>
        </div>
        {summary.wasteCost > 0 && (
          <div className="flex justify-between text-stone-600">
            <span>Perdas ({recipe.wastePercentage || 0}%)</span>
            <span className="font-semibold text-stone-800">{formatCurrency(summary.wasteCost)}</span>
          </div>
        )}
        {summary.laborCost > 0 && (
          <div className="flex justify-between text-stone-600">
            <span>Mão de Obra</span>
            <span className="font-semibold text-stone-800">{formatCurrency(summary.laborCost)}</span>
          </div>
        )}
        {summary.additionalCosts > 0 && (
          <div className="flex justify-between text-stone-600">
            <span>Custos Adicionais</span>
            <span className="font-semibold text-stone-800">{formatCurrency(summary.additionalCosts)}</span>
          </div>
        )}

        <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-sm text-stone-900">
          <span>Custo Total</span>
          <span className="text-rose-600">{formatCurrency(summary.totalCost)}</span>
        </div>

        <div className="bg-white p-2.5 rounded-xl border border-stone-200/80 flex justify-between items-center mt-3">
          <div>
            <span className="block text-[10px] text-stone-400 font-semibold">Rendimento</span>
            <span className="font-bold text-stone-700">
              {recipe.yieldQuantity || 1} {recipe.yieldUnit || 'un'}
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-stone-400 font-semibold">Custo por Unidade</span>
            <span className="font-extrabold text-rose-500 text-sm">
              {formatCurrency(summary.costPerUnit)}
            </span>
          </div>
        </div>
      </div>

      {/* CARD DE INDICADORES DE PRECIFICAÇÃO */}
      <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200/80 text-xs space-y-2.5">
        <h4 className="font-bold text-emerald-900 text-sm border-b border-emerald-200/80 pb-2">
          📊 Indicadores de Venda
        </h4>
        <div className="flex justify-between text-emerald-800">
          <span>Preço Praticado</span>
          <span className="font-bold">{formatCurrency(summary.sellingPrice)}</span>
        </div>
        <div className="flex justify-between text-emerald-800">
          <span>Lucro por Unidade</span>
          <span className="font-bold text-emerald-700">{formatCurrency(summary.profitPerUnit)}</span>
        </div>
        <div className="flex justify-between text-emerald-900 font-extrabold pt-2 border-t border-emerald-200/80">
          <span>Margem de Lucro</span>
          <span className="bg-emerald-200/80 px-2 py-0.5 rounded-md text-emerald-800">
            {summary.marginPercentage.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}