export interface AutomationRule {
  id: string;
  name: string;
  active: boolean;
  trigger: string;
  action: string;
}

export class AutomationServiceImpl {
  private storageKey = 'docebia_automations';

  getAutomations(): AutomationRule[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveAutomations(rules: AutomationRule[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(rules));
  }
}

export const AutomationService = new AutomationServiceImpl();