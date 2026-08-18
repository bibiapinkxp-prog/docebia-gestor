import React, { useState } from 'react';
import { CalendarEvent } from '../types/automation.types';
import { CalendarHelpers } from '../utils/calendarHelpers';

interface AgendaCalendarProps {
  events: CalendarEvent[];
}

export function AgendaCalendar({ events }: AgendaCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  // Filtra eventos comparando a data selecionada com a data do evento
  const filteredEvents = events.filter((e) => {
    if (!e.date) return false;
    const eventDateStr = typeof e.date === 'string' 
      ? e.date.split('T')[0] 
      : CalendarHelpers.toISODateString(e.date);
    return eventDateStr === selectedDate;
  });

  const handleQuickDateChange = (offsetDays: number) => {
    const current = new Date(selectedDate + 'T00:00:00');
    current.setDate(current.getDate() + offsetDays);
    setSelectedDate(current.toISOString().split('T')[0]);
  };

  const getEventBadge = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'ORDER_DELIVERY':
        return {
          icon: '📦',
          label: 'Entrega Pedido',
          style: 'bg-rose-50 text-rose-700 border-rose-200'
        };
      case 'PRODUCTION_SCHEDULE':
        return {
          icon: '👩‍🍳',
          label: 'Produção',
          style: 'bg-purple-50 text-purple-700 border-purple-200'
        };
      case 'STOCK_REPLENISHMENT':
        return {
          icon: '🛒',
          label: 'Estoque',
          style: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      case 'REMINDER':
      default:
        return {
          icon: '📌',
          label: 'Lembrete',
          style: 'bg-stone-100 text-stone-700 border-stone-200'
        };
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-5">
      {/* Cabeçalho do Calendário */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-stone-800">🗓️ Calendário Operacional</h2>
          <p className="text-xs text-stone-400">Visualize entregas, produções e lembretes por data</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Botões de atalho rápido */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl gap-1 text-[11px] font-bold text-stone-600">
            <button
              onClick={() => handleQuickDateChange(-1)}
              className="px-2 py-1 rounded-lg hover:bg-white hover:shadow-xs transition-all"
            >
              Ontem
            </button>
            <button
              onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])}
              className="px-2 py-1 bg-white shadow-xs rounded-lg text-rose-600"
            >
              Hoje
            </button>
            <button
              onClick={() => handleQuickDateChange(1)}
              className="px-2 py-1 rounded-lg hover:bg-white hover:shadow-xs transition-all"
            >
              Amanhã
            </button>
          </div>

          {/* Seletor de data manual */}
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-1.5 border border-stone-200 rounded-xl text-xs text-stone-700 bg-stone-50 font-medium focus:outline-none focus:ring-2 focus:ring-rose-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Lista de Eventos Agendados */}
      <div className="space-y-2.5">
        {filteredEvents.length === 0 ? (
          <div className="p-8 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200 text-xs text-stone-400 space-y-1">
            <span className="text-xl block">🎉</span>
            <p className="font-semibold text-stone-600">Nenhum evento agendado para esta data.</p>
            <p className="text-[11px] text-stone-400">Aproveite para adiantar produções ou organizar os insumos.</p>
          </div>
        ) : (
          filteredEvents.map((evt) => {
            const badge = getEventBadge(evt.type);
            return (
              <div
                key={evt.id}
                className="p-3.5 bg-stone-50/70 border border-stone-200/80 hover:border-stone-300 rounded-xl flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl shrink-0 p-2 bg-white rounded-xl shadow-xs border border-stone-100">
                    {badge.icon}
                  </span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-stone-800">{evt.title}</span>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border ${badge.style}`}>
                        {badge.label}
                      </span>
                    </div>

                    <div className="text-[11px] text-stone-500 font-medium flex items-center gap-2">
                      {evt.time && (
                        <span>🕒 Horário: <strong className="text-stone-700">{evt.time}</strong></span>
                      )}
                      {evt.details && <span>• {evt.details}</span>}
                    </div>
                  </div>
                </div>

                {evt.moduleUrl && (
                  <a
                    href={evt.moduleUrl}
                    className="px-3 py-1.5 bg-stone-800 hover:bg-stone-900 text-white text-[10px] font-bold rounded-xl transition-all shrink-0 shadow-xs active:scale-95"
                  >
                    Abrir Módulo →
                  </a>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default AgendaCalendar;