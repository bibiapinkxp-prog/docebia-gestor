import React, { useState, useEffect, useCallback } from 'react';
import { AutomationService } from '../services/AutomationService';
import { TaskList } from '../components/TaskList';
import { AgendaCalendar } from '../components/AgendaCalendar';
import { NotificationCard } from '../components/NotificationCard';
import { AutomationRules } from '../components/AutomationRules';
import { AutomationLogs } from '../components/AutomationLogs';
import { OperationalTask, CalendarEvent, NotificationItem } from '../types/automation.types';

export function AutomationsPage() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [tasks, setTasks] = useState<OperationalTask[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  
  // Toggles de preferências rápidas de automação
  const [whatsappNotif, setWhatsappNotif] = useState<boolean>(true);
  const [stockNotif, setStockNotif] = useState<boolean>(true);

  // Atualização de estado reativa com os dados dos serviços
  const refreshState = useCallback(() => {
    if (AutomationService?.getNotifications) {
      setNotifications(AutomationService.getNotifications() || []);
    }
    if (AutomationService?.getTasks) {
      setTasks(AutomationService.getTasks() || []);
    }
    if (AutomationService?.getCalendarEvents) {
      setEvents(AutomationService.getCalendarEvents() || []);
    }
  }, []);

  useEffect(() => {
    refreshState();

    // Escuta eventos globais de atualização disparados pelos motores de regras
    window.addEventListener('automations:updated', refreshState);
    return () => {
      window.removeEventListener('automations:updated', refreshState);
    };
  }, [refreshState]);

  const tabs = [
    { id: 1, label: '🔔 Notificações & Regras' },
    { id: 2, label: '📅 Agenda & Tarefas' },
    { id: 3, label: '🗓️ Calendário' },
    { id: 4, label: '📜 Histórico' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F5] p-6 text-stone-800 space-y-6">
      {/* CABEÇALHO DA PÁGINA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-stone-200/80 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-800 tracking-tight">
            Automações do Sistema
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Gerencie avisos automáticos via WhatsApp, rotinas da cozinha e alertas de estoque.
          </p>
        </div>
      </div>

      {/* ABAS DE NAVEGAÇÃO */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
              activeTab === tab.id
                ? 'bg-rose-500 text-white shadow-sm shadow-rose-200'
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* CONTEÚDO DAS ABAS */}
      
      {/* ABA 1: NOTIFICAÇÕES & REGRAS */}
      {activeTab === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NotificationCard 
              title="Notificações de Pedido via WhatsApp" 
              description="Enviar atualizações de status automaticamente para o cliente." 
              enabled={whatsappNotif}
              onToggle={() => setWhatsappNotif((prev) => !prev)}
            />
            <NotificationCard 
              title="Alertas de Estoque Mínimo" 
              description="Avisar a produção quando o estoque de chocolate/leite condensado baixar." 
              enabled={stockNotif}
              onToggle={() => setStockNotif((prev) => !prev)}
            />
          </div>
          <AutomationRules />
        </div>
      )}

      {/* ABA 2: AGENDA & TAREFAS */}
      {activeTab === 2 && (
        <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm animate-fadeIn">
          <TaskList tasks={tasks} />
        </div>
      )}

      {/* ABA 3: CALENDÁRIO DE PRODUÇÃO/ENTREGAS */}
      {activeTab === 3 && (
        <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm animate-fadeIn">
          <AgendaCalendar events={events} />
        </div>
      )}

      {/* ABA 4: HISTÓRICO / AUDITORIA DE LOGS */}
      {activeTab === 4 && (
        <div className="animate-fadeIn">
          <AutomationLogs />
        </div>
      )}
    </div>
  );
}

export const AutomationsView = AutomationsPage;
export default AutomationsPage;