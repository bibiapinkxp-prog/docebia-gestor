import React, { useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import { ProductCard } from '../components/ProductCard';
import { ProductTable } from '../components/ProductTable';
import { ProductFilters } from '../components/ProductFilters';
import { ProductModal } from '../components/ProductModal';
import { ProductForm } from '../components/ProductForm';
import { Product } from '../types/product.types';
import { Plus, LayoutGrid, List, ShoppingBag } from 'lucide-react';

export const ProductListView: React.FC = () => {
  const { products, allProducts, loading, filters, setFilters, categories, saveProduct, deleteProduct } = useProduct();
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: Partial<Product>) => {
    await saveProduct(data);
    setIsModalOpen(false);
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500 font-bold text-xs">Carregando catálogo de produtos...</div>;
  }

  return (
    <div className="p-4 md:p-6 space-y-6 bg-slate-100 min-h-screen text-xs text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Catálogo de Produtos & Combos <ShoppingBag size={22} className="text-pink-600" />
          </h1>
          <p className="text-xs font-semibold text-slate-500">
            Gerencie o cardápio oficial de vendas, defina preços e monte combos especiais com cálculo automático[cite: 7].
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Alternador de Visualização Grid/Tabela */}
          <div className="bg-white border border-slate-200/80 rounded-xl p-1 flex gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg cursor-pointer ${
                viewMode === 'grid' ? 'bg-pink-600 text-white' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Visualização em Grade"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg cursor-pointer ${
                viewMode === 'table' ? 'bg-pink-600 text-white' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Visualização em Tabela"
            >
              <List size={16} />
            </button>
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-extrabold rounded-xl shadow-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus size={16} />
            <span>Adicionar Produto</span>
          </button>
        </div>
      </div>

      {/* Filtros */}
      <ProductFilters filters={filters} categories={categories} onChange={setFilters} />

      {/* Exibição dos Produtos */}
      {products.length === 0 ? (
        <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center text-slate-400 font-bold">
          Nenhum produto encontrado com os filtros atuais.
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onEdit={handleOpenEdit} onDelete={deleteProduct} />
          ))}
        </div>
      ) : (
        <ProductTable products={products} onEdit={handleOpenEdit} onDelete={deleteProduct} />
      )}

      {/* Modal de Criação / Edição */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Editar Produto' : 'Adicionar Novo Produto'}
      >
        <ProductForm
          initialData={editingProduct}
          availableProducts={allProducts}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
        />
      </ProductModal>
    </div>
  );
};

export default ProductListView;