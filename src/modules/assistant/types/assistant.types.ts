export type SuggestionPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

export type SuggestionCategory = 
  | 'STOCK' 
  | 'PRODUCTION' 
  | 'ORDERS' 
  | 'FINANCE' 
  | 'PRICING' 
  | 'CUSTOMERS' 
  | 'SALES' 
  | 'DASHBOARD' 
  | 'SYSTEM';

export type SuggestionStatus = 'PENDING' | 'RESOLVED' | 'DISMISSED';

export interface ActionButton {
  label: string;
  href?: string;
  onClickAction?: string; // Identificador da ação
  payload?: any;
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  reason: string;
  priority: SuggestionPriority;
  category: SuggestionCategory;
  createdAt: string;
  origin: string; // Ex: 'StockRules:minimumQuantity'
  status: SuggestionStatus;
  recommendedAction: string;
  actionButton?: ActionButton;
}

export interface SuggestionHistoryEntry {
  id: string;
  suggestionId: string;
  action: 'CREATED' | 'RESOLVED' | 'DISMISSED';
  timestamp: string;
  reason?: string;
}

export interface AssistantFilterOptions {
  category?: SuggestionCategory | 'ALL';
  priority?: SuggestionPriority | 'ALL';
  status?: SuggestionStatus | 'ALL';
  search?: string;
}