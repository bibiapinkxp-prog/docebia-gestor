import React, { useState, useMemo } from 'react';
import { Edit2, Eye, Trash2, ArrowUpRight } from 'lucide-react';
import { Recipe } from '../types/recipe.types';
import { RecipeHeader } from '../components/RecipeHeader';
import { RecipeFilters } from '../components/RecipeFilters';
import { RecipeModal } from '../components/RecipeModal';

interface RecipeListViewProps {
  onNewRecipe?: () => void;
  onEditRecipe?: (recipe: Recipe) => void;
  onDeleteRecipe?: (id: string) => void;
}

// Dados de exemplo simulando o estado inicial/banco de dados
const INITIAL_RECIPES: Recipe[] = [
  {
    id: '1',
    productName: 'Bolo de Pote Ninho com Nutella',
    category: 'Bolos de Pote',
    version: '1.0',
    yieldQuantity: 12,
    yieldUnit: 'un',
    wastePercentage: 5,
    laborTimeMinutes: 45,
    additionalCosts: 2.5,
    status: 'Ativa',
    ingredients: [
      { id: 'i1', ingredientId: 'ing_1', name: 'Leite Em Pó Ninho', quantity: 200, unit: 'g', unitCost: 0.045, totalCost: 9.0 },
      { id: 'i2', ingredientId: 'ing_2', name: 'Nutella Original', quantity: 300, unit: 'g', unitCost: 0.08, totalCost: 24.0 },
      { id: 'i3', ingredientId: 'ing_3', name: 'Leite Condensado', quantity: 395, unit: 'g', unitCost: 0.018, totalCost: 7.11 },
    ],
    packages: [
      { id: 'p1', packageId: 'pkg_1', name: 'Pote Plástico 250ml', quantity: 12, unitCost: 0.85, totalCost: 10.2 },
    ],
    steps: [
      { id: 's1', title: 'Preparo do Creme de Ninho', description: 'Misture o leite condensado com o leite em pó em fogo baixo até ponto de bico.' },
      { id: 's2', title: 'Montagem', description: 'Intercale camadas de bolo, creme de ninho e Nutella nos potes.' },
    ],
    observations: 'Validade de 5 dias sob refrigeração.',
  },
  {
    id: '2',
    productName: 'Mini Pudim Tradicional',
    category: 'Pudins',
    version: '1.0',
    yieldQuantity: 10,
    yieldUnit: 'un',
    wastePercentage: 2,
    laborTimeMinutes: 30,
    additionalCosts: 1.8,
    status: 'Ativa',
    ingredients: [
      { id: 'i4', ingredientId: 'ing_3', name: 'Leite Condensado', quantity: 395, unit: 'g', unitCost: 0.018, totalCost: 7.11 },
      { id: 'i5', ingredientId: 'ing_4', name: 'Ovos caipiras', quantity: 3, unit: 'un', unitCost: 0.8, totalCost: 2.4 },
    ],
    packages: [
      { id: 'p2', packageId: 'pkg_2', name: 'Forminha Forneável Pudim', quantity: 10, unitCost: 0.6, totalCost: 6.0 },
    ],
    steps: [
      { id: 's3', title: 'Caramelo', description: 'Derreta o açúcar direto na forma até obter cor dourada.' },
    ],
    observations: 'Manter sempre refrigerado.',
  },
  {
    id: '3',
    productName: 'Banoffee na Taça',
    category: 'Sobremesas',
    version: '2.0',
    yieldQuantity: 8,
    yieldUnit: 'un',
    wastePercentage: 3,
    laborTimeMinutes: 40,
    additionalCosts: 2.0,
    status: 'Ativa',
    ingredients: [],
    packages: [],
    steps: [],
  },
  {
    id: '4',
    productName: 'Brigadeiro Gourmet Tradicional',
    category: 'Docinhos',
    version: '1.1',
    yieldQuantity: 50,
    yieldUnit: 'un',
    wastePercentage: 1,
    laborTimeMinutes: 25,
    additionalCosts: 1.0,
    status: 'Inativa',
    ingredients: [],
    packages: [],
    steps: [],
  },
];

export function RecipeListView({ onNewRecipe, onEditRecipe, onDeleteRecipe }: RecipeListViewProps) {
  // Estados para Filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedStatus, setSelectedStatus] = useState('Todos');
  const [sortBy, setSortBy] = useState<'cost' | 'margin' | 'none'>('none');

  // Estado para Modal de Visualização
  const [selectedRecipeForView, setSelectedRecipeForView] = useState<Recipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lista de Categorias Únicas
  const categories = useMemo(() => {
    const cats = new Set(INITIAL_RECIPES.map((r) => r.category).filter(Boolean));
    return Array.from(cats);
  }, []);

  // Cálculo e Filtragem dos Dados
  const filteredRecipes = useMemo(() => {
    return INITIAL_RECIPES.filter((recipe) => {
      const matchesSearch = recipe.productName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || recipe.category === selectedCategory;
      const matchesStatus = selectedStatus === 'Todos' || recipe.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchTerm, selectedCategory, selectedStatus]);

  // Ações de Modal
  const handleOpenPreview = (recipe: Recipe) => {
    setSelectedRecipeForView(recipe);
    setIsModalOpen(true);
  };

  const handleClosePreview = () => {
    setIsModalOpen(false);
    setSelectedRecipeForView(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] p-4 sm:p-6 text-stone-800 space-y-5">
      {/* CABEÇALHO */}
      <RecipeHeader
        onNewRecipe={onNewRecipe || (() => {})}
        onExport={() => alert('Exportando catálogo de fichas técnicas...')}
      />

      {/* PAINEL DE FILTROS */}
      <RecipeFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        sortBy={sortBy}
        onSortByChange={setSortBy}
      />

      {/* TABELA DE FICHAS TÉCNICAS */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Nome do Produto</th>
                <th className="p-3.5">Categoria</th>
                <th className="p-3.5">Rendimento</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredRecipes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-stone-400 italic">
                    Nenhuma ficha técnica encontrada com os filtros selecionados.
                  </td>
                </tr>
              ) : (
                filteredRecipes.map((recipe) => (
                  <tr key={recipe.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="p-3.5 font-extrabold text-stone-800">
                      <div className="flex items-center gap-2">
                        <span>{recipe.productName}</span>
                        <span className="text-[10px] bg-stone-100 text-stone-500 font-semibold px-1.5 py-0.5 rounded-md">
                          v{recipe.version || '1.0'}
                        </span>
                      </div>
                    </td>
                    <td className="p-3.5 text-stone-600 font-medium">
                      <span className="bg-rose-50 text-rose-700 px-2 py-0.5 rounded-lg border border-rose-100 font-bold text-[10px]">
                        {recipe.category || 'Sem Categoria'}
                      </span>
                    </td>
                    <td className="p-3.5 text-stone-600 font-semibold">
                      {recipe.yieldQuantity} {recipe.yieldUnit}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          recipe.status === 'Inativa'
                            ? 'bg-stone-100 text-stone-500'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            recipe.status === 'Inativa' ? 'bg-stone-400' : 'bg-emerald-500'
                          }`}
                        />
                        {recipe.status || 'Ativa'}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1">
                      <button
                        onClick={() => handleOpenPreview(recipe)}
                        title="Visualizar Ficha"
                        className="p-1.5 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        onClick={() => onEditRecipe && onEditRecipe(recipe)}
                        title="Editar Ficha"
                        className="p-1.5 text-amber-700 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => onDeleteRecipe && onDeleteRecipe(recipe.id)}
                        title="Excluir Ficha"
                        className="p-1.5 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DE VISUALIZAÇÃO COMPLETA */}
      <RecipeModal
        isOpen={isModalOpen}
        onClose={handleClosePreview}
        recipe={selectedRecipeForView}
      />
    </div>
  );
}

// Exportação Dupla para compatibilidade de rotas
export default RecipeListView;