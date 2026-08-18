import React, { useState } from 'react';
import { AutomationLogEntry, EventCategory } from '../types/automation.types';

interface Props {
  logs: AutomationLogEntry[];
  onClearLogs: () => void;
  onSimulateTrigger: (type: 'ORDER' | 'STOCK' | 'PRODUCTION') => void;
}

export function AutomationLogs({ logs, onClearLogs, onSimulateTrigger }: Props) {
  const [filter, setFilter] = useState<string>('ALL');

  const filteredLogs = filter === 'ALL'
    ? logs
    : logs.filter((log) => log.category === filter);

  const getCategoryBadge = (category: EventCategory) => {
    switch (category) {
      case 'ORDER':
        return <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Pedido</span>;
      case 'STOCK':
        return <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Estoque</span>;
      case 'PRODUCTION':
        return <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Produção</span>;
      case 'FINANCE':
        return <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Financeiro</span>;
      default:
        return <span className="bg-stone-100 text-stone-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Sistema</span>;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-stone-800">📜 Histórico de Eventos & Automáticos</h3>
          <p className="text-xs text-stone-500 mt-0.5">Rastreabilidade completa de ações e impactos cruzados no sistema.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Botões de Teste para Simular Eventos */}
          <button
            onClick={() => onSimulateTrigger('ORDER')}
            className="text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-1.5 rounded-xl hover:bg-rose-100 transition-all"
          >
            + Simular Entregue
          </button>
          <button
            onClick={() => onSimulateTrigger('PRODUCTION')}
            className="text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-1.5 rounded-xl hover:bg-purple-100 transition-all"
          >
            + Simular Produção
          </button>
          {logs.length > 0 && (
            <button
              onClick={onClearLogs}
              className="text-[11px] font-semibold text-stone-500 hover:text-rose-600 px-2 py-1.5 transition-colors"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-1.5 pt-2 border-t border-stone-100 overflow-x-auto">
        {['ALL', 'ORDER', 'STOCK', 'PRODUCTION', 'FINANCE'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              filter === cat
                ? 'bg-stone-800 text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {cat === 'ALL' ? 'Todos' : cat}
          </button>
        ))}
      </div>

      {/* Lista de Logs */}
      {filteredLogs.length === 0 ? (
        <div className="p-8 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200 text-xs text-stone-400">
          Nenhum evento registrado até o momento.
        </div>
      ) : (
        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 bg-stone-50/70 border border-stone-200/80 rounded-xl space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {getCategoryBadge(log.category)}
                  <span className="text-xs font-bold text-stone-800">{log.triggerEvent}</span>
                </div>
                <span className="text-[10px] text-stone-400 font-medium">
                  {new Date(log.timestamp).toLocaleString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>

              <p className="text-xs text-stone-600">{log.description}</p>

              {/* Tag de Impactos Cruzados */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {log.impacts.map((impact, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-medium bg-white text-stone-700 px-2 py-0.5 rounded-md border border-stone-200 shadow-xs"
                  >
                    {impact}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}