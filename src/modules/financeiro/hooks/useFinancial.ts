import { useState, useEffect, useCallback } from 'react';
import { Transaction, Account, FinancialCategory, FinancialPeriod } from '../types';
import { financialService } from '../services/FinancialService';
import { calculateSummary, calculateDRE } from '../utils/financialCalculations';

export function useFinancial() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<FinancialCategory[]>([]);
  const [period, setPeriod] = useState<FinancialPeriod>('thisMonth');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAccount, setSelectedAccount] = useState<string>('all');

  const refreshData = useCallback(() => {
    setTransactions(financialService.getTransactions());
    setAccounts(financialService.getAccounts());
    setCategories(financialService.getCategories());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Filtragem por Período e Critérios
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (t.clientOrSupplier && t.clientOrSupplier.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesAccount = selectedAccount === 'all' || t.accountId === selectedAccount;

    return matchesSearch && matchesCategory && matchesAccount;
  });

  const summary = calculateSummary(filteredTransactions, accounts);
  const dre = calculateDRE(filteredTransactions);

  const saveTransaction = (txData: Partial<Transaction>) => {
    financialService.addOrUpdateTransaction(txData as any);
    refreshData();
  };

  const transferFunds = (from: string, to: string, amount: number, desc: string) => {
    const success = financialService.executeTransfer(from, to, amount, desc);
    if (success) refreshData();
    return success;
  };

  return {
    transactions: filteredTransactions,
    accounts,
    categories,
    summary,
    dre,
    period,
    setPeriod,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedAccount,
    setSelectedAccount,
    saveTransaction,
    transferFunds,
    refreshData,
  };
}