import React from 'react';
import { Customer, CustomerStats } from '../types/customer.types';

interface Props {
  customer: Customer;
  stats: CustomerStats;
}

export function CustomerDashboard({ customer, stats }: Props) {
  const badgeColors: Record<string, string> = {
    NOVO: 'bg-blue-100 text-blue-700',
    RECORRENTE: 'bg-emerald-100 text-emerald-700',
    VIP: 'bg-amber-100 text-amber-700 font-bold',
    INATIVO: 'bg-stone-100 text-stone-600',
    EM_RISCO: 'bg-rose-100 text-rose-700',
  };

  const points = customer.loyalty?.points || 0;

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        {customer.photoUrl ? (
          <img src={customer.photoUrl} alt={customer.name} className="w-16 h-16 rounded-full object-cover border-2 border-rose-200" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-2xl">
            {customer.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-stone-800">{customer.name}</h2>
            <span className={`px-2.5 py-0.5 text-xs rounded-full ${badgeColors[customer.classification] || 'bg-stone-100 text-stone-700'}`}>
              {customer.classification}
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            {customer.phone} {customer.email ? `• ${customer.email}` : ''}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
        <div className="bg-stone-50 p-3 rounded-xl text-center">
          <p className="text-[10px] text-stone-400 font-medium uppercase">Total Gasto</p>
          <p className="text-sm font-extrabold text-stone-800">
            R$ {(stats.totalSpent || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-stone-50 p-3 rounded-xl text-center">
          <p className="text-[10px] text-stone-400 font-medium uppercase">Ticket Médio</p>
          <p className="text-sm font-extrabold text-stone-800">
            R$ {(stats.averageTicket || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-stone-50 p-3 rounded-xl text-center">
          <p className="text-[10px] text-stone-400 font-medium uppercase">Pontos</p>
          <p className="text-sm font-extrabold text-amber-600">{points} pts</p>
        </div>
        <div className="bg-stone-50 p-3 rounded-xl text-center">
          <p className="text-[10px] text-stone-400 font-medium uppercase">Última Compra</p>
          <p className="text-xs font-semibold text-stone-700">
            {stats.lastOrderDate ? new Date(stats.lastOrderDate).toLocaleDateString('pt-BR') : 'Nenhuma'}
          </p>
        </div>
      </div>
    </div>
  );
}