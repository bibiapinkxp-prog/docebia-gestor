import React from 'react';
import { AutomationRule } from '../types/automation.types';

interface Props {
  rules: AutomationRule[];
  onToggleRule: (ruleId: string) => void;
}

export function AutomationRules({ rules, onToggleRule }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
      <div>
        <h3 className="text-base font-bold text-stone-800">⚡ Regras de Automação Ativas</h3>
        <p className="text-xs text-stone-500 mt-0.5">
          Ative ou desative fluxos automáticos de integração entre os módulos.
        </p>
      </div>

      <div className="space-y-3">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="p-4 border border-stone-200 rounded-xl bg-stone-50/40 hover:bg-stone-50 transition-all flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-800">{rule.title}</span>
                <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                  {rule.trigger}
                </span>
              </div>
              <p className="text-xs text-stone-500">{rule.description}</p>

              <div className="flex flex-wrap gap-1 mt-2">
                {rule.actions.map((act, i) => (
                  <span key={i} className="text-[10px] bg-stone-200/60 text-stone-700 px-2 py-0.5 rounded">
                    {act}
                  </span>
                ))}
              </div>
            </div>

            <div
              onClick={() => onToggleRule(rule.id)}
              className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 cursor-pointer shrink-0 ${
                rule.enabled ? 'bg-rose-500' : 'bg-stone-300'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                  rule.enabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}