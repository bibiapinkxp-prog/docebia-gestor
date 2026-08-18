import React from 'react';
import { CustomerTimelineItem } from '../types/customer.types';

const EVENT_TYPE_STYLES: Record<CustomerTimelineItem['type'], string> = {
  CREATED: 'bg-emerald-500 border-white',
  ORDER: 'bg-rose-500 border-white',
  PAYMENT: 'bg-blue-500 border-white',
  CANCELLATION: 'bg-amber-500 border-white',
  LOYALTY_REDEEM: 'bg-purple-500 border-white',
  NOTE: 'bg-stone-500 border-white',
};

export function CustomerTimeline({ timeline = [] }: { timeline?: CustomerTimelineItem[] }) {
  if (!timeline || timeline.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm text-center">
        <h3 className="text-base font-bold text-stone-800 mb-2">Timeline de Atividades</h3>
        <p className="text-xs text-stone-400">Nenhuma atividade registrada até o momento.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm space-y-4">
      <h3 className="text-base font-bold text-stone-800">Timeline de Atividades</h3>
      <div className="relative border-l-2 border-stone-200 ml-3 space-y-6">
        {timeline.map((item) => {
          const dotStyle = EVENT_TYPE_STYLES[item.type] || 'bg-rose-500 border-white';
          return (
            <div key={item.id} className="ml-6 relative">
              <span
                className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 ${dotStyle}`}
              />
              <p className="text-xs font-semibold text-stone-800">{item.description}</p>
              <p className="text-[10px] text-stone-400 mt-0.5">
                {new Date(item.timestamp).toLocaleString('pt-BR')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}