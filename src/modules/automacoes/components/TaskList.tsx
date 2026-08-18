import React, { useState } from 'react';
import { AutomationService } from '../services/AutomationService';
import { OperationalTask } from '../types/automation.types';

export function TaskList({ tasks }: { tasks: OperationalTask[] }) {
  const [newReminder, setNewReminder] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminder.trim()) return;
    AutomationService.addManualReminder(newReminder, new Date().toISOString().split('T')[0]);
    setNewReminder('');
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200/60 shadow-sm space-y-6">
      <div>
        <h2 className="text-base font-bold text-stone-800">Centro de Tarefas e Lembretes</h2>
        <p className="text-xs text-stone-400">Tarefas operacionais geradas automaticamente e manuais</p>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          placeholder="Adicionar lembrete manual (ex: Comprar gás, Limpar forno)..."
          value={newReminder}
          onChange={(e) => setNewReminder(e.target.value)}
          className="flex-1 px-3.5 py-2 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition-all"
        >
          + Adicionar
        </button>
      </form>

      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`p-3 border rounded-xl flex items-center justify-between transition-all ${
              task.completed ? 'bg-stone-50 border-stone-200 opacity-60' : 'bg-white border-stone-200/80 shadow-xs'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => AutomationService.toggleTaskCompleted(task.id)}
                className="w-4 h-4 text-rose-500 rounded focus:ring-rose-400"
              />
              <span className={`text-xs font-semibold ${task.completed ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                {task.title}
              </span>
            </div>

            {task.actionUrl && !task.completed && (
              <a
                href={task.actionUrl}
                className="text-[10px] font-bold text-rose-600 hover:underline"
              >
                Resolver →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}