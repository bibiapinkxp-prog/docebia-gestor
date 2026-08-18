import React, { useState, useEffect } from 'react';
import { StockSettingsService, StockConfig } from '../services/StockSettingsService';

export function StockSettings() {
  const [config, setConfig] = useState<StockConfig>({
    notifyLowStock: true,
    autoDeductOnProduction: true,
    defaultLowStockThresholdPct: 20,
  });

  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setConfig(StockSettingsService.getConfig());
  }, []);

  const handleToggle = (key: keyof StockConfig) => {
    const updated = { ...config, [key]: !config[key] };
    setConfig(updated);
    StockSettingsService.saveConfig(updated);
    triggerToast();
  };

  const handleChangeThreshold = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10) || 0;
    const updated = { ...config, defaultLowStockThresholdPct: val };
    setConfig(updated);
    StockSettingsService.saveConfig(updated);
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
          <h2 className="text-lg font-bold text-stone-800">📦 Regras de Estoque</h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Configure alertas de estoque mínimo e preferências de baixa de insumos.
          </p>
        </div>

        {savedToast && (
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 self-start sm:self-auto animate-pulse">
            ✨ Alterações salvas
          </span>
        )}
      </div>

      <div className="space-y-4">
        {/* Notificar Estoque Baixo */}
        <label className="flex items-center justify-between p-4 border border-stone-200 rounded-xl cursor-pointer hover:bg-stone-50/80 transition-all">
          <div className="space-y-0.5 pr-4">
            <span className="text-xs font-bold text-stone-800 block">Notificar Estoque Baixo</span>
            <span className="text-[11px] text-stone-500">
              Exibir avisos no dashboard quando um ingrediente ou embalagem atingir a quantidade mínima de segurança.
            </span>
          </div>
          <input
            type="checkbox"
            checked={config.notifyLowStock}
            onChange={() => handleToggle('notifyLowStock')}
            className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500 border-stone-300 cursor-pointer"
          />
        </label>

        {/* Baixa Automática na Produção */}
        <label className="flex items-center justify-between p-4 border border-stone-200 rounded-xl cursor-pointer hover:bg-stone-50/80 transition-all">
          <div className="space-y-0.5 pr-4">
            <span className="text-xs font-bold text-stone-800 block">Baixa Automática na Produção</span>
            <span className="text-[11px] text-stone-500">
              Descontar os insumos proporcionalmente do estoque ao confirmar a produção de lotes ou registro de pedidos.
            </span>
          </div>
          <input
            type="checkbox"
            checked={config.autoDeductOnProduction}
            onChange={() => handleToggle('autoDeductOnProduction')}
            className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500 border-stone-300 cursor-pointer"
          />
        </label>

        {/* Alerta de Margem Crítica (%) */}
        <div className="p-4 border border-stone-200 rounded-xl bg-stone-50/40 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-stone-800 block">Margem Padrão de Alerta Crítico</span>
              <span className="text-[11px] text-stone-500">
                Considerar estoque crítico quando o saldo atingir esta porcentagem do estoque ideal.
              </span>
            </div>
            <span className="text-xs font-extrabold bg-stone-200/70 text-stone-700 px-2.5 py-1 rounded-lg">
              {config.defaultLowStockThresholdPct}%
            </span>
          </div>

          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={config.defaultLowStockThresholdPct}
            onChange={handleChangeThreshold}
            className="w-full accent-rose-500 cursor-pointer"
          />

          <div className="flex justify-between text-[10px] text-stone-400 font-medium">
            <span>5% (Mais rigoroso)</span>
            <span>25% (Padrão)</span>
            <span>50% (Antecipado)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StockSettings;