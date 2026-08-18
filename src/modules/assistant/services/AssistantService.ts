import { IAssistantEngine } from '../engines/IAssistantEngine';
import { RulesBasedAssistantEngine } from '../engines/RulesBasedAssistantEngine';
import { Suggestion, SuggestionHistoryEntry } from '../types/assistant.types';
import * as EventBusModule from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';

class AssistantServiceImpl {
  private engine: IAssistantEngine;
  private cachedSuggestions: Suggestion[] = [];
  private history: SuggestionHistoryEntry[] = [];
  private dismissedIds: Set<string> = new Set();
  private resolvedIds: Set<string> = new Set();

  constructor(engine?: IAssistantEngine) {
    // Inicializa com o motor baseado em regras por padrão
    this.engine = engine || new RulesBasedAssistantEngine();
    this.initEvents();
  }

  /**
   * Permite alterar o motor em tempo de execução (Ex: Mudar para AIAssistantEngine)
   */
  public setEngine(engine: IAssistantEngine) {
    this.engine = engine;
    this.refresh();
  }

  public getSuggestions(): Suggestion[] {
    if (this.cachedSuggestions.length === 0) {
      this.refresh();
    }
    return this.cachedSuggestions.filter(
      (s) => !this.dismissedIds.has(s.id) && !this.resolvedIds.has(s.id)
    );
  }

  public refresh(): Suggestion[] {
    const raw = this.engine.generateSuggestions() as Suggestion[];
    this.cachedSuggestions = raw;
    return this.getSuggestions();
  }

  public resolveSuggestion(id: string, reason?: string) {
    this.resolvedIds.add(id);
    this.addHistory(id, 'RESOLVED', reason);
    this.notifyUpdate();
  }

  public dismissSuggestion(id: string, reason?: string) {
    this.dismissedIds.add(id);
    this.addHistory(id, 'DISMISSED', reason);
    this.notifyUpdate();
  }

  public getHistory(): SuggestionHistoryEntry[] {
    return this.history;
  }

  private addHistory(suggestionId: string, action: 'CREATED' | 'RESOLVED' | 'DISMISSED', reason?: string) {
    this.history.push({
      id: `hist-${Date.now()}-${Math.random()}`,
      suggestionId,
      action,
      timestamp: new Date().toISOString(),
      reason
    });
  }

  private initEvents() {
    const bus = (EventBusModule as any).EventBus || (EventBusModule as any).default || EventBusModule;

    const subscribe = (eventType: string, callback: () => void) => {
      if (typeof bus?.on === 'function') return bus.on(eventType, callback);
      if (typeof bus?.subscribe === 'function') return bus.subscribe(eventType, callback);
    };

    const handleEvent = () => {
      this.refresh();
    };

    // Escuta todos os eventos do sistema e atualiza o motor
    const eventsToListen = [
      (EventTypes as any)?.STOCK_UPDATED || 'STOCK_UPDATED',
      (EventTypes as any)?.ORDER_CREATED || 'ORDER_CREATED',
      (EventTypes as any)?.ORDER_COMPLETED || 'ORDER_COMPLETED',
      (EventTypes as any)?.PURCHASE_COMPLETED || 'PURCHASE_COMPLETED',
      (EventTypes as any)?.PRODUCTION_COMPLETED || 'PRODUCTION_COMPLETED',
      (EventTypes as any)?.FINANCIAL_BALANCE_UPDATED || 'FINANCIAL_BALANCE_UPDATED',
      (EventTypes as any)?.PRICE_UPDATED || 'PRICE_UPDATED'
    ];

    eventsToListen.forEach((event) => subscribe(event, handleEvent));
  }

  private notifyUpdate() {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('assistant:update'));
    }
  }
}

export const AssistantService = new AssistantServiceImpl();
export default AssistantService;