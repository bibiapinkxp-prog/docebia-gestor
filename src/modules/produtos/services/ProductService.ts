import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { Product } from '../types/product.types';
import { calculateProductMargin, calculateComboTotals } from '../utils/productFormatters';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Bolo de Pote Ninho c/ Nutella',
    category: 'Bolos de Pote',
    description: 'Camadas generosas de creme de leite Ninho e creme de Nutella pura.',
    photoUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300',
    price: 13.50,
    cost: 5.80,
    marginPercent: calculateProductMargin(13.50, 5.80),
    minStock: 10,
    currentStock: 25,
    unit: 'un',
    status: 'ativo',
    type: 'simples',
    createdAt: '2026-08-01',
  },
  {
    id: 'prod-2',
    name: 'Cone Trufado Banoffee',
    category: 'Cones Trufados',
    description: 'Casquinha crocante recheada com doce de leite, banana e chantilly.',
    photoUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=300',
    price: 9.00,
    cost: 3.50,
    marginPercent: calculateProductMargin(9.00, 3.50),
    minStock: 15,
    currentStock: 30,
    unit: 'un',
    status: 'ativo',
    type: 'simples',
    createdAt: '2026-08-02',
  },
  {
    id: 'combo-1',
    name: 'Combo Queridinho (Pote + Cone)',
    category: 'Combos Especiais',
    description: '1 Bolo de Pote Ninho c/ Nutella + 1 Cone Trufado Banoffee com desconto especial.',
    photoUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300',
    price: 21.00,
    cost: 9.30,
    marginPercent: calculateProductMargin(21.00, 9.30),
    minStock: 5,
    currentStock: 15,
    unit: 'kit',
    status: 'ativo',
    type: 'combo',
    comboItems: [
      { productId: 'prod-1', productName: 'Bolo de Pote Ninho c/ Nutella', quantity: 1, unitPrice: 13.50, unitCost: 5.80 },
      { productId: 'prod-2', productName: 'Cone Trufado Banoffee', quantity: 1, unitPrice: 9.00, unitCost: 3.50 },
    ],
    createdAt: '2026-08-05',
  },
];

export class ProductService {
  private static async loadProducts(): Promise<Product[]> {
    return storageService.initSeedData<Product>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }

  private static persistAndNotify(products: Product[], eventType?: string, payload?: any): void {
    storageService.set(STORAGE_KEYS.PRODUCTS, products);
    if (eventType) {
      eventBus.publish(eventType, payload);
    }
  }

  public static async getProducts(): Promise<Product[]> {
    return this.loadProducts();
  }

  public static async getAll(): Promise<Product[]> {
    return this.getProducts();
  }

  public static async getById(id: string): Promise<Product | undefined> {
    const products = await this.loadProducts();
    return products.find((p) => p.id === id);
  }

  public static async saveProduct(productData: Partial<Product>): Promise<Product> {
    const products = await this.loadProducts();
    const isCombo = productData.type === 'combo';
    let computedCost = productData.cost || 0;
    let computedPrice = productData.price || 0;

    if (isCombo && productData.comboItems && productData.comboItems.length > 0) {
      const totals = calculateComboTotals(productData.comboItems);
      computedCost = totals.totalCost;
      if (!productData.price) computedPrice = totals.totalPrice;
    }

    const margin = calculateProductMargin(computedPrice, computedCost);

    if (productData.id) {
      const index = products.findIndex((p) => p.id === productData.id);
      if (index !== -1) {
        const updated: Product = {
          ...products[index],
          ...productData,
          cost: computedCost,
          price: computedPrice,
          marginPercent: margin,
        } as Product;
        products[index] = updated;
        
        this.persistAndNotify(products, EventTypes.PRODUCT_UPDATED, updated);
        return updated;
      }
    }

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: productData.name || 'Novo Produto',
      category: productData.category || 'Geral',
      description: productData.description || '',
      photoUrl: productData.photoUrl || '',
      price: computedPrice,
      cost: computedCost,
      marginPercent: margin,
      minStock: productData.minStock || 5,
      currentStock: productData.currentStock || 0,
      unit: productData.unit || 'un',
      status: productData.status || 'ativo',
      type: productData.type || 'simples',
      comboItems: productData.comboItems || [],
      createdAt: new Date().toISOString().split('T')[0],
    };

    products.unshift(newProduct);
    this.persistAndNotify(products, EventTypes.PRODUCT_CREATED, newProduct);
    return newProduct;
  }

  public static async deleteProduct(id: string): Promise<boolean> {
    const products = await this.loadProducts();
    const filtered = products.filter((p) => p.id !== id);
    this.persistAndNotify(filtered, EventTypes.PRODUCT_DELETED, { id });
    return true;
  }

  public static async updateStock(id: string, quantityDelta: number): Promise<Product | undefined> {
    const products = await this.loadProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    products[index].currentStock = Math.max(0, products[index].currentStock + quantityDelta);
    this.persistAndNotify(products, EventTypes.PRODUCT_UPDATED, products[index]);
    return products[index];
  }
}

export const productService = ProductService;