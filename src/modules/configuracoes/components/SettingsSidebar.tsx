import React from 'react';

export type SettingsTab = 
  | 'company' 
  | 'finance' 
  | 'categories_payments'
  | 'stock_production' 
  | 'appearance' 
  | 'backup' 
  | 'audit';

interface SettingsSidebarProps {
  activeTab: SettingsTab;
  onSelectTab: (tab: SettingsTab) => void;
}

export function SettingsSidebar({ activeTab, onSelectTab }: SettingsSidebarProps) {
  const menuItems: { id: SettingsTab; label: string; icon: string }[] = [
    { id: 'company', label: 'Empresa & Perfil', icon: '🏪' },
    { id: 'finance', label: 'Financeiro & iFood', icon: '💰' },
    { id: 'categories_payments', label: 'Categorias & Pagamentos', icon: '🏷️' },
    { id: 'stock_production', label: 'Estoque & Produção', icon: '📦' },
    { id: 'appearance', label: 'Aparência', icon: '🎨' },
    { id: 'backup', label: 'Backup & Dados', icon: '💾' },
    { id: 'audit', label: 'Histórico / Log', icon: '📜' },
  ];

  return (
    <aside className="w-full md:w-64 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm space-y-1 h-fit">
      <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-stone-400">
        Menu de Configurações
      </div>
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-rose-50 text-rose-600 border border-rose-200/60 shadow-sm'
                  : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900 border border-transparent'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default SettingsSidebar;