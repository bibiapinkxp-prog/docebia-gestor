import React from 'react';
import { Product } from '../types/product.types';
import { formatCurrency } from '../utils/productFormatters';
import { ProductStatusBadge } from './ProductStatusBadge';
import { Edit2, Trash2, Layers, Package } from 'lucide-react';

interface Props {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export const ProductCard: React.FC<Props> = ({ product, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition">
      <div>
        {/* Imagem & Badges */}
        <div className="relative h-36 bg-slate-100 overflow-hidden">
          {product.photoUrl ? (
            <img src={product.photoUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-300">
              <Package size={40} />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <ProductStatusBadge status={product.status} />
          </div>
          {product.type === 'combo' && (
            <div className="absolute top-2 left-2 bg-pink-600 text-white font-black text-[10px] px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-xs">
              <Layers size={12} /> Combo
            </div>
          )}
        </div>

        {/* Detalhes do Produto */}
        <div className="p-4 space-y-2">
          <span className="text-[10px] font-extrabold text-pink-600 uppercase tracking-wide">
            {product.category}
          </span>
          <h3 className="font-extrabold text-slate-800 text-sm line-clamp-1">{product.name}</h3>
          <p className="text-slate-500 text-[11px] line-clamp-2 leading-relaxed">{product.description}</p>

          {/* Se for combo, lista os itens */}
          {product.type === 'combo' && product.comboItems && (
            <div className="bg-pink-50/60 p-2 rounded-xl border border-pink-100 space-y-1 my-2 text-[10px]">
              <p className="font-bold text-pink-900">Itens do Combo:</p>
              {product.comboItems.map((item, idx) => (
                <p key={idx} className="text-pink-800 flex justify-between">
                  <span>{item.quantity}x {item.productName}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Preços, Margem e Ações */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-3">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-[10px] text-slate-400 font-bold block">Preço de Venda</span>
            <span className="text-base font-black text-slate-900">{formatCurrency(product.price)}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-bold block">Margem</span>
            <span className="text-xs font-extrabold text-emerald-600">{product.marginPercent}%</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-slate-200/60">
          <span className="text-[10px] font-bold text-slate-400">
            Estoque: <strong className="text-slate-700">{product.currentStock} {product.unit}</strong>
          </span>

          <div className="flex gap-1">
            <button
              onClick={() => onEdit(product)}
              className="p-1.5 text-slate-600 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition cursor-pointer"
              title="Editar Produto"
            >
              <Edit2 size={15} />
            </button>
            <button
              onClick={() => onDelete(product.id)}
              className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
              title="Excluir Produto"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};