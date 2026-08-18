// -----------------------------------------------------------------------------
// 1. COMPONENTES VISUAIS (UI)
// -----------------------------------------------------------------------------
export { AgendaCalendar } from './components/AgendaCalendar';
export { NotificationCenter } from './components/NotificationCenter';
export { NotificationCard } from './components/NotificationCard';
export { ReminderCard } from './components/ReminderCard';
export { TaskList } from './components/TaskList';

// -----------------------------------------------------------------------------
// 2. HOOKS CUSTOMIZADOS
// -----------------------------------------------------------------------------
export { useAutomations } from './hooks/useAutomations';
export type { UseAutomationsReturn } from './hooks/useAutomations';

// -----------------------------------------------------------------------------
// 3. SERVIÇOS & MOTORES DE AUTOMAÇÃO
// -----------------------------------------------------------------------------
export { AutomationService } from './services/AutomationService';
export { AutomationRuleEngine } from './services/AutomationRuleEngine';
export { NotificationManager } from './services/NotificationManager';
export { AutomationScheduler } from './services/AutomationScheduler';

// -----------------------------------------------------------------------------
// 4. REGRAS DE NEGÓCIO
// -----------------------------------------------------------------------------
export { StockAutomationRules } from './rules/StockAutomationRules';
export { ProductionAutomationRules } from './rules/ProductionAutomationRules';
export { OrderAutomationRules } from './rules/OrderAutomationRules';
export { FinanceAutomationRules } from './rules/FinanceAutomationRules';

// -----------------------------------------------------------------------------
// 5. UTILITÁRIOS & HELPERS
// -----------------------------------------------------------------------------
export { CalendarHelpers } from './utils/calendarHelpers';

// -----------------------------------------------------------------------------
// 6. TIPOS & INTERFACES (Typescript)
// -----------------------------------------------------------------------------
export type {
  AutomationRule,
  AutomationLogEntry,
  OperationalTask,
  CalendarEvent,
  EventCategory,
} from './types/automation.types';

export type { NotificationItem } from './components/NotificationCenter';
export type { ReminderItem } from './components/ReminderCard';
export type { ScheduledTask } from './services/AutomationScheduler';