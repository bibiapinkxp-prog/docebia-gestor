import React from 'react';
import { Recipe } from '../types/recipe.types';
import { calculateRecipeSummary, formatCurrency } from '../utils/recipeCalculators';
import { CheckCircle2, Clock, Package } from 'lucide-react';

interface RecipePreviewProps {
  recipe: Recipe;
}

export const RecipePreview: React.FC<RecipePreviewProps> = ({ recipe }) => {
  const summary = calculateRecipeSummary(recipe);

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-6 text-xs text-stone-800 max-w-3xl mx-auto">
      {/* Cabeçalho de Impressão/Visualização */}
      <div className="border-b border-stone-200 pb-4 flex justify-between items-start">
        <div>
          <span className="bg-rose-100 text-rose-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
            {recipe.category || 'Geral'}
          </span>
          <h2 className="text-xl font-extrabold text-stone-900 mt-1">{recipe.productName}</h2>
          <p className="text-stone-400 text-[11px] mt-0.5">Versão: {recipe.version}</p>
        </div>
        <div className="text-right">
          <span className="font-bold text-stone-500 block">Rendimento:</span>
          <span className="text-base font-extrabold text-stone-800">
            {recipe.yieldQuantity} {recipe.yieldUnit}
          </span>
        </div>
      </div>

      {/* Grid Resumo */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80">
          <span className="text-stone-400 font-semibold block text-[10px]">CUSTO TOTAL</span>
          <span className="text-sm font-extrabold text-stone-800">{formatCurrency(summary.totalCost)}</span>
        </div>
        <div className="bg-rose-50 p-3 rounded-xl border border-rose-100">
          <span className="text-rose-500 font-bold block text-[10px]">CUSTO UNITÁRIO</span>
          <span className="text-sm font-extrabold text-rose-600">{formatCurrency(summary.costPerUnit)}</span>
        </div>
        <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
          <span className="text-emerald-700 font-bold block text-[10px]">PREÇO SUGERIDO</span>
          <span className="text-sm font-extrabold text-emerald-800">{formatCurrency(summary.sellingPrice)}</span>
        </div>
      </div>

      {/* Tabela Dupla: Ingredientes e Embalagens */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-bold text-stone-800 mb-2 pb-1 border-b border-stone-100 flex items-center gap-1.5">
            <Package size={14} className="text-rose-500" /> Ingredientes
          </h4>
          <ul className="space-y-1.5">
            {recipe.ingredients.map((ing) => (
              <li key={ing.id} className="flex justify-between bg-stone-50 p-2 rounded-lg text-[11px]">
                <span className="font-semibold text-stone-700">{ing.name}</span>
                <span className="text-stone-500">{ing.quantity} {ing.unit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-800 mb-2 pb-1 border-b border-stone-100 flex items-center gap-1.5">
            <Package size={14} className="text-amber-500" /> Embalagens
          </h4>
          <ul className="space-y-1.5">
            {recipe.packages.map((pkg) => (
              <li key={pkg.id} className="flex justify-between bg-stone-50 p-2 rounded-lg text-[11px]">
                <span className="font-semibold text-stone-700">{pkg.name}</span>
                <span className="text-stone-500">{pkg.quantity} un</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Modo de Preparo */}
      <div>
        <h4 className="font-bold text-stone-800 mb-3 pb-1 border-b border-stone-100 flex items-center gap-1.5">
          <Clock size={14} className="text-blue-500" /> Modo de Preparo
        </h4>
        <div className="space-y-2">
          {recipe.steps.map((step, idx) => (
            <div key={step.id} className="flex gap-3 bg-stone-50/80 p-3 rounded-xl border border-stone-100">
              <span className="bg-rose-500 text-white font-extrabold w-5 h-5 flex items-center justify-center rounded-full text-[10px] shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div>
                <h5 className="font-bold text-stone-800 text-[11px]">{step.title}</h5>
                <p className="text-stone-600 mt-0.5 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Observações */}
      {recipe.observations && (
        <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-200/80">
          <span className="font-bold text-amber-900 block mb-1">Observações / Validade</span>
          <p className="text-amber-800 text-[11px]">{recipe.observations}</p>
        </div>
      )}
    </div>
  );
};

export default RecipePreview;