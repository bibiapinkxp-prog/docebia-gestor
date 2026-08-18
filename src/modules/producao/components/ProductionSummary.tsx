import React from 'react';
import { ProductionOrder } from '../types/production.types';
import { Layers, CheckCircle, Clock } from 'lucide-react';

interface Props {
  orders: ProductionOrder[];
}

export const ProductionSummary: React.FC<Props> = ({ orders }) => {
  const inProgress = orders.filter((o) => o.status === 'em_andamento').length;
  const completed = orders.filter((o) => o.status === 'concluida').length;
  const totalPlannedUnits = orders.reduce((acc, curr) => acc + curr.targetQuantity, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">Em Andamento</span>
          <p className="text-xl font-black text-amber-600 mt-0.5">{inProgress} Ordens</p>
        </div>
        <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
          <Clock size={20} />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">Concluídas hoje</span>
          <p className="text-xl font-black text-emerald-600 mt-0.5">{completed} Ordens</p>
        </div>
        <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
          <CheckCircle size={20} />
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold text-slate-400 uppercase">Volume Total Previsto</span>
          <p className="text-xl font-black text-slate-800 mt-0.5">{totalPlannedUnits} un</p>
        </div>
        <div className="p-2.5 bg-pink-50 rounded-xl text-pink-600">
          <Layers size={20} />
        </div>
      </div>
    </div>
  );
};