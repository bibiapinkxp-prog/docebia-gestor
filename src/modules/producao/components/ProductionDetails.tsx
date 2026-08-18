import React from 'react';
import { ProductionOrder } from '../types/production.types';
import { CheckCircle2, PackageCheck, AlertCircle, ArrowDownRight, ArrowUpRight } from 'lucide-react';

interface Props {
  order: ProductionOrder;
  onComplete: (id: string) => void;
}

export const ProductionDetails: React.FC<Props> = ({ order, onComplete }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4 text-xs">
      {/* Cabeçalho da Produção */}
      <div className="flex justify-between items-start border-b border-slate-100 pb-3">
        <div>
          <span className="text-[10px] font-bold text-pink-600 uppercase tracking-wide">{order.code}</span>
          <h3 className="text-base font-black text-slate-800">{order.productName}</h3>
          <p className="text-slate-500 font-semibold mt-0.5">
            Meta de Produção: <strong className="text-slate-900">{order.targetQuantity} unidades</strong>
          </p>
        </div>

        {order.status !== 'concluida' && (
          <button
            onClick={() => onComplete(order.id)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <CheckCircle2 size={16} />
            <span>Concluir Produção</span>
          </button>
        )}
      </div>

      {/* Tabela/Lista dos Insumos Necesários */}
      <div className="space-y-2">
        <h4 className="font-extrabold text-slate-700 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
          <PackageCheck size={16} className="text-pink-600" /> Insumos & Embalagens Necessários
        </h4>

        <div className="bg-slate-50 border border-slate-200/80 rounded-xl overflow-hidden divide-y divide-slate-200/60">
          {order.requiredIngredients.map((item) => (
            <div key={item.ingredientId} className="p-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800">{item.name}</p>
                <p className="text-[11px] text-slate-400">
                  Estoque atual: {item.currentStock} {item.unit}
                </p>
              </div>

              <div className="text-right">
                <span className="font-black text-slate-900 text-sm">
                  {item.requiredQuantity} {item.unit}
                </span>
                {!item.hasSufficientStock && (
                  <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold mt-0.5">
                    <AlertCircle size={12} /> Estoque Baixo
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Regra de Baixa Dupla Automática */}
      <div className="bg-pink-50/60 border border-pink-200/80 rounded-xl p-3 space-y-1 text-pink-900 text-[11px]">
        <p className="font-bold">Ações automáticas ao concluir:</p>
        <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
          <ArrowDownRight size={14} /> <span>Ingredientes & Embalagens: Baixa automática no estoque.</span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-700 font-semibold">
          <ArrowUpRight size={14} /> <span>Produto Acabado: Entram +{order.targetQuantity} un no estoque final.</span>
        </div>
      </div>
    </div>
  );
};