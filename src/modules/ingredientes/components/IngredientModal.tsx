import React, { useState } from 'react';
import { Ingredient } from '../types/ingredient.types';
import { calculatePriceImpactOnRecipes } from '../utils/ingredientCalculators';
import { X, History, AlertTriangle, Layers, Truck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  ingredient: Ingredient | null;
}

export function IngredientModal({ isOpen, onClose, ingredient }: Props) {
  const [activeTab, setActiveTab] = useState<'info' | 'movements' | 'recipes' | 'batches'>('info');

  if (!isOpen || !ingredient) return null;

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

  // Mock de Receitas Vinculadas para cálculo de impacto
  const mockRecipes = [
    { id: 'rec_1', name: 'Bolo de Pote Chocolate', ingredientUsageQty: 150 },
    { id: 'rec_2', name: 'Cone Trufado Gourmet', ingredientUsageQty: 80 },
    { id: 'rec_3', name: 'Brigadeiro de Colher', ingredientUsageQty: 200 },
  ];

  const simulatedImpact = calculatePriceImpactOnRecipes(
    ingredient,
    ingredient.averageCost * 1.2, // Simula aumento de 20%
    mockRecipes
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-xs p-4 text-xs">
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Cabeçalho */}
        <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-stone-400 tracking-wider">
              Detalhes do Insumo
            </span>
            <h2 className="text-base font-black text-stone-900">{ingredient.name}</h2>
          </div>
          <button onClick={onClose} className="p-1 text-stone-400 hover:text-stone-600 rounded-lg">
            <X size={18} />
          </button>
        </div>

        {/* Abas */}
        <div className="flex border-b border-stone-200 bg-white px-4 pt-2 gap-2 text-stone-600 font-bold">
          <button
            onClick={() => setActiveTab('info')}
            className={`pb-2 px-2 border-b-2 ${activeTab === 'info' ? 'border-rose-500 text-rose-600' : 'border-transparent'}`}
          >
            Custos & Conversão
          </button>
          <button
            onClick={() => setActiveTab('movements')}
            className={`pb-2 px-2 border-b-2 ${activeTab === 'movements' ? 'border-rose-500 text-rose-600' : 'border-transparent'}`}
          >
            Histórico ({ingredient.movements.length})
          </button>
          <button
            onClick={() => setActiveTab('recipes')}
            className={`pb-2 px-2 border-b-2 ${activeTab === 'recipes' ? 'border-rose-500 text-rose-600' : 'border-transparent'}`}
          >
            Fichas Técnicas
          </button>
          <button
            onClick={() => setActiveTab('batches')}
            className={`pb-2 px-2 border-b-2 ${activeTab === 'batches' ? 'border-rose-500 text-rose-600' : 'border-transparent'}`}
          >
            Lotes & Validade
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-5 overflow-y-auto space-y-4">
          {activeTab === 'info' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-stone-400 text-[10px] block font-bold">Custo Médio</span>
                  <span className="text-sm font-black text-stone-800">{formatCurrency(ingredient.averageCost)}</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-stone-400 text-[10px] block font-bold">Última Compra</span>
                  <span className="text-sm font-black text-stone-800">{formatCurrency(ingredient.lastPurchasePrice)}</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-stone-400 text-[10px] block font-bold">Menor Preço</span>
                  <span className="text-sm font-black text-emerald-600">{formatCurrency(ingredient.lowestCost)}</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-stone-400 text-[10px] block font-bold">Maior Preço</span>
                  <span className="text-sm font-black text-rose-600">{formatCurrency(ingredient.highestCost)}</span>
                </div>
              </div>

              {/* Regra de Conversão */}
              <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 space-y-1">
                <h4 className="font-extrabold text-stone-800 flex items-center gap-1">
                  ⚖️ Regra de Conversão de Unidades
                </h4>
                <p className="text-stone-600">
                  Comprado em <b>{ingredient.conversion.purchaseUnit}</b> $\rightarrow$ Estocado em{' '}
                  <b>{ingredient.conversion.stockUnit}</b> $\rightarrow$ Usado na receita em{' '}
                  <b>{ingredient.conversion.recipeUnit}</b> (Fator:{' '}
                  {ingredient.conversion.conversionFactor})
                </p>
              </div>
            </div>
          )}

          {activeTab === 'movements' && (
            <div className="space-y-2">
              {ingredient.movements.map((mov) => (
                <div key={mov.id} className="p-2.5 bg-stone-50 rounded-xl border border-stone-100 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-stone-800 block">{mov.description}</span>
                    <span className="text-[10px] text-stone-400">{mov.date} • Tipo: {mov.type}</span>
                  </div>
                  <div className="text-right">
                    <span className={`font-black block ${mov.quantity >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {mov.quantity > 0 ? `+${mov.quantity}` : mov.quantity} {mov.unit}
                    </span>
                    <span className="text-[10px] text-stone-500 font-bold">Saldo: {mov.balanceAfter} {mov.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'recipes' && (
            <div className="space-y-3">
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2 text-amber-800">
                <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                <span>
                  Simulação de Reajuste: Se este ingrediente subir <b>20%</b>, veja o impacto estimado no custo unitário das fichas técnicas:
                </span>
              </div>
              <div className="space-y-2">
                {simulatedImpact.map((item) => (
                  <div key={item.recipeId} className="p-3 bg-stone-50 rounded-xl border border-stone-100 flex justify-between items-center">
                    <span className="font-bold text-stone-800">{item.recipeName}</span>
                    <span className="font-black text-rose-600">+ {formatCurrency(item.deltaCost)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'batches' && (
            <div className="space-y-2">
              {ingredient.batches.length === 0 ? (
                <p className="text-stone-400 italic">Nenhum lote registrado para este ingrediente.</p>
              ) : (
                ingredient.batches.map((b) => (
                  <div key={b.id} className="p-3 bg-stone-50 rounded-xl border border-stone-100 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-stone-800 block">Lote: {b.batchNumber}</span>
                      <span className="text-[10px] text-stone-400">Entrada: {b.entryDate}</span>
                    </div>
                    <span className="font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      Vence em: {b.expirationDate}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="p-3 border-t border-stone-100 bg-stone-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

export default IngredientModal;