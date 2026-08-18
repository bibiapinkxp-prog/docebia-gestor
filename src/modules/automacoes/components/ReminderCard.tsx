import React from 'react';

export interface ReminderItem {
  id: string;
  title: string;
  time: string;
  category: 'DELIVERY' | 'PRODUCTION' | 'PAYMENT' | 'GENERAL';
  completed: boolean;
}

interface ReminderCardProps {
  reminders: ReminderItem[];
  onToggleReminder?: (id: string) => void;
}

export function ReminderCard({ reminders, onToggleReminder }: ReminderCardProps) {
  const getCategoryTag = (category: ReminderItem['category']) => {
    switch (category) {
      case 'DELIVERY':
        return <span className="bg-rose-100 text-rose-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Entrega</span>;
      case 'PRODUCTION':
        return <span className="bg-purple-100 text-purple-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Produção</span>;
      case 'PAYMENT':
        return <span className="bg-emerald-100 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Financeiro</span>;
      default:
        return <span className="bg-stone-100 text-stone-600 text-[9px] font-bold px-1.5 py-0.5 rounded">Geral</span>;
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">⏰ Lembretes Automáticos</h4>
        <span className="text-[10px] font-extrabold text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">
          {reminders.filter((r) => !r.completed).length} Pendentes
        </span>
      </div>

      {reminders.length === 0 ? (
        <p className="text-xs text-stone-400 py-2 text-center">Nenhum lembrete para hoje.</p>
      ) : (
        <div className="space-y-2">
          {reminders.map((item) => (
            <div
              key={item.id}
              onClick={() => onToggleReminder && onToggleReminder(item.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                item.completed
                  ? 'bg-stone-50 border-stone-200 opacity-60'
                  : 'bg-white border-stone-200 hover:border-rose-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => {}} // Tratado no onClick da div pai
                  className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500 border-stone-300 cursor-pointer"
                />
                <div className="space-y-0.5">
                  <span
                    className={`text-xs font-semibold block ${
                      item.completed ? 'line-through text-stone-400' : 'text-stone-800'
                    }`}
                  >
                    {item.title}
                  </span>
                  <div className="flex items-center gap-2">
                    {getCategoryTag(item.category)}
                    <span className="text-[10px] text-stone-400 font-medium">🕒 {item.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReminderCard;