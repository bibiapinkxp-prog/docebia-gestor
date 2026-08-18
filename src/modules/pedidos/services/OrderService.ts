import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { CustomerService } from '@/modules/clientes/services/CustomerService';
import { ProductService } from '@/modules/produtos/services/ProductService';
import { Order, OrderStatus, OrderSummary } from '../types/order.types';

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_1001',
    orderNumber: 1001,
    customer: {
      id: '1',
      name: 'Ana Paula Santos',
      phone: '13997881234',
      address: 'Av. Presidente Wilson, 142 - Apt 42',
      neighborhood: 'Gonzaguinha',
      city: 'São Vicente',
    },
    items: [
      {
        id: 'item_1',
        productId: 'prod-1',
        productName: 'Bolo de Pote Ninho com Nutella',
        unitPrice: 13.50,
        quantity: 2,
        subtotal: 27.00,
      },
      {
        id: 'item_2',
        productId: 'prod-2',
        productName: 'Cone Trufado Banoffee',
        unitPrice: 9.00,
        quantity: 1,
        subtotal: 9.00,
      },
    ],
    subtotal: 36.0,
    discount: 0,
    deliveryFee: 7.0,
    total: 43.0,
    paymentMethod: 'PIX',
    isPaid: true,
    channel: 'WHATSAPP',
    status: 'EM_PRODUCAO',
    createdAt: '2026-08-13T14:30:00.000Z',
    delivery: {
      type: 'DELIVERY',
      fee: 7.0,
      deliveryDate: '2026-08-13',
      deliveryTime: '17:00',
      addressNote: 'Deixar na portaria',
    },
    notes: 'Enviar colheres descartáveis e laço rosa de presente.',
    integratedToStock: true,
    integratedToFinance: true,
    integratedToCustomer: true,
  },
];

export class OrderService {
  private static async loadOrders(): Promise<Order[]> {
    return storageService.initSeedData<Order>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  }

  private static persistAndNotify(orders: Order[], eventType?: string, payload?: any): void {
    storageService.set(STORAGE_KEYS.ORDERS, orders);
    if (eventType) {
      eventBus.publish(eventType, payload);
    }
  }

  public static async getOrders(): Promise<Order[]> {
    return this.loadOrders();
  }

  public static async getAll(): Promise<Order[]> {
    return this.getOrders();
  }

  public static async getOrderById(id: string): Promise<Order | undefined> {
    const orders = await this.loadOrders();
    return orders.find((o) => o.id === id);
  }

  public static async getById(id: string): Promise<Order | undefined> {
    return this.getOrderById(id);
  }

  public static async getSummary(): Promise<OrderSummary> {
    const orders = await this.loadOrders();
    let totalRevenue = 0;
    let pendingCount = 0;
    let inProductionCount = 0;
    let readyCount = 0;
    let deliveredCount = 0;

    orders.forEach((o) => {
      if (o.status !== 'CANCELADO') {
        totalRevenue += o.total;
      }
      if (o.status === 'NOVO' || o.status === 'CONFIRMADO') pendingCount++;
      if (o.status === 'EM_PRODUCAO') inProductionCount++;
      if (o.status === 'PRONTO') readyCount++;
      if (o.status === 'ENTREGUE') deliveredCount++;
    });

    return {
      totalOrders: orders.length,
      totalRevenue,
      pendingCount,
      inProductionCount,
      readyCount,
      deliveredCount,
    };
  }

  /**
   * Atualiza o status do pedido e orquestra a Tríplice Integração
   */
  public static async updateStatus(orderId: string, newStatus: OrderStatus): Promise<Order | undefined> {
    const orders = await this.loadOrders();
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) return undefined;

    const previousStatus = orders[index].status;
    orders[index].status = newStatus;

    if (newStatus === 'CANCELADO' && previousStatus !== 'CANCELADO') {
      await this.rollbackTripleIntegration(orders[index]);
    } else if (newStatus === 'CONFIRMADO' || newStatus === 'ENTREGUE') {
      await this.executeTripleIntegration(orders[index]);
    }

    this.persistAndNotify(orders, EventTypes.ORDER_STATUS_CHANGED, orders[index]);
    return orders[index];
  }

  /**
   * Tríplice Integração:
   * 1. Pedido -> Estoque (Dedução de produtos acabados)
   * 2. Pedido -> Financeiro (Publicação do evento de entrada)
   * 3. Pedido -> Cliente (Atualização de histórico e LTV)
   */
  private static async executeTripleIntegration(order: Order): Promise<void> {
    // 1. Baixa de estoque
    if (!order.integratedToStock) {
      for (const item of order.items) {
        await ProductService.updateStock(item.productId, -item.quantity);
      }
      order.integratedToStock = true;
    }

    // 2. Lançamento Financeiro
    if (!order.integratedToFinance && order.isPaid) {
      eventBus.publish('FINANCE_ENTRY_CREATED', {
        description: `Venda Pedido #${order.orderNumber} - ${order.customer?.name || 'Balcão'}`,
        amount: order.total,
        type: 'INCOME',
        category: 'Vendas',
        paymentMethod: order.paymentMethod,
        referenceId: order.id,
      });
      order.integratedToFinance = true;
    }

    // 3. Atualização de Métricas do Cliente
    if (!order.integratedToCustomer && order.customer?.id) {
      try {
        const orders = await this.loadOrders();
        const customerOrders = orders.filter(
          (o) => o.customer?.id === order.customer.id && o.status !== 'CANCELADO'
        );
        await CustomerService.syncCustomerStatsAndLoyalty(order.customer.id, customerOrders);
        order.integratedToCustomer = true;
      } catch (error) {
        console.error('Erro na integração do cliente:', error);
      }
    }
  }

  /**
   * Reverte as integrações em caso de cancelamento
   */
  private static async rollbackTripleIntegration(order: Order): Promise<void> {
    if (order.integratedToStock) {
      for (const item of order.items) {
        await ProductService.updateStock(item.productId, item.quantity);
      }
      order.integratedToStock = false;
    }

    if (order.integratedToFinance) {
      eventBus.publish('FINANCE_ENTRY_REVERTED', {
        referenceId: order.id,
        reason: `Cancelamento do Pedido #${order.orderNumber}`,
      });
      order.integratedToFinance = false;
    }
  }

  public static async saveOrder(orderData: Partial<Order>): Promise<Order> {
    const orders = await this.loadOrders();

    if (orderData.id) {
      const idx = orders.findIndex((o) => o.id === orderData.id);
      if (idx !== -1) {
        orders[idx] = { ...orders[idx], ...orderData } as Order;
        const updated = orders[idx];
        this.persistAndNotify(orders, EventTypes.ORDER_UPDATED, updated);
        return updated;
      }
    }

    const nextNumber = 1000 + orders.length + 1;
    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: nextNumber,
      customer: orderData.customer || { name: 'Cliente Balcão', phone: '' },
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      discount: orderData.discount || 0,
      deliveryFee: orderData.deliveryFee || 0,
      total: orderData.total || 0,
      paymentMethod: orderData.paymentMethod || 'PIX',
      isPaid: orderData.isPaid ?? false,
      channel: orderData.channel || 'WHATSAPP',
      status: orderData.status || 'NOVO',
      createdAt: new Date().toISOString(),
      delivery: orderData.delivery || {
        type: 'RETIRADA',
        fee: 0,
        deliveryDate: new Date().toISOString().split('T')[0],
        deliveryTime: '18:00',
      },
      notes: orderData.notes || '',
      integratedToStock: false,
      integratedToFinance: false,
      integratedToCustomer: false,
    };

    orders.unshift(newOrder);

    // Auto-executa integrações se já nascer como Confirmado/Pago
    if (newOrder.status === 'CONFIRMADO' || newOrder.status === 'ENTREGUE') {
      await this.executeTripleIntegration(newOrder);
    }

    this.persistAndNotify(orders, EventTypes.ORDER_CREATED, newOrder);
    return newOrder;
  }

  public static async deleteOrder(id: string): Promise<boolean> {
    const orders = await this.loadOrders();
    const target = orders.find((o) => o.id === id);
    if (target) {
      await this.rollbackTripleIntegration(target);
    }
    const filtered = orders.filter((o) => o.id !== id);
    this.persistAndNotify(filtered, EventTypes.ORDER_DELETED, { id });
    return true;
  }
}

export const orderService = OrderService;