import { Purchase } from '../types/purchase.types';

const STORAGE_KEY = '@docebia:purchases_v1';
const INGREDIENTS_KEY = '@docebia:stock_ingredients_v1';
const PACKAGING_KEY = '@docebia:stock_packaging_v1';
const FINANCIAL_KEY = '@docebia:financial_transactions_v1';

export class PurchaseService {
  /**
   * Retorna todas as compras cadastradas
   */
  static async getAll(): Promise<Purchase[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (err) {
      console.error('Erro ao carregar compras:', err);
      return [];
    }
  }

  /**
   * Busca uma compra pelo ID
   */
  static async getById(id: string): Promise<Purchase | null> {
    const purchases = await this.getAll();
    return purchases.find((p) => p.id === id) || null;
  }

  /**
   * Cria uma nova compra e sincroniza Estoque/Financeiro
   */
  static async create(purchaseData: Omit<Purchase, 'id' | 'createdAt'>): Promise<Purchase> {
    const purchases = await this.getAll();

    const newPurchase: Purchase = {
      ...purchaseData,
      id: `PUR-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    purchases.unshift(newPurchase);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(purchases));

    if (newPurchase.status === 'recebido') {
      await this.syncWithStockAndFinance(newPurchase);
    }

    return newPurchase;
  }

  /**
   * Atualiza o status da compra (ex: de 'pendente' para 'recebido')
   */
  static async updateStatus(id: string, newStatus: Purchase['status']): Promise<Purchase | null> {
    const purchases = await this.getAll();
    const index = purchases.findIndex((p) => p.id === id);

    if (index === -1) return null;

    const previousStatus = purchases[index].status;
    purchases[index].status = newStatus;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(purchases));

    if (previousStatus !== 'recebido' && newStatus === 'recebido') {
      await this.syncWithStockAndFinance(purchases[index]);
    }

    return purchases[index];
  }

  /**
   * Exclui uma compra do histórico
   */
  static async delete(id: string): Promise<boolean> {
    const purchases = await this.getAll();
    const filtered = purchases.filter((p) => p.id !== id);

    if (filtered.length === purchases.length) return false;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  }

  /**
   * Sincroniza Estoque (Ingredientes/Embalagens) recalculando o Custo Médio Ponderado (CMP)
   * e registra a despesa no Financeiro.
   */
  private static async syncWithStockAndFinance(purchase: Purchase): Promise<void> {
    // 1. SINCRONIZAÇÃO COM O ESTOQUE (INGREDIENTES OU EMBALAGENS)
    try {
      purchase.items.forEach((item) => {
        const isPackaging = (item as any).tipoInsumo === 'embalagem';
        const storageKey = isPackaging ? PACKAGING_KEY : INGREDIENTS_KEY;

        const rawData = localStorage.getItem(storageKey);
        let stock = rawData ? JSON.parse(rawData) : [];

        const index = stock.findIndex(
          (s: any) =>
            (item.ingredientId && s.id === item.ingredientId) ||
            s.name?.toLowerCase() === item.ingredientName?.toLowerCase() ||
            s.nome?.toLowerCase() === item.ingredientName?.toLowerCase()
        );

        const qtd = Number(item.quantity) || 0;
        const valorUnitarioNovo = Number(item.unitPrice) || 0;
        const valorTotalNovo = qtd * valorUnitarioNovo;

        if (index >= 0) {
          const itemAtual = stock[index];
          const estoqueAtual = Number(itemAtual.estoqueAtual ?? itemAtual.quantity) || 0;
          const custoMedioAtual =
            Number(itemAtual.custoMedioUnitario ?? itemAtual.unitCost) || 0;

          // Fórmula do Custo Médio Ponderado (CMP)
          const valorEstoqueAtual = estoqueAtual * custoMedioAtual;
          const novoEstoqueTotal = estoqueAtual + qtd;
          const novoCustoMedio =
            novoEstoqueTotal > 0
              ? (valorEstoqueAtual + valorTotalNovo) / novoEstoqueTotal
              : valorUnitarioNovo;

          stock[index] = {
            ...itemAtual,
            quantity: novoEstoqueTotal,
            estoqueAtual: novoEstoqueTotal,
            unitCost: novoCustoMedio,
            custoMedioUnitario: novoCustoMedio,
            ultimoPrecoPago: valorUnitarioNovo,
          };
        } else {
          // Cria novo item no estoque se não existir
          stock.push({
            id: item.ingredientId || `ING-${Date.now()}`,
            name: item.ingredientName,
            nome: item.ingredientName,
            quantity: qtd,
            estoqueAtual: qtd,
            unit: item.unit || 'un',
            unidade: item.unit || 'un',
            unitCost: valorUnitarioNovo,
            custoMedioUnitario: valorUnitarioNovo,
            ultimoPrecoPago: valorUnitarioNovo,
            minStock: 1,
          });
        }

        localStorage.setItem(storageKey, JSON.stringify(stock));
      });

      window.dispatchEvent(new Event('stock_updated'));
    } catch (err) {
      console.error('Erro ao atualizar estoque via compra:', err);
    }

    // 2. SINCRONIZAÇÃO COM O FINANCEIRO
    try {
      const financialData = localStorage.getItem(FINANCIAL_KEY);
      let transactions = financialData ? JSON.parse(financialData) : [];

      const alreadyExists = transactions.some((t: any) => t.purchaseId === purchase.id);

      if (!alreadyExists) {
        const newTransaction = {
          id: `FIN-${Date.now()}`,
          description: `Compra: ${purchase.supplierName || 'Fornecedor'} (${purchase.items.length} itens)`,
          type: 'despesa',
          tipo: 'despesa',
          amount: purchase.totalAmount,
          valor: purchase.totalAmount,
          category: 'Ingredientes & Insumos',
          categoria: 'Insumos / Matéria-prima',
          paymentMethod: purchase.paymentMethod || 'Outro',
          date: purchase.purchaseDate || new Date().toISOString().split('T')[0],
          data: purchase.purchaseDate || new Date().toISOString().split('T')[0],
          dueDate: purchase.dueDate || purchase.purchaseDate,
          status: 'pago',
          origem: 'compras',
          purchaseId: purchase.id,
        };

        transactions.unshift(newTransaction);
        localStorage.setItem(FINANCIAL_KEY, JSON.stringify(transactions));
        window.dispatchEvent(new Event('finance_updated'));
      }
    } catch (err) {
      console.error('Erro ao lançar despesa no financeiro via compra:', err);
    }
  }
}

/**
  * Helper utilitário legado mantido para compatibilidade total com componentes de estado do React
  */
export function registrarCompraInsumo(params: {
  tipoInsumo: 'ingrediente' | 'embalagem';
  itemId: string;
  quantidadeComprada: number | string;
  valorTotalPago: number | string;
  fornecedorNome?: string;
  dataCompra?: string;
  statusPagamento?: 'pago' | 'pendente';
  ingredientes?: any[];
  setIngredientes?: React.Dispatch<React.SetStateAction<any[]>>;
  embalagens?: any[];
  setEmbalagens?: React.Dispatch<React.SetStateAction<any[]>>;
  financeiro?: any[];
  setFinanceiro?: React.Dispatch<React.SetStateAction<any[]>>;
  historicoCompras?: any[];
  setHistoricoCompras?: React.Dispatch<React.SetStateAction<any[]>>;
}) {
  const qtd = parseFloat(String(params.quantidadeComprada));
  const valorTotal = parseFloat(String(params.valorTotalPago));

  if (!params.itemId || isNaN(qtd) || qtd <= 0 || isNaN(valorTotal) || valorTotal <= 0) {
    return { sucesso: false, mensagem: 'Informe uma quantidade e um valor total válidos.' };
  }

  const valorUnitarioNovo = valorTotal / qtd;
  let itemEncontrado: any = null;
  const listaAtual = params.tipoInsumo === 'ingrediente' ? params.ingredientes : params.embalagens;
  const setLista = params.tipoInsumo === 'ingrediente' ? params.setIngredientes : params.setEmbalagens;

  const listaAtualizada = (listaAtual || []).map((item) => {
    if (item.id === params.itemId) {
      itemEncontrado = item;
      const estoqueAtual = parseFloat(item.estoqueAtual || item.quantity) || 0;
      const custoMedioAtual =
        parseFloat(item.custoMedioUnitario) || parseFloat(item.custoUnitario) || parseFloat(item.unitCost) || 0;

      const valorEstoqueAtual = estoqueAtual * custoMedioAtual;
      const novoEstoqueTotal = estoqueAtual + qtd;
      const novoCustoMedio =
        novoEstoqueTotal > 0 ? (valorEstoqueAtual + valorTotal) / novoEstoqueTotal : valorUnitarioNovo;

      return {
        ...item,
        quantity: novoEstoqueTotal,
        estoqueAtual: novoEstoqueTotal,
        custoMedioUnitario: novoCustoMedio,
        unitCost: novoCustoMedio,
        ultimoPrecoPago: valorUnitarioNovo,
      };
    }
    return item;
  });

  if (!itemEncontrado) {
    return { sucesso: false, mensagem: 'Item não encontrado no cadastro.' };
  }

  const novaDespesa = {
    id: 'COMPRA-' + Date.now().toString(),
    descricao: `Compra: ${itemEncontrado.nome || itemEncontrado.name} (${qtd} ${itemEncontrado.unidade || itemEncontrado.unit || 'un'})`,
    tipo: 'despesa',
    categoria: 'Insumos / Matéria-prima',
    valor: valorTotal,
    data: params.dataCompra || new Date().toISOString().split('T')[0],
    status: params.statusPagamento || 'pago',
    origem: 'compras',
  };

  const novaCompra = {
    id: Date.now().toString(),
    data: params.dataCompra || new Date().toISOString().split('T')[0],
    itemNome: itemEncontrado.nome || itemEncontrado.name,
    tipoInsumo: params.tipoInsumo,
    quantidade: qtd,
    unidade: itemEncontrado.unidade || itemEncontrado.unit || 'un',
    valorTotal,
    custoUnitarioNovo: valorUnitarioNovo,
    fornecedor: params.fornecedorNome || 'Não informado',
  };

  if (setLista) setLista(listaAtualizada);
  if (params.setFinanceiro) params.setFinanceiro((prev) => [novaDespesa, ...(prev || [])]);
  if (params.setHistoricoCompras) params.setHistoricoCompras((prev) => [novaCompra, ...(prev || [])]);

  return {
    sucesso: true,
    itemNome: itemEncontrado.nome || itemEncontrado.name,
    novoEstoque: (parseFloat(itemEncontrado.estoqueAtual) || 0) + qtd,
  };
}