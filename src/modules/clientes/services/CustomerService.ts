import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { Customer, CustomerStats, CustomerClassification } from '../types/customer.types';
import { calculateCustomerStats, classifyCustomer } from '../utils/customerCalculators';
import { LoyaltyEngine, DEFAULT_LOYALTY_CONFIG } from '../loyalty/loyaltyEngine';

export interface CreateCustomerDTO {
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  cpf?: string;
  birthDate?: string;
  address?: Customer['address'];
  notes?: string;
  preferences?: Partial<Customer['preferences']>;
}

export interface UpdateCustomerDTO extends Partial<CreateCustomerDTO> {
  id?: string;
  classification?: CustomerClassification;
  loyalty?: Customer['loyalty'];
}

const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Ana Souza',
    phone: '13999991111',
    whatsapp: '13999991111',
    email: 'ana@email.com',
    notes: 'Preferência por bolos menos doces',
    preferences: {
      favoriteProducts: ['Bolo de Pote Banoffee'],
      favoriteFlavors: ['Banoffee', 'Chocolate'],
      dietaryRestrictions: [],
      importantDates: [],
    },
    classification: 'VIP',
    loyalty: {
      points: 420,
      totalEarnedPoints: 420,
      totalRedeemedPoints: 0,
      cashbackBalance: 0,
    },
    timeline: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export class CustomerService {
  /**
   * Sanitiza os dados inseridos (Higienização preservada do serviço legado)
   */
  private static sanitizeDTO<T extends CreateCustomerDTO | UpdateCustomerDTO>(data: T): T {
    return {
      ...data,
      phone: data.phone ? data.phone.replace(/\D/g, '') : data.phone,
      whatsapp: data.whatsapp ? data.whatsapp.replace(/\D/g, '') : data.whatsapp,
      cpf: data.cpf ? data.cpf.replace(/\D/g, '') : data.cpf,
    };
  }

  public static async getAll(): Promise<Customer[]> {
    return storageService.initSeedData<Customer>(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
  }

  public static async getById(id: string): Promise<Customer | undefined> {
    const customers = await this.getAll();
    return customers.find((c) => c.id === id);
  }

  public static async create(rawData: CreateCustomerDTO): Promise<Customer> {
    const data = this.sanitizeDTO(rawData);
    const customers = await this.getAll();
    const now = new Date().toISOString();

    const newCustomer: Customer = {
      id: crypto.randomUUID(),
      name: data.name,
      phone: data.phone,
      whatsapp: data.whatsapp || data.phone,
      email: data.email,
      cpf: data.cpf,
      birthDate: data.birthDate,
      address: data.address,
      notes: data.notes,
      preferences: {
        favoriteProducts: data.preferences?.favoriteProducts || [],
        favoriteFlavors: data.preferences?.favoriteFlavors || [],
        dietaryRestrictions: data.preferences?.dietaryRestrictions || [],
        notes: data.preferences?.notes,
        importantDates: data.preferences?.importantDates || [],
      },
      classification: 'NOVO',
      loyalty: {
        points: 0,
        totalEarnedPoints: 0,
        totalRedeemedPoints: 0,
        cashbackBalance: 0,
      },
      timeline: [
        {
          id: crypto.randomUUID(),
          type: 'CREATED',
          description: 'Cliente cadastrado no sistema',
          timestamp: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    const updated = [...customers, newCustomer];
    storageService.set(STORAGE_KEYS.CUSTOMERS, updated);

    eventBus.publish(EventTypes.CUSTOMER_CREATED, newCustomer);
    return newCustomer;
  }

  public static async update(id: string, rawData: UpdateCustomerDTO): Promise<Customer> {
    const data = this.sanitizeDTO(rawData);
    const customers = await this.getAll();
    const index = customers.findIndex((c) => c.id === id);
    if (index === -1) throw new Error('Cliente não encontrado');

    const updatedCustomer: Customer = {
      ...customers[index],
      ...data,
      preferences: {
        ...customers[index].preferences,
        ...data.preferences,
      },
      updatedAt: new Date().toISOString(),
    };

    customers[index] = updatedCustomer;
    storageService.set(STORAGE_KEYS.CUSTOMERS, customers);

    eventBus.publish(EventTypes.CUSTOMER_UPDATED, updatedCustomer);
    return updatedCustomer;
  }

  public static async delete(id: string): Promise<void> {
    const customers = await this.getAll();
    const filtered = customers.filter((c) => c.id !== id);
    storageService.set(STORAGE_KEYS.CUSTOMERS, filtered);
  }

  /**
   * Sincronização de Estatísticas e Fidelidade acionada após alteração de Pedidos
   */
  public static async syncCustomerStatsAndLoyalty(customerId: string, customerOrders: any[]): Promise<Customer> {
    const customer = await this.getById(customerId);
    if (!customer) throw new Error('Cliente não encontrado para sincronização.');

    const stats: CustomerStats = calculateCustomerStats(customerOrders);
    const classification = classifyCustomer(stats);
    const updatedLoyalty = LoyaltyEngine.processEarn(
      customer.loyalty,
      stats.totalSpent,
      DEFAULT_LOYALTY_CONFIG
    );

    const updatedCustomer: Customer = {
      ...customer,
      classification,
      stats,
      loyalty: updatedLoyalty,
      updatedAt: new Date().toISOString(),
    };

    const customers = await this.getAll();
    const index = customers.findIndex((c) => c.id === customerId);
    if (index !== -1) {
      customers[index] = updatedCustomer;
      storageService.set(STORAGE_KEYS.CUSTOMERS, customers);
    }

    eventBus.publish(EventTypes.CUSTOMER_UPDATED, updatedCustomer);
    return updatedCustomer;
  }

  // =========================================================================
  // MÉTODOS DE COMPATIBILIDADE (LEGADO)
  // =========================================================================

  public static async getCustomers(): Promise<Customer[]> {
    return this.getAll();
  }

  public static async saveCustomer(data: UpdateCustomerDTO & { id?: string }): Promise<Customer> {
    if (data.id) {
      return this.update(data.id, data);
    }
    return this.create(data as CreateCustomerDTO);
  }

  public static async deleteCustomer(id: string): Promise<void> {
    return this.delete(id);
  }
}