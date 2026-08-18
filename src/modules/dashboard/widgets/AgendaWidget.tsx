import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export interface AgendaItem {
  id: string;
  title: string;
  time: string;
  location?: string;
  type?: 'delivery' | 'meeting' | 'task';
}

export function AgendaWidget({ events = [] }: { events?: AgendaItem[] }) {
  return (
    <DashboardWidget
      title="Agenda do Dia"
      subtitle="Compromissos e entregas agendadas"
      icon={<Calendar size={18} />}
    >
      {events.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">
          Nenhum compromisso para hoje.
        </p>
      ) : (
        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          {events.map((event) => (
            <div
              key={event.id}
              className="p-3 bg-stone-50 rounded-xl border border-stone-100 flex items-start justify-between"
            >
              <div>
                <h4 className="text-xs font-bold text-stone-800">{event.title}</h4>
                {event.location && (
                  <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-1">
                    <MapPin size={12} /> {event.location}
                  </p>
                )}
              </div>
              <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md flex items-center gap-1 shrink-0">
                <Clock size={10} /> {event.time}
              </span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default AgendaWidget;