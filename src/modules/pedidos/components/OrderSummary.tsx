import React from 'react';
import { OrderSummary as OrderSummaryType } from '../types/order.types';
import { formatCurrency } from '../utils/orderCalculators';
import { DollarSign, Clock, CheckCircle2, ShoppingBag } from 'lucide-react';

interface Props {
  summary: OrderSummaryType;
}

export function OrderSummary({ summary }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
        <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
          <DollarSign size={20} />
        </div>
        <div>
          <span className="text-stone-400 font-bold block text-[10px]">Faturamento Total</span>
          <span className="text-base font-black text-emerald-600">
            {formatCurrency(summary.totalRevenue)}
          </span>
        </div>
      </div>

      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
        <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
          <Clock size={20} />
        </div>
        <div>
          <span className="text-stone-400 font-bold block text-[10px]">Em Produção</span>
          <span className="text-base font-black text-amber-600">
            {summary.inProductionCount} pedidos
          </span>
        </div>
      </div>

      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
          <ShoppingBag size={20} />
        </div>
        <div>
          <span className="text-stone-400 font-bold block text-[10px]">Prontos p/ Entrega</span>
          <span className="text-base font-black text-blue-600">
            {summary.readyCount} pedidos
          </span>
        </div>
      </div>

      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
        <div className="p-2.5 bg-stone-100 text-stone-700 rounded-xl">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <span className="text-stone-400 font-bold block text-[10px]">Entregues</span>
          <span className="text-base font-black text-stone-800">
            {summary.deliveredCount} pedidos
          </span>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;