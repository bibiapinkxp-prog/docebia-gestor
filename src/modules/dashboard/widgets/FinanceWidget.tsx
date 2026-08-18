import React from 'react';
import { Wallet } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function FinanceWidget({
  income = 'R$ 0,00',
  expenses = 'R$ 0,00',
  balance = 'R$ 0,00',
}) {
  return (
    <DashboardWidget
      title="Resumo Financeiro"
      subtitle="Balanço atual"
      icon={<Wallet size={18} />}
    >
      <div className="grid grid-cols-3 gap-2 text-center pt-1">
        <div className="bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100/50">
          <p className="text-[10px] font-medium text-emerald-700">Entradas</p>
          <p className="text-xs font-bold text-emerald-800 mt-0.5">{income}</p>
        </div>
        <div className="bg-rose-50/60 p-2.5 rounded-xl border border-rose-100/50">
          <p className="text-[10px] font-medium text-rose-700">Saídas</p>
          <p className="text-xs font-bold text-rose-800 mt-0.5">{expenses}</p>
        </div>
        <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200/60">
          <p className="text-[10px] font-medium text-stone-600">Saldo</p>
          <p className="text-xs font-bold text-stone-800 mt-0.5">{balance}</p>
        </div>
      </div>
    </DashboardWidget>
  );
}

export default FinanceWidget;