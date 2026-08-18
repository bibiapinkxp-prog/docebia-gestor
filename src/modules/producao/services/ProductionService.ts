import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { RecipeService } from '@/modules/fichas-tecnicas/services/RecipeService';
import { ProductService } from '@/modules/produtos/services/ProductService';
import { ProductionOrder, ProductionExecutionResult } from '../types/production.types';

const INITIAL_PRODUCTION_ORDERS: ProductionOrder[] = [
  {
    id: 'op-1',
    code: 'OP-2026-01',
    productId: 'prod-1',
    productName: 'Bolo de Pote Ninho c/ Nutella',
    targetQuantity: 20,
    status: 'em_andamento',
    startDate: '2026-08-13',
    completionDate: undefined,
    lotNumber: 'L-260813-101',
    expiryDate: '2026-08-18',
    totalCost: 116.0,
    unitCost: 5.80,
    notes: 'Produção focada no lote do iFood e entregas diretas do dia.',
  },
  {
    id: 'op-2',
    code: 'OP-2026-02',
    productId: 'prod-2',
    productName: 'Cone Trufado Banoffee',
    targetQuantity: 30,
    status: 'planejada',
    startDate: '2026-08-14',
    completionDate: undefined,
    lotNumber: 'L-260814-102',
    expiryDate: '2026-08-19',
    totalCost: 105.0,
    unitCost: 3.50,
  },
];

export class ProductionService {
  private static async loadOrders(): Promise<ProductionOrder[]> {
    return storageService.initSeedData<ProductionOrder>(
      STORAGE_KEYS.PRODUCTION_ORDERS,
      INITIAL_PRODUCTION_ORDERS
    );
  }

  private static persistAndNotify(orders: ProductionOrder[], eventType?: string, payload?: any): void {
    storageService.set(STORAGE_KEYS.PRODUCTION_ORDERS, orders);
    if (eventType) {
      eventBus.publish(eventType, payload);
    }
  }

  public static async getOrders(): Promise<ProductionOrder[]> {
    return this.loadOrders();
  }

  public static async getAll(): Promise<ProductionOrder[]> {
    return this.getOrders();
  }

  public static async getOrderById(id: string): Promise<ProductionOrder | undefined> {
    const orders = await this.loadOrders();
    return orders.find((o) => o.id === id);
  }

  /**
   * Gera um código de lote dinâmico no formato L-YYMMDD-XXX
   */
  public static generateLotCode(): string {
    const today = new Date();
    const yy = today.getFullYear().toString().slice(-2);
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const randomNum = Math.floor(100 + Math.random() * 900);
    return `L-${yy}${mm}${dd}-${randomNum}`;
  }

  /**
   * Cria ou agenda uma nova Ordem de Produção (OP)
   */
  public static async createOrder(
    recipeId: string,
    targetQuantity: number,
    notes?: string
  ): Promise<ProductionOrder> {
    const recipe = await RecipeService.getRecipeById(recipeId);
    if (!recipe) {
      throw new Error('Ficha Técnica (Receita) não encontrada.');
    }

    const calculatedCosts = RecipeService.calculateRecipeCosts(recipe);
    const multiplier = recipe.yieldQuantity > 0 ? targetQuantity / recipe.yieldQuantity : 1;
    const totalCost = calculatedCosts.totalCost * multiplier;
    const unitCost = targetQuantity > 0 ? totalCost / targetQuantity : 0;

    const lotNumber = this.generateLotCode();
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 5); // Padrão de validade estipulado

    const orders = await this.loadOrders();
    const newOrder: ProductionOrder = {
      id: `op-${Date.now()}`,
      code: `OP-2026-${Math.floor(100 + Math.random() * 900)}`,
      productId: recipe.id,
      productName: recipe.productName,
      targetQuantity,
      status: 'planejada',
      startDate: new Date().toISOString().split('T')[0],
      lotNumber,
      expiryDate: expiryDate.toISOString().split('T')[0],
      totalCost,
      unitCost,
      notes: notes || '',
    };

    orders.unshift(newOrder);
    this.persistAndNotify(orders, EventTypes.PRODUCTION_ORDER_CREATED, newOrder);
    return newOrder;
  }

  /**
   * Executa e conclui uma Ordem de Produção:
   * 1. Consome os insumos e embalagens de forma proporcional.
   * 2. Incrementa o estoque de Produto Acabado.
   * 3. Atualiza o status para 'concluida'.
   */
  public static async completeOrder(orderId: string): Promise<ProductionExecutionResult> {
    const orders = await this.loadOrders();
    const index = orders.findIndex((o) => o.id === orderId);

    if (index === -1) {
      return { success: false, message: 'Ordem de Produção não encontrada.' };
    }

    const order = orders[index];
    if (order.status === 'concluida') {
      return { success: false, message: 'Esta Ordem de Produção já foi concluída.' };
    }

    // 1. Busca a receita original para abater matérias-primas
    const recipe = await RecipeService.getRecipeById(order.productId);
    if (recipe) {
      const multiplier = recipe.yieldQuantity > 0 ? order.targetQuantity / recipe.yieldQuantity : 1;

      // Abate Insumos/Ingredientes
      for (const ingredient of recipe.ingredients) {
        const totalAmountUsed = ingredient.quantity * multiplier;
        eventBus.publish('STOCK_INGREDIENT_DEDUCT', {
          ingredientId: ingredient.ingredientId,
          quantity: totalAmountUsed,
          reason: `Produção OP ${order.code} - ${order.productName}`,
        });
      }

      // Abate Embalagens
      for (const pkg of recipe.packages) {
        const totalPkgUsed = pkg.quantity * multiplier;
        eventBus.publish('STOCK_PACKAGE_DEDUCT', {
          packageId: pkg.packageId,
          quantity: totalPkgUsed,
          reason: `Embalagem OP ${order.code} - ${order.productName}`,
        });
      }
    }

    // 2. Incrementa o estoque do Produto Acabado
    await ProductService.updateStock(order.productId, order.targetQuantity);

    // 3. Atualiza os dados da Ordem
    order.status = 'concluida';
    order.completionDate = new Date().toISOString().split('T')[0];

    orders[index] = order;
    this.persistAndNotify(orders, EventTypes.PRODUCTION_ORDER_COMPLETED, order);

    return {
      success: true,
      message: `Ordem ${order.code} concluída com sucesso! +${order.targetQuantity} un adicionadas ao estoque.`,
      order,
    };
  }

  /**
   * Cancela uma Ordem de Produção
   */
  public static async cancelOrder(orderId: string): Promise<boolean> {
    const orders = await this.loadOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return false;

    orders[index].status = 'cancelada';
    this.persistAndNotify(orders, EventTypes.PRODUCTION_ORDER_CANCELLED, orders[index]);
    return true;
  }
}

export const productionService = ProductionService;