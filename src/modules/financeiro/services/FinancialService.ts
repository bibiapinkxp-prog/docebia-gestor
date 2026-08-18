import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { Transaction, Account, AccountTransfer, FinancialCategory, FinancialSummary } from '../types';

const DEFAULT_ACCOUNTS: Account[] = [
  { id: 'acc_1', name: 'Caixa Físico', type: 'cash', initialBalance: 150, currentBalance: 150, status: 'active' },
  { id: 'acc_2', name: 'Banco Itaú / PJ', type: 'bank', initialBalance: 1200, currentBalance: 1200, status: 'active' },
  { id: 'acc_3', name: 'Mercado Pago', type: 'digital_wallet', initialBalance: 450, currentBalance: 450, status: 'active' },
];

const DEFAULT_CATEGORIES: FinancialCategory[] = [
  { id: 'cat_1', name: 'Venda de produtos', type: 'income', isSystem: true, status: 'active' },
  { id: 'cat_2', name: 'Encomendas', type: 'income', isSystem: true, status: 'active' },
  { id: 'cat_3', name: 'iFood', type: 'income', isSystem: true, status: 'active' },
  { id: 'cat_4', name: 'Ingredientes', type: 'expense', isSystem: true, status: 'active' },
  { id: 'cat_5', name: 'Embalagens', type: 'expense', isSystem: true, status: 'active' },
  { id: 'cat_6', name: 'Operacionais (Água/Luz/Gás)', type: 'expense', isSystem: true, status: 'active' },
  { id: 'cat_7', name: 'Marketing & Divulgação', type: 'expense', isSystem: true, status: 'active' },
];

export class FinancialServiceSingleton {
  public getAccounts(): Account[] {
    return storageService.get<Account[]>(STORAGE_KEYS.FINANCIAL_ACCOUNTS, DEFAULT_ACCOUNTS);
  }

  public getCategories(): FinancialCategory[] {
    return storageService.get<FinancialCategory[]>(STORAGE_KEYS.FINANCIAL_CATEGORIES, DEFAULT_CATEGORIES);
  }

  public getTransactions(): Transaction[] {
    return storageService.get<Transaction[]>(STORAGE_KEYS.FINANCIAL_TRANSACTIONS, []);
  }

  public getTransfers(): AccountTransfer[] {
    return storageService.get<AccountTransfer[]>(STORAGE_KEYS.FINANCIAL_TRANSFERS, []);
  }

  /**
   * Resumo Financeiro com Cálculos Consolidados
   */
  public getSummary(): FinancialSummary {
    const transactions = this.getTransactions();
    const accounts = this.getAccounts();

    const totalBalance = accounts.reduce((acc, a) => acc + (a.status === 'active' ? a.currentBalance : 0), 0);

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t) => {
      if (t.status === 'paid') {
        if (t.type === 'income') totalIncome += Number(t.netAmount || 0);
        if (t.type === 'expense') totalExpense += Number(t.netAmount || 0);
      }
    });

    return {
      totalBalance,
      totalIncome,
      totalExpense,
      netProfit: totalIncome - totalExpense,
    };
  }

  /**
   * Prevenção Rigorosa contra Duplicidade & Recálculo Automático de Saldo
   */
  public addOrUpdateTransaction(transaction: Omit<Transaction, 'id'> & { id?: string }): Transaction {
    const transactions = this.getTransactions();
    let existingIndex = -1;

    if (transaction.referenceId) {
      existingIndex = transactions.findIndex((t) => t.referenceId === transaction.referenceId);
    } else if (transaction.id) {
      existingIndex = transactions.findIndex((t) => t.id === transaction.id);
    }

    const netAmount =
      Number(transaction.grossAmount || 0) -
      Number(transaction.discount || 0) -
      Number(transaction.feeAmount || 0);

    const fullTransaction: Transaction = {
      ...transaction,
      id: existingIndex >= 0 ? transactions[existingIndex].id : (transaction.id || `tx_${Date.now()}`),
      netAmount,
    };

    if (existingIndex >= 0) {
      const oldTx = transactions[existingIndex];
      if (oldTx.status === 'paid') {
        this.updateAccountBalance(oldTx.accountId, oldTx.netAmount, oldTx.type, true);
      }
      transactions[existingIndex] = fullTransaction;
    } else {
      transactions.unshift(fullTransaction);
    }

    if (fullTransaction.status === 'paid') {
      this.updateAccountBalance(fullTransaction.accountId, fullTransaction.netAmount, fullTransaction.type, false);
    }

    storageService.set(STORAGE_KEYS.FINANCIAL_TRANSACTIONS, transactions);
    eventBus.publish(EventTypes.FINANCIAL_TRANSACTION_CREATED, fullTransaction);

    return fullTransaction;
  }

  private updateAccountBalance(
    accountId: string,
    amount: number,
    type: 'income' | 'expense' | 'transfer',
    isReversal = false
  ) {
    const accounts = this.getAccounts();
    const index = accounts.findIndex((a) => a.id === accountId);
    if (index === -1) return;

    let delta = amount;
    if (type === 'expense') delta = -amount;
    if (isReversal) delta = -delta;

    accounts[index].currentBalance += delta;
    storageService.set(STORAGE_KEYS.FINANCIAL_ACCOUNTS, accounts);
  }

  public executeTransfer(
    fromAccountId: string,
    toAccountId: string,
    amount: number,
    description: string
  ): boolean {
    const accounts = this.getAccounts();
    const fromAccount = accounts.find((a) => a.id === fromAccountId);
    const toAccount = accounts.find((a) => a.id === toAccountId);

    if (!fromAccount || !toAccount || fromAccount.currentBalance < amount) {
      return false;
    }

    fromAccount.currentBalance -= amount;
    toAccount.currentBalance += amount;

    const transfers = this.getTransfers();
    const newTransfer: AccountTransfer = {
      id: `tr_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      fromAccountId,
      toAccountId,
      amount,
      description,
    };

    transfers.unshift(newTransfer);

    storageService.set(STORAGE_KEYS.FINANCIAL_ACCOUNTS, accounts);
    storageService.set(STORAGE_KEYS.FINANCIAL_TRANSFERS, transfers);

    eventBus.publish(EventTypes.FINANCIAL_TRANSFER_CREATED, newTransfer);
    return true;
  }

  public registerOrderPayment(
    orderId: string,
    grossAmount: number,
    paymentMethod: string,
    clientName?: string
  ) {
    return this.addOrUpdateTransaction({
      date: new Date().toISOString().split('T')[0],
      type: 'income',
      description: `Venda - Pedido #${orderId}`,
      category: 'Venda de produtos',
      grossAmount,
      discount: 0,
      feeAmount: paymentMethod === 'iFood' ? grossAmount * 0.12 : 0,
      netAmount: 0,
      accountId: 'acc_2',
      paymentMethod,
      status: 'paid',
      origin: 'order',
      referenceId: `order_${orderId}`,
      clientOrSupplier: clientName || 'Cliente Balcão',
    });
  }

  public registerPurchaseExpense(
    purchaseId: string,
    supplierName: string,
    amount: number,
    category: string
  ) {
    return this.addOrUpdateTransaction({
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
      description: `Compra Insumos #${purchaseId}`,
      category: category || 'Ingredientes',
      grossAmount: amount,
      discount: 0,
      feeAmount: 0,
      netAmount: amount,
      accountId: 'acc_2',
      paymentMethod: 'Pix',
      status: 'paid',
      origin: 'purchase',
      referenceId: `purchase_${purchaseId}`,
      clientOrSupplier: supplierName,
    });
  }
}

export const financialService = new FinancialServiceSingleton();
export const FinancialService = financialService;