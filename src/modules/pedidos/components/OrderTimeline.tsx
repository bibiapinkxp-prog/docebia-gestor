import React from 'react';
import { OrderStatus } from '../types/order.types';
import { Check } from 'lucide-react';

interface Props {
  currentStatus: OrderStatus;
}

export function OrderTimeline({ currentStatus }: Props) {
  const steps: { key: OrderStatus; label: string }[] = [
    { key: 'NOVO', label: 'Novo' },
    { key: 'CONFIRMADO', label: 'Confirmado' },
    { key: 'EM_PRODUCAO', label: 'Em Produção' },
    { key: 'PRONTO', label: 'Pronto' },
    { key: 'ENTREGUE', label: 'Entregue' },
  ];

  if (currentStatus === 'CANCELADO') {
    return (
      <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-center font-bold text-rose-700 text-xs">
        Este pedido foi CANCELADO
      </div>
    );
  }

  const currentIndex = steps.findIndex((s) => s.key === currentStatus);

  return (
    <div className="py-2">
      <div className="flex items-center justify-between relative">
        {/* Linha de Conexão */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-stone-100 -z-0" />
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-emerald-500 transition-all duration-300 -z-0"
          style={{
            width: `${(currentIndex / (steps.length - 1)) * 100}%`,
          }}
        />

        {steps.map((step, idx) => {
          const isCompleted = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={step.key} className="flex flex-col items-center relative z-10">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center font-black text-[10px] transition-all ${
                  isCompleted
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-50'
                    : 'bg-stone-200 text-stone-500'
                } ${isCurrent ? 'scale-110 ring-rose-100' : ''}`}
              >
                {isCompleted ? <Check size={12} /> : idx + 1}
              </div>
              <span
                className={`text-[9px] font-bold mt-1 ${
                  isCurrent ? 'text-rose-600' : isCompleted ? 'text-stone-800' : 'text-stone-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default OrderTimeline;