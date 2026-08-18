import React from 'react';
import { Customer } from '../types/customer.types';
import { calculateCRMAnalytics } from "../utils/crmAnalytics";

interface Props {
  customers: Customer[];
  orders?: any[];
}

export function CustomerAnalytics({ customers = [], orders = [] }: Props) {
  const kpis = calculateCRMAnalytics(customers, orders);

  return (
    <div className="space-y-6 mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-stone-800">Métricas & Analytics de Clientes</h2>
          <p className="text-xs text-stone-500">Indicadores-chave para retenção e crescimento do negócio</p>
        </div>
      </div>

      {/* Grid de Cards de KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* LTV */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
            LTV (Lifetime Value)
          </span>
          <div className="mt-2">
            <p className="text-2xl font-extrabold text-amber-600">
              R$ {(kpis.ltv || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">Valor estimado do cliente</p>
          </div>
        </div>

        {/* Taxa de Recompra */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Taxa de Recompra
          </span>
          <div className="mt-2">
            <p className="text-2xl font-extrabold text-emerald-600">{kpis.repurchaseRate || 0}%</p>
            <p className="text-[11px] text-stone-400 mt-1">
              {kpis.recurrentCustomers || 0} clientes recorrentes
            </p>
          </div>
        </div>

        {/* Ticket Médio */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Ticket Médio
          </span>
          <div className="mt-2">
            <p className="text-2xl font-extrabold text-blue-600">
              R$ {(kpis.averageTicket || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">Média por pedido</p>
          </div>
        </div>

        {/* Novos Clientes no Mês */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Novos este Mês
          </span>
          <div className="mt-2">
            <p className="text-2xl font-extrabold text-purple-600">
              +{kpis.newCustomersThisMonth || 0}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">Cadastrados recentemente</p>
          </div>
        </div>
      </div>

      {/* Métricas Secundárias */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/60 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-600">Frequência Média de Compras</p>
            <p className="text-xs text-stone-400 mt-0.5">Intervalo médio entre um pedido e outro</p>
          </div>
          <span className="text-lg font-bold text-stone-800 bg-white px-3 py-1 rounded-lg border border-stone-200">
            {kpis.avgDaysBetweenPurchases > 0 ? `${kpis.avgDaysBetweenPurchases} dias` : 'N/A'}
          </span>
        </div>

        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/60 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-600">Gasto Médio por Cliente</p>
            <p className="text-xs text-stone-400 mt-0.5">Faturamento total dividido por nº de clientes</p>
          </div>
          <span className="text-lg font-bold text-stone-800 bg-white px-3 py-1 rounded-lg border border-stone-200">
            R$ {(kpis.averageValuePerCustomer || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CustomerAnalytics;