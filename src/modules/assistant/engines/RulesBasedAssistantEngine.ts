import { IAssistantEngine } from './IAssistantEngine';
import { Suggestion } from '../types/assistant.types';
import { runStockRules } from '../rules/StockRules';
import { runOrderRules } from '../rules/OrderRules';
import { runFinanceRules } from '../rules/FinanceRules';
import { aggregateSuggestions } from '../utils/assistantAggregator';

export class RuleBasedAssistantEngine implements IAssistantEngine {
  public generateSuggestions(): Suggestion[] {
    // Executa todas as regras de forma desacoplada
    const rawSuggestions: Suggestion[] = [
      ...runStockRules(),
      ...runOrderRules(),
      ...runFinanceRules(),
      // Adicionar aqui as chamadas das demais regras (Production, Pricing, Customers, Sales, etc.)
    ];

    // Ordena por prioridade (CRITICAL > HIGH > MEDIUM > LOW > INFO)
    const priorityWeight = { CRITICAL: 5, HIGH: 4, MEDIUM: 3, LOW: 2, INFO: 1 };
    
    const sorted = rawSuggestions.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);

    // Aplica regras de agrupamento para poluição visual zero
    return aggregateSuggestions(sorted);
  }
}
export { RuleBasedAssistantEngine as RulesBasedAssistantEngine };
export default RuleBasedAssistantEngine;