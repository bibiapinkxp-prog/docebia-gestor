import React from 'react';
import { FinancialEntry, CashFlow, DRE } from '../types/financial.types';

interface FinancialSidebarProps {
  entries: FinancialEntry[];
  cashFlow: CashFlow;
  dre: DRE;
}

export function FinancialSidebar({ entries, cashFlow, dre }: FinancialSidebarProps) {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

  return (
    <aside className="w-80 bg-white border-l border-stone-200 p-5 hidden xl:block space-y-5 text-xs">
      <div>
        <h3 className="text-xs font-extrabold text-stone-400 uppercase tracking-wider mb-3">Resumo Rápido</h3>
        <div className="space-y-2">
          <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
            <span className="text-stone-400 font-bold block text-[10px]">Saldo em Caixa</span>
            <span className={`text-base font-black ${cashFlow.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {formatCurrency(cashFlow.balance)}
            </span>
          </div>
          <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
            <span className="text-stone-400 font-bold block text-[10px]">Lucro no Mês</span>
            <span className={`text-base font-black ${dre.netProfit >= 0 ? 'text-stone-800' : 'text-rose-600'}`}>
              {formatCurrency(dre.netProfit)}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-extrabold text-stone-400 uppercase tracking-wider mb-3">Lançamentos Recentes</h3>
        <div className="space-y-2">
          {entries.length === 0 ? (
            <p className="text-stone-400 italic">Sem registros recentes.</p>
          ) : (
            entries.slice(0, 5).map((item) => (
              <div key={item.id} className="p-2.5 bg-stone-50 rounded-xl flex justify-between items-center border border-stone-100">
                <span className="text-stone-800 font-bold truncate mr-2">{item.description}</span>
                <span className={item.type === 'RECEITA' ? 'text-emerald-600 font-black' : 'text-rose-600 font-black'}>
                  {item.type === 'RECEITA' ? '+' : '-'}{formatCurrency(item.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}

export default FinancialSidebar;