import { Transaction, Account, FinancialSummary, DREStatement } from '../types';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(amount || 0);
};

export const calculateSummary = (
  transactions: Transaction[],
  accounts: Account[]
): FinancialSummary => {
  const receitasRealizadas = transactions
    .filter((t) => t.type === 'income' && t.status === 'paid')
    .reduce((acc, t) => acc + t.netAmount, 0);

  const faturamentoBruto = transactions
    .filter((t) => t.type === 'income' && t.status === 'paid')
    .reduce((acc, t) => acc + t.grossAmount, 0);

  const despesasRealizadas = transactions
    .filter((t) => t.type === 'expense' && t.status === 'paid')
    .reduce((acc, t) => acc + t.netAmount, 0);

  const contasAPagar = transactions
    .filter((t) => t.type === 'expense' && (t.status === 'pending' || t.status === 'overdue'))
    .reduce((acc, t) => acc + t.netAmount, 0);

  const contasAReceber = transactions
    .filter((t) => t.type === 'income' && (t.status === 'pending' || t.status === 'overdue'))
    .reduce((acc, t) => acc + t.netAmount, 0);

  const saldoDisponivel = accounts
    .filter((a) => a.status === 'active')
    .reduce((acc, a) => acc + a.currentBalance, 0);

  const lucroLiquido = receitasRealizadas - despesasRealizadas;
  const margemLucro = receitasRealizadas > 0 ? (lucroLiquido / receitasRealizadas) * 100 : 0;

  return {
    faturamento: faturamentoBruto,
    receitas: receitasRealizadas,
    despesas: despesasRealizadas,
    lucroLiquido,
    contasAPagar,
    contasAReceber,
    saldoDisponivel,
    margemLucro,
  };
};

export const calculateDRE = (
  transactions: Transaction[],
  estimatedCPVPercentage = 0.35
): DREStatement => {
  const incomesPaid = transactions.filter((t) => t.type === 'income' && t.status === 'paid');
  const expensesPaid = transactions.filter((t) => t.type === 'expense' && t.status === 'paid');

  const receitaBruta = incomesPaid.reduce((acc, t) => acc + t.grossAmount, 0);
  const descontos = incomesPaid.reduce((acc, t) => acc + t.discount, 0);
  const taxas = incomesPaid.reduce((acc, t) => acc + t.feeAmount, 0);
  const receitaLiquida = receitaBruta - descontos - taxas;

  // CPV estimado com base nas fichas técnicas ou no histórico de ingredientes e embalagens
  const custoProdutosVendidos = expensesPaid
    .filter((e) => ['Ingredientes', 'Embalagens'].includes(e.category))
    .reduce((acc, e) => acc + e.netAmount, 0) || (receitaLiquida * estimatedCPVPercentage);

  const lucroBruto = receitaLiquida - custoProdutosVendidos;

  const despesasOperacionais = expensesPaid
    .filter((e) => !['Ingredientes', 'Embalagens'].includes(e.category))
    .reduce((acc, e) => acc + e.netAmount, 0);

  const lucroOperacional = lucroBruto - despesasOperacionais;
  const outrasDespesas = 0;
  const lucroLiquido = lucroOperacional - outrasDespesas;

  return {
    receitaBruta,
    descontos,
    taxas,
    receitaLiquida,
    custoProdutosVendidos,
    lucroBruto,
    despesasOperacionais,
    lucroOperacional,
    outrasDespesas,
    lucroLiquido,
  };
};