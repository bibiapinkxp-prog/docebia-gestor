import React from 'react';
import { StockMovement } from '../types/stock.types';
import { formatCurrency } from '../utils/stockCalculators';

interface StockMovementTableProps {
  movements: StockMovement[];
}

export function StockMovementTable({ movements }: StockMovementTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-rose-100 overflow-x-auto shadow-xs">
      <table className="w-full text-left text-xs">
        <thead className="bg-stone-50 text-stone-500 border-b border-stone-100">
          <tr>
            <th className="p-3 font-bold">Data</th>
            <th className="p-3 font-bold">Item</th>
            <th className="p-3 font-bold">Tipo</th>
            <th className="p-3 font-bold text-center">Quantidade</th>
            <th className="p-3 font-bold">Motivo</th>
            <th className="p-3 font-bold text-right">Valor Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {movements.length === 0 ? (
            <tr>
              <td colSpan={6} className="p-6 text-center text-stone-400 italic">
                Nenhuma movimentação registrada.
              </td>
            </tr>
          ) : (
            movements.map((m) => (
              <tr key={m.id} className="hover:bg-stone-50 transition-colors">
                <td className="p-3 text-stone-500 font-medium">{m.date}</td>
                <td className="p-3 font-bold text-stone-800">{m.itemName}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-0.5 rounded-md font-extrabold text-[10px] ${
                      m.type === 'Entrada'
                        ? 'bg-emerald-100 text-emerald-800'
                        : m.type === 'Saída'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {m.type}
                  </span>
                </td>
                <td className="p-3 text-center font-bold">
                  {m.quantity} {m.unit}
                </td>
                <td className="p-3 font-medium text-stone-600">{m.reason}</td>
                <td className="p-3 text-right font-bold text-stone-800">
                  {formatCurrency(m.totalValue)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StockMovementTable;