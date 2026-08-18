export type EventCategory = 'ORDER' | 'STOCK' | 'FINANCIAL' | 'PRODUCTION' | 'SYSTEM';

export interface AutomationLogEntry {
  id: string;
  timestamp: string;
  category: EventCategory;
  message: string;
  status: 'success' | 'warning' | 'error' | 'info';
}

export interface AutomationRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category?: EventCategory;
  trigger?: string;
  action?: string;
}

export interface ProductionSuggestion {
  id: string;
  productName: string;
  quantityToProduce: number;
  reason: string;
  priority: 'low' | 'medium' | 'high';
}

export interface ShoppingSuggestion {
  id: string;
  itemName: string;
  quantityToBuy: number;
  unit: string;
  estimatedCost?: number;
  urgency: 'low' | 'medium' | 'high';
}

export type CalendarEventType = 'ORDER_DELIVERY' | 'PRODUCTION_SCHEDULE' | 'STOCK_REPLENISHMENT' | 'REMINDER' | 'delivery' | 'production' | 'reminder';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string | Date;
  type?: CalendarEventType;
  description?: string;
  time?: string;
  details?: string;
  moduleUrl?: string;
}

export interface OperationalTask {
  id: string;
  title: string;
  dueDate: string | Date;
  completed: boolean;
  priority?: 'low' | 'medium' | 'high';
  category?: string;
  actionUrl?: string;
}