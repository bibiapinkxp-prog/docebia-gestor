import React from 'react';
import { AutomationLogEntry } from '../types/automation.types';

interface Props {
  logs: AutomationLogEntry[];
  activeRulesCount: number;
}

export function AutomationDashboard({ logs, activeRulesCount }: Props) {
  const successCount = logs.filter((l) => l.status === 'SUCCESS').length;
  const todayLogs = logs.filter(
    (l) => new Date(l.timestamp).toDateString() === new Date().toDateString()
  ).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase text-stone-400 block">Regras Ativas</span>
          <span className="text-2xl font-black text-stone-800">{activeRulesCount}</span>
        </div>
        <span className="text-3xl">⚡</span>
      </div>

      <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase text-stone-400 block">Automações Hoje</span>
          <span className="text-2xl font-black text-emerald-600">{todayLogs}</span>
        </div>
        <span className="text-3xl">🤖</span>
      </div>

      <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase text-stone-400 block">Ações Executadas</span>
          <span className="text-2xl font-black text-rose-500">{successCount}</span>
        </div>
        <span className="text-3xl">📈</span>
      </div>
    </div>
  );
}