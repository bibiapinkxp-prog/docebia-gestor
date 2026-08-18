import React, { useState, useEffect } from 'react';
import { ThemeService, ThemeMode, AppearanceConfig } from '../services/ThemeService';

interface ThemeOption {
  id: ThemeMode;
  name: string;
  colorClass: string;
  badgeBg: string;
  borderColor: string;
}

export function AppearanceSettings() {
  const [config, setConfig] = useState<AppearanceConfig>({
    theme: 'rose',
    density: 'comfortable',
    compactMode: false,
  });

  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const currentConfig = ThemeService.getThemeConfig();
    setConfig(currentConfig);
  }, []);

  const themes: ThemeOption[] = [
    {
      id: 'rose',
      name: 'Doce Rosa (Padrão)',
      colorClass: 'bg-rose-500',
      badgeBg: 'bg-rose-50/50',
      borderColor: 'border-rose-500',
    },
    {
      id: 'chocolate',
      name: 'Chocolate',
      colorClass: 'bg-amber-800',
      badgeBg: 'bg-amber-900/10',
      borderColor: 'border-amber-800',
    },
    {
      id: 'caramel',
      name: 'Caramelo',
      colorClass: 'bg-amber-500',
      badgeBg: 'bg-amber-500/10',
      borderColor: 'border-amber-500',
    },
    {
      id: 'vanilla',
      name: 'Creme Baunilha',
      colorClass: 'bg-yellow-400',
      badgeBg: 'bg-yellow-400/10',
      borderColor: 'border-yellow-400',
    },
    {
      id: 'pistachio',
      name: 'Pistache',
      colorClass: 'bg-emerald-600',
      badgeBg: 'bg-emerald-600/10',
      borderColor: 'border-emerald-600',
    },
  ];

  const handleSelectTheme = (themeId: ThemeMode) => {
    const updated = { ...config, theme: themeId };
    setConfig(updated);
    ThemeService.saveThemeConfig(updated);
    triggerToast();
  };

  const handleToggleCompact = () => {
    const updated = { ...config, compactMode: !config.compactMode };
    setConfig(updated);
    ThemeService.saveThemeConfig(updated);
    triggerToast();
  };

  const triggerToast = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-800">🎨 Aparência & Tema</h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Personalize as cores de destaque e a densidade das informações da sua interface.
        </p>
      </div>

      {savedToast && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold">
          ✨ Preferências de aparência salvas!
        </div>
      )}

      {/* Seleção de Temas */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-stone-400">
          Paleta de Cores
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {themes.map((item) => {
            const isSelected = config.theme === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handleSelectTheme(item.id)}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border-2 ${
                  isSelected
                    ? `${item.borderColor} ${item.badgeBg} shadow-xs scale-102`
                    : 'border-stone-200 bg-stone-50/30 hover:border-stone-300'
                }`}
              >
                <span className={`w-5 h-5 ${item.colorClass} rounded-full inline-block mb-1.5 shadow-xs`} />
                <p className={`text-xs font-semibold block ${isSelected ? 'text-stone-900' : 'text-stone-600'}`}>
                  {item.name}
                </p>
                {isSelected && (
                  <span className="inline-block mt-1 text-[9px] font-extrabold uppercase text-stone-500">
                    Ativo
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <hr className="border-stone-100" />

      {/* Densidade e Visualização */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-stone-400">
          Ajustes de Layout
        </label>
        
        <div
          onClick={handleToggleCompact}
          className="flex items-center justify-between p-4 border border-stone-200 rounded-xl bg-stone-50/50 cursor-pointer hover:bg-stone-50 transition-all"
        >
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-stone-800">Modo Compacto</h4>
            <p className="text-[11px] text-stone-500">
              Reduz espaçamentos para exibir mais itens nas tabelas de insumos e fichas na mesma tela.
            </p>
          </div>

          <div
            className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 ${
              config.compactMode ? 'bg-stone-800' : 'bg-stone-300'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                config.compactMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppearanceSettings;