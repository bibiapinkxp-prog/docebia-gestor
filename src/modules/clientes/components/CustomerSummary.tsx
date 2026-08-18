import React from 'react';
import { Customer } from '../types/customer.types';

interface Props {
  customers: Customer[];
}

export function CustomerSummary({ customers }: Props) {
  const totalCustomers = customers.length;
  const vipCount = customers.filter((c) => c.classification === 'VIP').length;
  const totalSpentAll = customers.reduce((acc, c) => acc + (c.stats?.totalSpent || 0), 0);
  const totalPointsAll = customers.reduce((acc, c) => acc + (c.loyalty?.points || 0), 0);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
        <p className="text-xs font-medium text-stone-500 uppercase">Total de Clientes</p>
        <p className="text-2xl font-bold text-stone-800 mt-1">{totalCustomers}</p>
      </div>
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
        <p className="text-xs font-medium text-stone-500 uppercase">Clientes VIP</p>
        <p className="text-2xl font-bold text-amber-600 mt-1">{vipCount}</p>
      </div>
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
        <p className="text-xs font-medium text-stone-500 uppercase">Faturamento Acumulado</p>
        <p className="text-2xl font-bold text-emerald-600 mt-1">
          R$ {totalSpentAll.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </p>
      </div>
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
        <p className="text-xs font-medium text-stone-500 uppercase">Pontos Emitidos</p>
        <p className="text-2xl font-bold text-purple-600 mt-1">{totalPointsAll} pts</p>
      </div>
    </div>
  );
}