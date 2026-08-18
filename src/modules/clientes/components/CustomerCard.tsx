import React from 'react';
import { Customer } from '../types/customer.types';

interface Props {
  customer: Customer;
  onSelect: (customer: Customer) => void;
}

export function CustomerCard({ customer, onSelect }: Props) {
  const stats = customer.stats || { totalSpent: 0, totalOrders: 0, averageTicket: 0 };
  const points = customer.loyalty?.points || 0;

  return (
    <div
      onClick={() => onSelect(customer)}
      className="bg-white p-5 rounded-xl border border-stone-200 hover:border-pink-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-4"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-bold text-stone-800 text-lg">{customer.name}</h3>
          <p className="text-xs text-stone-500">{customer.phone}</p>
        </div>
        <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold">
          {points} pts
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-stone-50 p-3 rounded-lg text-center border border-stone-100">
        <div>
          <p className="text-[10px] text-stone-400 uppercase font-medium">Pedidos</p>
          <p className="text-sm font-bold text-stone-800">{stats.totalOrders}</p>
        </div>
        <div>
          <p className="text-[10px] text-stone-400 uppercase font-medium">Total Gasto</p>
          <p className="text-sm font-bold text-emerald-600">R$ {stats.totalSpent.toFixed(0)}</p>
        </div>
        <div>
          <p className="text-[10px] text-stone-400 uppercase font-medium">Ticket Médio</p>
          <p className="text-sm font-bold text-blue-600">R$ {stats.averageTicket.toFixed(0)}</p>
        </div>
      </div>
    </div>
  );
}