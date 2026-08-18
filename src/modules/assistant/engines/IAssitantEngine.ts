import { Suggestion } from '../types/assistant.types';

export interface IAssistantEngine {
  generateSuggestions(): Promise<Suggestion[]> | Suggestion[];
}