import React, { useState, useCallback, useMemo } from 'react';
import { financialService } from '../services/FinancialService';
import { useFinancialEvents } from '../hooks/useFinancialEvents';

// Imports de Componentes da Dashboard e Tabelas
import FinancialDashboard from "../components/FinancialDashboard";
import { AccountsReceivableTable, AccountsPayableTable } from '../components/AccountsReceivableTable';
import { FinancialEntryForm } from '../components/FinancialEntryForm';
import { DRECard } from '../components/DRECard';
import { ExpenseCategoryCard } from '../components/ExpenseCategoryCard';
import { RevenueCategoryCard } from '../components/RevenueCategoryCard';
import { FinancialSidebar } from '../components/FinancialSidebar';
import { FinancialFilters } from '../components/FinancialFilters';
import { PaymentModal } from '../components/PaymentModal';
import { CashFlowCard } from "../components/CashFlowCard";

// Ícones UI
import { 
  LayoutDashboard, 
  Wallet, 
  ArrowDownLeft, 
  ArrowUpRight, 
  PlusCircle, 
  PieChart, 
  Tags 
} from 'lucide-react';

export function FinancialPage() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [, setTick] = useState(0);

  // Estados de Filtro
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Estado do Modal de Pagamento / Baixa
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    entryId?: string;
    description?: string;
    amount?: number;
  }>({ isOpen: false });

  // Recarrega os dados quando ocorrem eventos no EventBus
  const refreshData = useCallback(() => {
    setTick((t) => t + 1);
  }, []);

  useFinancialEvents(refreshData);

  // Busca dados atualizados do serviço
  const rawEntries = useMemo(() => financialService.getEntries(), [refreshData]);
  const cashFlow = useMemo(() => financialService.calculateCashFlow(), [refreshData]);
  const dre = useMemo(() => financialService.generateDRE(), [refreshData]);

  // Filtro dinâmico dos lançamentos
  const filteredEntries = useMemo(() => {
    return rawEntries.filter((item) => {
      const matchSearch =
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.entityName && item.entityName.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchCategory =
        selectedCategory === 'all' || item.category.toUpperCase() === selectedCategory.toUpperCase();

      const matchStatus =
        selectedStatus === 'all' || item.status.toUpperCase() === selectedStatus.toUpperCase();

      return matchSearch && matchCategory && matchStatus;
    });
  }, [rawEntries, searchTerm, selectedCategory, selectedStatus]);

  // Handlers de Ação
  const handleOpenPaymentModal = (id: string) => {
    const entry = rawEntries.find((e) => e.id === id);
    if (!entry) return;

    setModalState({
      isOpen: true,
      entryId: entry.id,
      description: entry.description,
      amount: itemAmount(entry),
    });
  };

  const itemAmount = (entry: any) => entry.amount || entry.grossAmount || 0;

  const handleConfirmPayment = ({ method, date }: { method: string; date: string }) => {
    if (modalState.entryId) {
      financialService.markAsPaid(modalState.entryId, method, date);
      refreshData();
    }
  };

  const tabs = [
    { id: 1, label: 'Visão Geral', icon: LayoutDashboard },
    { id: 2, label: 'Fluxo de Caixa', icon: Wallet },
    { id: 3, label: 'Contas a Receber', icon: ArrowDownLeft },
    { id: 4, label: 'Contas a Pagar', icon: ArrowUpRight },
    { id: 5, label: 'Lançamentos', icon: PlusCircle },
    { id: 6, label: 'DRE', icon: PieChart },
    { id: 7, label: 'Categorias', icon: Tags },
  ];

  return (
    <div className="flex h-full w-full bg-stone-100 text-stone-800 min-h-screen">
      <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-5">
        
        {/* Cabeçalho da Página */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <h1 className="text-xl font-black text-stone-900 tracking-tight">Módulo Financeiro</h1>
            <p className="text-xs font-semibold text-stone-500">
              Gestão de caixa, contas a pagar/receber e DRE integrada
            </p>
          </div>
        </header>

        {/* Bar de Abas / Navegação */}
        <div className="flex border-b border-stone-200 gap-1 overflow-x-auto pb-0.5 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 font-bold text-xs rounded-t-xl transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-b-2 border-rose-500 text-rose-600 bg-white shadow-2xs'
                    : 'text-stone-500 hover:text-stone-800 hover:bg-stone-200/50'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-rose-500' : 'text-stone-400'} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filtros para Abas de Listagem/Tabelas */}
        {[1, 3, 4].includes(activeTab) && (
          <FinancialFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
          />
        )}

        {/* Conteúdo Dinâmico conforme a Aba Ativa */}
        <main className="space-y-4">
          {activeTab === 1 && (
            <FinancialDashboard entries={filteredEntries} cashFlow={cashFlow} dre={dre} />
          )}

          {activeTab === 2 && (
            <CashFlowCard cashFlow={cashFlow} entries={filteredEntries} />
          )}

          {activeTab === 3 && (
            <AccountsReceivableTable
              entries={filteredEntries}
              onMarkAsPaid={handleOpenPaymentModal}
            />
          )}

          {activeTab === 4 && (
            <AccountsPayableTable
              entries={filteredEntries}
              onMarkAsPaid={handleOpenPaymentModal}
            />
          )}

          {activeTab === 5 && (
            <FinancialEntryForm onSuccess={refreshData} />
          )}

          {activeTab === 6 && (
            <DRECard dre={dre} />
          )}

          {activeTab === 7 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ExpenseCategoryCard />
              <RevenueCategoryCard />
            </div>
          )}
        </main>
      </div>

      {/* Lateral Fixa de Resumo para telas amplas */}
      <FinancialSidebar entries={rawEntries} cashFlow={cashFlow} dre={dre} />

      {/* Modal de Confirmação de Baixa / Pagamento */}
      <PaymentModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false })}
        entryTitle={modalState.description}
        amount={modalState.amount}
        onConfirm={handleConfirmPayment}
      />
    </div>
  );
}

export const FinancialView = FinancialPage;
export default FinancialPage;