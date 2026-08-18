import React from 'react';
import { FinancialEntry } from '../types/financial.types';

interface TableProps {
  entries?: FinancialEntry[];
  onMarkAsPaid?: (id: string) => void;
}

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

export const AccountsPayableTable: React.FC<TableProps> = ({ entries = [], onMarkAsPaid }) => {
  const payables = entries.filter((e) => e.type === 'DESPESA');

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden text-xs">
      <div className="p-4 border-b border-stone-100 bg-stone-50/50 flex justify-between items-center">
        <h3 className="font-extrabold text-stone-800 text-sm">Contas a Pagar</h3>
        <span className="text-stone-400 font-semibold">{payables.length} itens</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3">Vencimento</th>
              <th className="p-3">Descrição</th>
              <th className="p-3">Fornecedor</th>
              <th className="p-3 text-right">Valor</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {payables.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-stone-400 italic">
                  Nenhuma conta a pagar cadastrada.
                </td>
              </tr>
            ) : (
              payables.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/70">
                  <td className="p-3 font-medium text-stone-600">{item.dueDate}</td>
                  <td className="p-3 font-bold text-stone-800">{item.description}</td>
                  <td className="p-3 text-stone-600">{item.entityName || '-'}</td>
                  <td className="p-3 text-right font-black text-rose-600">{formatCurrency(item.amount)}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.status === 'PAGO' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    {item.status !== 'PAGO' && (
                      <button
                        onClick={() => onMarkAsPaid && onMarkAsPaid(item.id)}
                        className="px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded-lg font-bold text-[10px] transition-colors"
                      >
                        Baixar
                      </button>
                    )}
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

export const AccountsReceivableTable: React.FC<TableProps> = ({ entries = [], onMarkAsPaid }) => {
  const receivables = entries.filter((e) => e.type === 'RECEITA');

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden text-xs">
      <div className="p-4 border-b border-stone-100 bg-stone-50/50 flex justify-between items-center">
        <h3 className="font-extrabold text-stone-800 text-sm">Contas a Receber</h3>
        <span className="text-stone-400 font-semibold">{receivables.length} itens</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3">Data Prevista</th>
              <th className="p-3">Descrição</th>
              <th className="p-3">Cliente</th>
              <th className="p-3 text-right">Valor</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {receivables.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-stone-400 italic">
                  Nenhuma conta a receber registrada.
                </td>
              </tr>
            ) : (
              receivables.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/70">
                  <td className="p-3 font-medium text-stone-600">{item.dueDate}</td>
                  <td className="p-3 font-bold text-stone-800">{item.description}</td>
                  <td className="p-3 text-stone-600">{item.entityName || '-'}</td>
                  <td className="p-3 text-right font-black text-emerald-600">{formatCurrency(item.amount)}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.status === 'RECEBIDO' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    {item.status !== 'RECEBIDO' && (
                      <button
                        onClick={() => onMarkAsPaid && onMarkAsPaid(item.id)}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[10px] transition-colors"
                      >
                        Receber
                      </button>
                    )}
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