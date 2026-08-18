import React, { useState } from 'react';
import { Product, ProductUnit, ProductStatus, ProductType, ComboItem } from '../types/product.types';
import { calculateProductMargin, calculateComboTotals, formatCurrency } from '../utils/productFormatters';
import { Plus, Trash2, Layers } from 'lucide-react';

interface Props {
  initialData?: Product | null;
  availableProducts: Product[];
  onSubmit: (data: Partial<Product>) => void;
  onCancel: () => void;
}

export const ProductForm: React.FC<Props> = ({ initialData, availableProducts, onSubmit, onCancel }) => {
  const [type, setType] = useState<ProductType>(initialData?.type || 'simples');
  const [name, setName] = useState(initialData?.name || '');
  const [category, setCategory] = useState(initialData?.category || 'Bolos de Pote');
  const [description, setDescription] = useState(initialData?.description || '');
  const [photoUrl, setPhotoUrl] = useState(initialData?.photoUrl || '');
  const [price, setPrice] = useState(initialData?.price || 0);
  const [cost, setCost] = useState(initialData?.cost || 0);
  const [minStock, setMinStock] = useState(initialData?.minStock || 5);
  const [currentStock, setCurrentStock] = useState(initialData?.currentStock || 10);
  const [unit, setUnit] = useState<ProductUnit>(initialData?.unit || 'un');
  const [status, setStatus] = useState<ProductStatus>(initialData?.status || 'ativo');

  // Itens do Combo (caso seja um Combo Queridinho, etc.)
  const [comboItems, setComboItems] = useState<ComboItem[]>(initialData?.comboItems || []);

  const simpleProducts = availableProducts.filter((p) => p.type === 'simples');

  const handleAddComboItem = (productId: string) => {
    const selectedProd = simpleProducts.find((p) => p.id === productId);
    if (!selectedProd) return;

    const newItem: ComboItem = {
      productId: selectedProd.id,
      productName: selectedProd.name,
      quantity: 1,
      unitPrice: selectedProd.price,
      unitCost: selectedProd.cost,
    };

    const updated = [...comboItems, newItem];
    setComboItems(updated);

    // Recalcula o custo e sugere preço automaticamente
    const totals = calculateComboTotals(updated);
    setCost(totals.totalCost);
    if (price === 0) setPrice(totals.totalPrice);
  };

  const handleRemoveComboItem = (index: number) => {
    const updated = comboItems.filter((_, i) => i !== index);
    setComboItems(updated);
    const totals = calculateComboTotals(updated);
    setCost(totals.totalCost);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      id: initialData?.id,
      name,
      category,
      description,
      photoUrl,
      price: Number(price),
      cost: Number(cost),
      minStock: Number(minStock),
      currentStock: Number(currentStock),
      unit,
      status,
      type,
      comboItems: type === 'combo' ? comboItems : undefined,
    });
  };

  const margin = calculateProductMargin(Number(price), Number(cost));

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs">
      {/* Seleção do Tipo */}
      <div className="flex gap-3">
        <label
          className={`flex-1 p-3 rounded-xl border text-center font-bold cursor-pointer transition ${
            type === 'simples' ? 'bg-pink-50 border-pink-500 text-pink-700' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <input
            type="radio"
            name="type"
            value="simples"
            checked={type === 'simples'}
            onChange={() => setType('simples')}
            className="sr-only"
          />
          Produto Simples
        </label>
        <label
          className={`flex-1 p-3 rounded-xl border text-center font-bold cursor-pointer transition flex items-center justify-center gap-1.5 ${
            type === 'combo' ? 'bg-pink-50 border-pink-500 text-pink-700' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <input
            type="radio"
            name="type"
            value="combo"
            checked={type === 'combo'}
            onChange={() => setType('combo')}
            className="sr-only"
          />
          <Layers size={14} /> Combo
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Nome do Produto</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Combo Queridinho ou Bolo de Pote"
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">Categoria</label>
          <input
            type="text"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Ex: Bolos de Pote, Combos, Cones"
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      {/* Montador de Combos se type === 'combo' */}
      {type === 'combo' && (
        <div className="p-4 bg-pink-50/50 border border-pink-200 rounded-2xl space-y-3">
          <h4 className="font-extrabold text-pink-900 flex items-center gap-1.5">
            <Layers size={16} /> Composição do Combo
          </h4>

          <div className="flex gap-2">
            <select
              onChange={(e) => {
                if (e.target.value) {
                  handleAddComboItem(e.target.value);
                  e.target.value = '';
                }
              }}
              className="flex-1 p-2 bg-white border border-pink-200 rounded-xl font-semibold text-slate-700"
            >
              <option value="">+ Selecionar produto para o combo...</option>
              {simpleProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({formatCurrency(p.price)})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            {comboItems.map((item, idx) => (
              <div key={idx} className="p-2.5 bg-white rounded-xl border border-pink-100 flex items-center justify-between">
                <span className="font-bold text-slate-800">{item.productName}</span>
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-slate-600">{formatCurrency(item.unitPrice)}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveComboItem(idx)}
                    className="text-rose-600 hover:text-rose-800 p-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block font-bold text-slate-700 mb-1">Descrição</label>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descrição detalhada do produto para o cardápio..."
          className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Preço Venda (R$)</label>
          <input
            type="number"
            step="0.01"
            required
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Custo Total (R$)</label>
          <input
            type="number"
            step="0.01"
            required
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Margem Est.</label>
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-black text-emerald-700 text-center">
            {margin}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Estoque Mínimo</label>
          <input
            type="number"
            value={minStock}
            onChange={(e) => setMinStock(Number(e.target.value))}
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Unidade</label>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as ProductUnit)}
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="un">un (Unidade)</option>
            <option value="kit">kit (Kit/Combo)</option>
            <option value="cx">cx (Caixa)</option>
            <option value="g">g (Grama)</option>
            <option value="kg">kg (Quilo)</option>
          </select>
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProductStatus)}
            className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="ativo">Ativo</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2.5 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-bold shadow-xs transition cursor-pointer"
        >
          Salvar Produto
        </button>
      </div>
    </form>
  );
};