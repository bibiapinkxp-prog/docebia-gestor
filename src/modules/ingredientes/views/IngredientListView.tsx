import React, { useState } from 'react';
import { useIngredient } from '../hooks/useIngredient';
import { IngredientFilters } from '../components/IngredientFilters';
import { IngredientTable } from '../components/IngredientTable';
import { IngredientModal } from '../components/IngredientModal';
import { IngredientForm } from '../components/IngredientForm';
import { Ingredient } from '../types/ingredient.types';
import { ingredientService } from '../services/IngredientService';
import { Plus, Package, AlertTriangle, XCircle, DollarSign } from 'lucide-react';

export const IngredientListView: React.FC = () => {
  const {
    ingredients,
    summary,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedStatusFilter,
    setSelectedStatusFilter,
    selectedIngredient,
    setSelectedIngredient,
    refresh,
  } = useIngredient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

  const handleOpenCreateForm = () => {
    setEditingIngredient(null);
    setIsFormOpen(true);
  };

  const handleEdit = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setIsFormOpen(true);
  };

  const handleQuickMovement = (ingredient: Ingredient, type: 'ENTRADA' | 'SAIDA') => {
    const qty = type === 'ENTRADA' ? 1 : -1;
    ingredientService.adjustStock(
      ingredient.id,
      qty,
      'AJUSTE',
      `Ajuste Rápido de ${type}`
    );
    refresh();
  };

  return (
    <div className="p-4 md:p-6 space-y-5 bg-stone-100 min-h-screen text-xs text-stone-800">
      
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-black text-stone-900 tracking-tight">Ingredientes & Insumos</h1>
          <p className="text-xs font-semibold text-stone-500">
            Cadastro, custo médio e controle de estoque integrado do DoceBia Gestor
          </p>
        </div>
        <button
          onClick={handleOpenCreateForm}
          className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          <Plus size={16} /> Novo Ingrediente
        </button>
      </div>

      {/* 📊 1. Dashboard de Ingredientes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="p-2.5 bg-stone-100 text-stone-700 rounded-xl">
            <Package size={20} />
          </div>
          <div>
            <span className="text-stone-400 font-bold block text-[10px]">Total Cadastrados</span>
            <span className="text-base font-black text-stone-900">{summary.totalCount} itens</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
            <DollarSign size={20} />
          </div>
          <div>
            <span className="text-stone-400 font-bold block text-[10px]">Valor em Estoque</span>
            <span className="text-base font-black text-emerald-600">
              {formatCurrency(summary.totalStockValue)}
            </span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
            <AlertTriangle size={20} />
          </div>
          <div>
            <span className="text-stone-400 font-bold block text-[10px]">Estoque Baixo</span>
            <span className="text-base font-black text-amber-600">{summary.lowStockCount} itens</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
            <XCircle size={20} />
          </div>
          <div>
            <span className="text-stone-400 font-bold block text-[10px]">Sem Estoque</span>
            <span className="text-base font-black text-rose-600">{summary.outOfStockCount} itens</span>
          </div>
        </div>
      </div>

      {/* Formulário de Criação / Edição */}
      {isFormOpen && (
        <IngredientForm
          initialData={editingIngredient}
          onSuccess={() => {
            setIsFormOpen(false);
            refresh();
          }}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      {/* 🔎 2. Pesquisa e Filtros */}
      <IngredientFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedStatus={selectedStatusFilter}
        onStatusChange={setSelectedStatusFilter}
      />

      {/* 📋 3. Tabela Principal */}
      <IngredientTable
        ingredients={ingredients}
        onSelect={(ingredient) => setSelectedIngredient(ingredient)}
        onEdit={handleEdit}
        onQuickMovement={handleQuickMovement}
      />

      {/* Modal de Detalhes, Histórico e Análise de Impacto em Receitas */}
      <IngredientModal
        isOpen={!!selectedIngredient}
        onClose={() => setSelectedIngredient(null)}
        ingredient={selectedIngredient}
      />
    </div>
  );
};

export default IngredientListView;