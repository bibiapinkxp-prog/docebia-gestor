import React, { useState } from 'react';
import { Recipe, PreparationStep } from '../types/recipe.types';
import { RecipeIngredientsTable } from './RecipeIngredientsTable';
import { RecipeSummary } from './RecipeSummary';
import { Plus, Trash2, ArrowLeft, Save } from 'lucide-react';

interface RecipeFormProps {
  initialRecipe?: Recipe;
  onSave: (recipe: Recipe) => void;
  onCancel: () => void;
}

export function RecipeForm({ initialRecipe, onSave, onCancel }: RecipeFormProps) {
  const [recipe, setRecipe] = useState<Recipe>(
    initialRecipe || {
      id: `rec_${Date.now()}`,
      productName: '',
      category: 'Bolos de Pote',
      version: 'Receita Padrão',
      status: 'Ativa',
      yieldQuantity: 10,
      yieldUnit: 'un',
      wastePercentage: 0,
      laborTimeMinutes: 0,
      laborHourlyRate: 0,
      additionalCosts: 0,
      sellingPrice: 0,
      ingredients: [],
      packages: [],
      steps: [{ id: 's1', stepNumber: 1, title: 'Preparação', description: '' }],
      observations: '',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(recipe);
  };

  const handleAddStep = () => {
    const nextNum = recipe.steps.length + 1;
    setRecipe({
      ...recipe,
      steps: [
        ...recipe.steps,
        { id: `step_${Date.now()}`, stepNumber: nextNum, title: `Etapa ${nextNum}`, description: '' },
      ],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-stone-50/50 min-h-screen space-y-6 text-xs text-stone-800">
      {/* CABEÇALHO */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft size={18} className="text-stone-600" />
          </button>
          <div>
            <h1 className="text-lg font-extrabold text-stone-800">
              {initialRecipe ? `Editar Ficha Técnica: ${recipe.productName}` : 'Nova Ficha Técnica'}
            </h1>
            <p className="text-[11px] text-stone-400">Configure ingredientes, rendimento, perdas e modo de preparo.</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex items-center gap-1.5 px-5 py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl shadow-xs cursor-pointer"
          >
            <Save size={16} /> Salvar Ficha
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* COLUNA ESQUERDA - EDICIONAL DE COMPOSIÇÃO (2 COLS) */}
        <div className="lg:col-span-2 space-y-6">
          {/* DADOS BÁSICOS */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4 shadow-xs">
            <h3 className="font-bold text-sm text-stone-800 border-b border-stone-100 pb-2">
              Informações Básicas
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Produto / Receita *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Bolo de Pote Ninho"
                  value={recipe.productName}
                  onChange={(e) => setRecipe({ ...recipe, productName: e.target.value })}
                  className="w-full p-2.5 border border-stone-200 rounded-xl bg-white focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Categoria</label>
                <input
                  type="text"
                  placeholder="Ex: Bolos de Pote"
                  value={recipe.category}
                  onChange={(e) => setRecipe({ ...recipe, category: e.target.value })}
                  className="w-full p-2.5 border border-stone-200 rounded-xl bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Versão da Receita</label>
                <input
                  type="text"
                  placeholder="Ex: Receita padrão / v1.2"
                  value={recipe.version}
                  onChange={(e) => setRecipe({ ...recipe, version: e.target.value })}
                  className="w-full p-2.5 border border-stone-200 rounded-xl bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Status</label>
                <select
                  value={recipe.status}
                  onChange={(e) => setRecipe({ ...recipe, status: e.target.value as 'Ativa' | 'Inativa' })}
                  className="w-full p-2.5 border border-stone-200 rounded-xl bg-white font-bold"
                >
                  <option value="Ativa">Ativa</option>
                  <option value="Inativa">Inativa</option>
                </select>
              </div>
            </div>
          </div>

          {/* TABELA DE INGREDIENTES */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
            <RecipeIngredientsTable
              ingredients={recipe.ingredients}
              onChange={(ingredients) => setRecipe({ ...recipe, ingredients })}
            />
          </div>

          {/* PERDAS, MÃO DE OBRA E RENDIMENTO */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-stone-800 border-b border-stone-100 pb-2">
              Rendimento, Perdas & Mão de Obra
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold mb-1">Rendimento Final *</label>
                <div className="flex gap-1">
                  <input
                    type="number"
                    min="1"
                    value={recipe.yieldQuantity}
                    onChange={(e) => setRecipe({ ...recipe, yieldQuantity: Number(e.target.value) })}
                    className="w-full p-2 border border-stone-200 rounded-xl font-bold text-center"
                  />
                  <input
                    type="text"
                    value={recipe.yieldUnit}
                    placeholder="un / g"
                    onChange={(e) => setRecipe({ ...recipe, yieldUnit: e.target.value })}
                    className="w-20 p-2 border border-stone-200 rounded-xl text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Perda Estimada (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={recipe.wastePercentage}
                  onChange={(e) => setRecipe({ ...recipe, wastePercentage: Number(e.target.value) })}
                  className="w-full p-2 border border-stone-200 rounded-xl text-center font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Preço Venda Praticado (R$)</label>
                <input
                  type="number"
                  step="0.10"
                  value={recipe.sellingPrice}
                  onChange={(e) => setRecipe({ ...recipe, sellingPrice: Number(e.target.value) })}
                  className="w-full p-2 border border-emerald-300 rounded-xl text-center font-bold text-emerald-700 bg-emerald-50/30"
                />
              </div>
            </div>
          </div>

          {/* MODO DE PREPARO */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-stone-100 pb-2">
              <h3 className="font-bold text-sm text-stone-800">Modo de Preparo</h3>
              <button
                type="button"
                onClick={handleAddStep}
                className="flex items-center gap-1 text-rose-600 font-bold bg-rose-50 px-2 py-1 rounded-lg cursor-pointer"
              >
                <Plus size={14} /> Etapa
              </button>
            </div>

            <div className="space-y-2">
              {recipe.steps.map((step, idx) => (
                <div key={step.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200/60 space-y-1.5">
                  <span className="font-bold text-stone-700">{idx + 1}. {step.title}</span>
                  <textarea
                    rows={2}
                    value={step.description}
                    placeholder="Descreva o passo a passo..."
                    onChange={(e) => {
                      const newSteps = [...recipe.steps];
                      newSteps[idx].description = e.target.value;
                      setRecipe({ ...recipe, steps: newSteps });
                    }}
                    className="w-full p-2 border border-stone-200 rounded-lg bg-white text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA - PAINEL FIXO DE RESUMO & CUSTOS */}
        <div className="space-y-6">
          <div className="sticky top-6">
            <RecipeSummary recipe={recipe} />
          </div>
        </div>
      </div>
    </form>
  );
}