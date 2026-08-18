import React from 'react';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface CapacityIndicatorProps {
  capacityPercentage: number;
}

export const CapacityIndicator: React.FC<CapacityIndicatorProps> = ({ capacityPercentage }) => {
  const isOverloaded = capacityPercentage > 90;
  const isWarning = capacityPercentage > 75;

  return (
    <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2 text-xs">
      <div className="flex justify-between items-center font-bold">
        <span className="text-stone-700 flex items-center gap-1.5">
          <Clock size={16} className="text-rose-600" /> Capacidade Operacional Estimada
        </span>
        <span
          className={`px-2 py-0.5 rounded-md font-extrabold ${
            isOverloaded
              ? 'bg-rose-100 text-rose-700'
              : isWarning
              ? 'bg-amber-100 text-amber-700'
              : 'bg-emerald-100 text-emerald-700'
          }`}
        >
          {capacityPercentage}% Ocupada
        </span>
      </div>

      {/* Barra de Progresso */}
      <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ${
            isOverloaded ? 'bg-rose-600' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'
          }`}
          style={{ width: `${Math.min(capacityPercentage, 100)}%` }}
        ></div>
      </div>

      <p className="text-[11px] text-stone-500 font-medium flex items-center gap-1">
        {isOverloaded ? (
          <>
            <AlertTriangle size={12} className="text-rose-600 shrink-0" />
            Atencao: Producao proxima do limite de horas disponiveis da cozinha!
          </>
        ) : (
          <>
            <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
            Cozinha com fluxo saudavel para atender os pedidos programados.
          </>
        )}
      </p>
    </div>
  );
};