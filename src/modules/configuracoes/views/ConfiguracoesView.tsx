import React, { useState } from 'react';

// Importações de todos os componentes de Configurações
import { CompanySettings } from '../components/CompanySettings';
import { FinanceSettings } from '../components/FinanceSettings';
import { StockSettings } from '../components/StockSettings';
import { ProductionSettings } from '../components/ProductionSettings';
import { BackupManager } from '../components/BackupManager';
import { ExportManager } from '../components/ExportManager';
import { ImportManager } from '../components/ImportManager';
import { AuditLog } from '../components/AuditLog';
import { AppearanceSettings } from '../components/AppearanceSettings';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<number>(1);

  const tabs = [
    { id: 1, label: '🏢 Confeitaria' },
    { id: 2, label: '💰 Financeiro' },
    { id: 3, label: '📦 Estoque' },
    { id: 4, label: '👩‍🍳 Produção' },
    { id: 5, label: '💾 Backup & Restauração' },
    { id: 6, label: '📤 Exportação' },
    { id: 7, label: '📥 Importação' },
    { id: 8, label: '📜 Auditoria' },
    { id: 9, label: '🎨 Aparência' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F5] p-4 sm:p-6 text-stone-800">
      {/* Cabeçalho */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-stone-800">Configurações do Sistema</h1>
        <p className="text-xs text-stone-400 mt-1">
          Gerencie os parâmetros da confeitaria, custos de produção, segurança e backups.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* MENU LATERAL / TABS NA ESPAÇAMENTO RESPONSIVO */}
        <div className="bg-white p-2.5 sm:p-3 rounded-2xl border border-stone-200/60 shadow-sm space-y-1 h-fit flex lg:flex-col overflow-x-auto lg:overflow-x-visible no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all ${
                  isActive
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ÁREA DE CONTEÚDO */}
        <div className="lg:col-span-3 space-y-6">
          {activeTab === 1 && <CompanySettings />}
          {activeTab === 2 && <FinanceSettings />}
          {activeTab === 3 && <StockSettings />}
          {activeTab === 4 && <ProductionSettings />}
          {activeTab === 5 && <BackupManager />}
          {activeTab === 6 && <ExportManager />}
          {activeTab === 7 && <ImportManager />}
          {activeTab === 8 && <AuditLog />}
          {activeTab === 9 && <AppearanceSettings />}
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;