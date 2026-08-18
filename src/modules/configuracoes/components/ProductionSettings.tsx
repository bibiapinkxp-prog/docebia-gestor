import React, { useState, useEffect } from 'react';

export interface ProductionConfig {
  laborCostPerHour: number;
  fixedOverheadPct: number;
  ingredientLossMarginPct: number;
  defaultPreparationTimeMin: number;
}

const PRODUCTION_CONFIG_KEY = '@app_production_config_v1';

export function ProductionSettings() {
  const [config, setConfig] = useState<ProductionConfig>({
    laborCostPerHour: 20.0,
    fixedOverheadPct: 15.0,
    ingredientLossMarginPct: 5.0,
    defaultPreparationTimeMin: 60,
  });

  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(PRODUCTION_CONFIG_KEY);
      if (stored) setConfig(JSON.parse(stored));
    } catch {
      // Usa padrões se houver falha na leitura
    }
  }, []);

  const handleChange = (field: keyof ProductionConfig, value: number) => {
    const updated = { ...config, [field]: value };
    setConfig(updated);
    localStorage.setItem(PRODUCTION_CONFIG_KEY, JSON.stringify(updated));
    triggerToast();
  };

  const triggerToast = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-stone-800">👩‍🍳 Regras de Produção & Mão de Obra</h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Defina taxas operacionais e custos indiretos para precisão no cálculo das Fichas Técnicas.
          </p>
        </div>

        {savedToast && (
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 self-start sm:self-auto animate-pulse">
            ✨ Salvo com sucesso
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Custo/Hora Mão de Obra */}
        <div className="p-4 border border-stone-200 rounded-xl space-y-2 bg-stone-50/30">
          <label className="text-xs font-bold text-stone-800 block">
            Custo Base por Hora de Mão de Obra (R$)
          </label>
          <p className="text-[11px] text-stone-500">
            Usado para calcular o custo do seu tempo na preparação das receitas.
          </p>
          <input
            type="number"
            step="0.50"
            min="0"
            value={config.laborCostPerHour}
            onChange={(e) => handleChange('laborCostPerHour', parseFloat(e.target.value) || 0)}
            className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-white font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
          />
        </div>

        {/* Custos Indiretos (Gás, Energia, Limpeza) */}
        <div className="p-4 border border-stone-200 rounded-xl space-y-2 bg-stone-50/30">
          <label className="text-xs font-bold text-stone-800 block">
            Taxa de Custos Indiretos / Rateio (%)
          </label>
          <p className="text-[11px] text-stone-500">
            Porcentagem sobre insumos para cobrir gás, energia, água e desgaste de equipamentos.
          </p>
          <input
            type="number"
            step="1"
            min="0"
            max="100"
            value={config.fixedOverheadPct}
            onChange={(e) => handleChange('fixedOverheadPct', parseFloat(e.target.value) || 0)}
            className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-white font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
          />
        </div>

        {/* Margem de Perda / Desperdício */}
        <div className="p-4 border border-stone-200 rounded-xl space-y-2 bg-stone-50/30">
          <label className="text-xs font-bold text-stone-800 block">
            Margem Padrão de Desperdício (%)
          </label>
          <p className="text-[11px] text-stone-500">
            Tolerância para sobras em raspagem de panelas, raspas de chocolate e raspa de massa.
          </p>
          <input
            type="number"
            step="0.5"
            min="0"
            max="30"
            value={config.ingredientLossMarginPct}
            onChange={(e) => handleChange('ingredientLossMarginPct', parseFloat(e.target.value) || 0)}
            className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-white font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
          />
        </div>

        {/* Tempo Padrão de Preparação */}
        <div className="p-4 border border-stone-200 rounded-xl space-y-2 bg-stone-50/30">
          <label className="text-xs font-bold text-stone-800 block">
            Tempo Padrão de Preparo (Minutos)
          </label>
          <p className="text-[11px] text-stone-500">
            Estimativa inicial atribuída a novas receitas quando não especificada.
          </p>
          <input
            type="number"
            step="5"
            min="5"
            value={config.defaultPreparationTimeMin}
            onChange={(e) => handleChange('defaultPreparationTimeMin', parseInt(e.target.value, 10) || 0)}
            className="w-full text-xs p-2.5 rounded-xl border border-stone-200 bg-white font-medium focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
          />
        </div>
      </div>
    </div>
  );
}

export default ProductionSettings;