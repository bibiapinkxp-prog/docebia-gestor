import React from 'react';
import { CheckSquare } from 'lucide-react';
import { DashboardWidget } from '../components/DashboardWidget';

export function RemindersWidget({ notes = [] }: { notes?: Array<{ id: string; text: string; done?: boolean }> }) {
  return (
    <DashboardWidget
      title="Lembretes"
      subtitle="Anotações e tarefas"
      icon={<CheckSquare size={18} />}
    >
      {notes.length === 0 ? (
        <p className="text-xs text-stone-400 py-6 text-center">Nenhum lembrete registrado.</p>
      ) : (
        <div className="space-y-2">
          {notes.map((note) => (
            <div key={note.id} className="p-2.5 bg-stone-50 rounded-xl text-xs text-stone-700 flex items-center gap-2">
              <input type="checkbox" defaultChecked={note.done} className="accent-rose-500 rounded" />
              <span className={note.done ? 'line-through text-stone-400' : ''}>{note.text}</span>
            </div>
          ))}
        </div>
      )}
    </DashboardWidget>
  );
}

export default RemindersWidget;