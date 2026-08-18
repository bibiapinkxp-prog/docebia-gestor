import React from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/financialCalculations';
import { ArrowUpRight, ArrowDownLeft, ExternalLink } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onOpenReference?: (referenceId: string) => void;
}

export const CashFlowCard: React.FC<Props> = ({ transactions, onOpenReference }) => {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden text-xs">
      <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
        <h3 className="font-extrabold text-stone-800 text-sm">Fluxo de Caixa Detalhado</h3>
        <span className="text-stone-400 font-semibold">{transactions.length} lançamentos</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3">Data</th>
              <th className="p-3">Descrição / Origem</th>
              <th className="p-3">Categoria</th>
              <th className="p-3">Forma Pgto</th>
              <th className="p-3 text-right">Entrada</th>
              <th className="p-3 text-right">Saída</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-stone-400 italic">
                  Nenhum lançamento no período selecionado.
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-3 font-medium text-stone-600">{t.date}</td>
                  <td className="p-3">
                    <div className="font-extrabold text-stone-800 flex items-center gap-1.5">
                      {t.description}
                      {t.referenceId && (
                        <button
                          onClick={() => onOpenReference && onOpenReference(t.referenceId!)}
                          title="Abrir Origem"
                          className="text-rose-500 hover:text-rose-700 cursor-pointer"
                        >
                          <ExternalLink size={12} />
                        </button>
                      )}
                    </div>
                    {t.clientOrSupplier && <span className="text-[10px] text-stone-400 block">{t.clientOrSupplier}</span>}
                  </td>
                  <td className="p-3">
                    <span className="bg-stone-100 text-stone-700 font-bold px-2 py-0.5 rounded-md text-[10px]">
                      {t.category}
                    </span>
                  </td>
                  <td className="p-3 text-stone-600">{t.paymentMethod}</td>
                  <td className="p-3 text-right font-extrabold text-emerald-600">
                    {t.type === 'income' ? formatCurrency(t.netAmount) : '-'}
                  </td>
                  <td className="p-3 text-right font-extrabold text-rose-600">
                    {t.type === 'expense' ? formatCurrency(t.netAmount) : '-'}
                  </td>
                  <td className="p-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.status === 'paid'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : t.status === 'overdue'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {t.status === 'paid' ? '🟢 Pago' : t.status === 'overdue' ? '🔴 Vencido' : '🟡 Pendente'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};