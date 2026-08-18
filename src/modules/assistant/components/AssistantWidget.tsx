import React, { useState, useEffect } from 'react';
import { AssistantService } from '../services/AssistantService';
import { Suggestion, SuggestionPriority } from '../types/assistant.types';
import { DashboardCard } from '../../dashboard/components/DashboardCard';

const priorityColors: Record<SuggestionPriority, { bg: string; text: string; badge: string }> = {
  CRITICAL: { bg: 'bg-rose-50 border-rose-200', text: 'text-rose-800', badge: 'bg-rose-500 text-white' },
  HIGH: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800', badge: 'bg-amber-500 text-white' },
  MEDIUM: { bg: 'bg-sky-50 border-sky-200', text: 'text-sky-800', badge: 'bg-sky-500 text-white' },
  LOW: { bg: 'bg-stone-50 border-stone-200', text: 'text-stone-700', badge: 'bg-stone-400 text-white' },
  INFO: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800', badge: 'bg-emerald-500 text-white' }
};

export function AssistantWidget() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const loadSuggestions = () => {
    setSuggestions(AssistantService.getSuggestions().slice(0, 3)); // Pega as 3 mais prioritárias
  };

  useEffect(() => {
    loadSuggestions();
    window.addEventListener('assistant:update', loadSuggestions);
    return () => window.removeEventListener('assistant:update', loadSuggestions);
  }, []);

  return (
    <DashboardCard title="Sugestões Inteligentes" icon="💡" subtitle="Recomendações automáticas do sistema">
      {suggestions.length === 0 ? (
        <p className="text-xs text-stone-400 py-3">Sua confeitaria está operando perfeitamente! Nenhuma recomendação no momento. 🎉</p>
      ) : (
        <div className="space-y-3">
          {suggestions.map((item) => {
            const style = priorityColors[item.priority];
            return (
              <div key={item.id} className={`p-3 border rounded-xl flex flex-col justify-between ${style.bg} transition-all`}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                    {item.priority}
                  </span>
                  <span className="text-[10px] text-stone-400 font-semibold">{item.category}</span>
                </div>
                <h4 className={`text-xs font-bold ${style.text}`}>{item.title}</h4>
                <p className="text-[11px] text-stone-600 mt-1">{item.description}</p>
                
                <div className="mt-3 flex gap-2 justify-end">
                  <button
                    onClick={() => AssistantService.dismissSuggestion(item.id, 'Dispensado pelo usuário')}
                    className="px-2.5 py-1 text-[10px] font-semibold text-stone-500 hover:text-stone-700 transition-colors"
                  >
                    Ignorar
                  </button>
                  {item.actionButton && (
                    <a
                      href={item.actionButton.href}
                      onClick={() => AssistantService.resolveSuggestion(item.id, 'Ação executada pelo usuário')}
                      className="px-3 py-1 bg-stone-800 hover:bg-stone-900 text-white text-[10px] font-bold rounded-lg transition-all"
                    >
                      {item.actionButton.label} →
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardCard>
  );
}

export default AssistantWidget;