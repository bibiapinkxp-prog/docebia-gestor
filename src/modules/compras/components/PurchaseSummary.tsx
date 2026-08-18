import React from 'react';
import { ShoppingBag, DollarSign, Clock, Truck } from 'lucide-react';
import { Purchase } from '../types/purchase.types';

interface Props {
  purchases: Purchase[];
}

export function PurchaseSummary({ purchases = [] }: Props) {
  const totalSpent = purchases.reduce((acc, p) => acc + (p.totalAmount || 0), 0);
  const pendingAmount = purchases
    .filter((p) => p.status === 'pendente')
    .reduce((acc, p) => acc + (p.totalAmount || 0), 0);
  const totalSuppliers = new Set(purchases.map((p) => p.supplierName)).size;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Compras</p>
          <p className="text-2xl font-black text-slate-800 mt-1">{purchases.length}</p>
        </div>
        <div className="p-3 bg-pink-50 text-pink-600 rounded-xl">
          <ShoppingBag size={20} />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Investido</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            R$ {totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
          <DollarSign size={20} />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">A Pagar (Pendente)</p>
          <p className="text-2xl font-black text-amber-600 mt-1">
            R$ {pendingAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
          <Clock size={20} />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fornecedores</p>
          <p className="text-2xl font-black text-blue-600 mt-1">{totalSuppliers}</p>
        </div>
        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <Truck size={20} />
        </div>
      </div>
    </div>
  );
}

export default PurchaseSummary;