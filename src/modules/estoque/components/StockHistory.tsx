import React from 'react';
import { History } from 'lucide-react';
import { StockMovement } from '../types/stock.types';
import { formatCurrency } from '../utils/stockCalculators';

interface StockHistoryProps {
  movements: StockMovement[];
  itemName?: string;
}

export function StockHistory({ movements, itemName }: StockHistoryProps) {
  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center gap-2 border-b border-stone-100 pb-2">
        <History size={16} className="text-rose-500" />
        <h4 className="font-bold text-stone-800">
          {itemName ? `Histórico de ${itemName}` : 'Linha do Tempo de Movimentações'}
        </h4>
      </div>

      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {movements.length === 0 ? (
          <p className="text-stone-400 italic text-center py-4">Nenhum registro no histórico.</p>
        ) : (
          movements.map((m) => (
            <div key={m.id} className="p-2.5 rounded-xl border border-stone-100 bg-stone-50/50 flex justify-between items-center">
              <div>
                <span className="block font-bold text-stone-800">{m.reason}</span>
                <span className="block text-[10px] text-stone-400">{m.date}</span>
              </div>
              <div className="text-right">
                <span
                  className={`block font-extrabold ${
                    m.type === 'Entrada' ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {m.type === 'Entrada' ? '+' : '-'}{m.quantity} {m.unit}
                </span>
                <span className="block text-[10px] text-stone-500">{formatCurrency(m.totalValue)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StockHistory;