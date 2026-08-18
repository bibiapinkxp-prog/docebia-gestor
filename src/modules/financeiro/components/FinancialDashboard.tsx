import React from 'react';
import { FinancialEntry, CashFlow, DRE } from '../types/financial.types';

interface FinancialSidebarProps {
  entries: FinancialEntry[];
  cashFlow: CashFlow;
  dre: DRE;
}

export function FinancialSidebar({ entries, cashFlow, dre }: FinancialSidebarProps) {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <aside className="w-80 bg-slate-800/80 border-l border-slate-700 p-6 hidden xl:block space-y-6">
      <div>
        <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-3">Resumo Rápido</h3>
        <div className="space-y-3">
          <div className="bg-slate-900 p-3 rounded border border-slate-700/60">
            <span className="text-xs text-slate-400 block">Saldo em Caixa</span>
            <span className={`text-lg font-bold ${cashFlow.balance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatCurrency(cashFlow.balance)}
            </span>
          </div>
          <div className="bg-slate-900 p-3 rounded border border-slate-700/60">
            <span className="text-xs text-slate-400 block">Lucro no Mês</span>
            <span className={`text-lg font-bold ${dre.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatCurrency(dre.netProfit)}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-3">Lançamentos Recentes</h3>
        <div className="space-y-2">
          {entries.slice(0, 4).map((item) => (
            <div key={item.id} className="p-2 bg-slate-900/50 rounded text-xs flex justify-between border border-slate-700/40">
              <span className="text-slate-300 truncate mr-2">{item.description}</span>
              <span className={item.type === 'RECEITA' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                {item.type === 'RECEITA' ? '+' : '-'}{formatCurrency(item.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default FinancialSidebar;