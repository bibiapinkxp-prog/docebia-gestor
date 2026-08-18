import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { Ingredient, IngredientSummary, MovementType, BatchInfo } from '../types/ingredient.types';

const INITIAL_INGREDIENTS: Ingredient[] = [
  {
    id: 'ing_1',
    name: 'Leite Condensado',
    category: 'Leites e derivados',
    brand: 'Moça',
    sku: 'LC-395',
    active: true,
    conversion: {
      purchaseUnit: 'caixa',
      stockUnit: 'un',
      recipeUnit: 'g',
      conversionFactor: 395,
    },
    currentStock: 12,
    minStock: 5,
    lastPurchasePrice: 6.5,
    averageCost: 6.5,
    lowestCost: 5.9,
    highestCost: 7.2,
    lastPurchaseDate: '2026-08-10',
    primarySupplierName: 'Distribuidora Doce Mar',
    supplierHistory: [
      { supplierId: 's1', supplierName: 'Distribuidora Doce Mar', price: 6.5, unit: 'un', date: '2026-08-10' },
    ],
    batches: [
      { id: 'b1', batchNumber: 'L2026-A', quantity: 12, entryDate: '2026-08-10', expirationDate: '2026-11-20' },
    ],
    movements: [
      {
        id: 'm1',
        date: '2026-08-10',
        type: 'COMPRA',
        quantity: 12,
        unit: 'un',
        balanceAfter: 12,
        description: 'Entrada Compra NF-1042',
      },
    ],
    usedInRecipeIds: ['rec_1', 'rec_3'],
    createdAt: '2026-01-10',
    updatedAt: '2026-08-10',
  },
  {
    id: 'ing_2',
    name: 'Chocolate 50% Cacau',
    category: 'Chocolates',
    brand: 'Sicao',
    sku: 'CHOC-50',
    active: true,
    conversion: {
      purchaseUnit: 'kg',
      stockUnit: 'kg',
      recipeUnit: 'g',
      conversionFactor: 1000,
    },
    currentStock: 2.5,
    minStock: 3.0,
    lastPurchasePrice: 30.0,
    averageCost: 28.0,
    lowestCost: 26.5,
    highestCost: 32.0,
    lastPurchaseDate: '2026-08-01',
    primarySupplierName: 'Fornecedor A',
    supplierHistory: [
      { supplierId: 's1', supplierName: 'Fornecedor A', price: 30.0, unit: 'kg', date: '2026-08-01' },
    ],
    batches: [
      { id: 'b2', batchNumber: 'LOT-98', quantity: 2.5, entryDate: '2026-08-01', expirationDate: '2026-08-18' },
    ],
    movements: [
      { id: 'm2', date: '2026-08-10', type: 'COMPRA', quantity: 5, unit: 'kg', balanceAfter: 5, description: 'Compra via Compras' },
      { id: 'm3', date: '2026-08-11', type: 'PRODUCAO', quantity: -1, unit: 'kg', balanceAfter: 4, description: 'Produção Bolo Pote' },
      { id: 'm4', date: '2026-08-12', type: 'PRODUCAO', quantity: -0.5, unit: 'kg', balanceAfter: 3.5, description: 'Brigadeiros' },
      { id: 'm5', date: '2026-08-13', type: 'PERDA', quantity: -1, unit: 'kg', balanceAfter: 2.5, description: 'Teste de bancada' },
    ],
    usedInRecipeIds: ['rec_1', 'rec_2', 'rec_3', 'rec_4'],
    createdAt: '2026-01-15',
    updatedAt: '2026-08-13',
  },
];

class IngredientServiceSingleton {
  private ingredients: Ingredient[] = [];

  constructor() {
    this.loadInitialData();
  }

  private async loadInitialData(): Promise<void> {
    this.ingredients = await storageService.initSeedData<Ingredient>(
      STORAGE_KEYS.INGREDIENTS,
      INITIAL_INGREDIENTS
    );
  }

  private persistAndNotify(eventType?: string, payload?: any): void {
    storageService.set(STORAGE_KEYS.INGREDIENTS, this.ingredients);
    if (eventType) {
      eventBus.publish(eventType, payload);
    }
  }

  public getIngredients(): Ingredient[] {
    return this.ingredients;
  }

  public getAll(): Ingredient[] {
    return this.getIngredients();
  }

  public getIngredientById(id: string): Ingredient | undefined {
    return this.ingredients.find((i) => i.id === id);
  }

  public getById(id: string): Ingredient | undefined {
    return this.getIngredientById(id);
  }

  public getSummary(): IngredientSummary {
    const totalCount = this.ingredients.length;
    let totalStockValue = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;
    let sumCosts = 0;

    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);

    let expiringIn7DaysCount = 0;

    this.ingredients.forEach((ing) => {
      totalStockValue += ing.currentStock * ing.averageCost;
      sumCosts += ing.averageCost;

      if (ing.currentStock === 0) {
        outOfStockCount++;
      } else if (ing.currentStock <= ing.minStock) {
        lowStockCount++;
      }

      // Verificação dinâmica de lotes a vencer nos próximos 7 dias
      const hasExpiringBatch = ing.batches?.some((b) => {
        const exp = new Date(b.expirationDate);
        return exp >= today && exp <= next7Days && b.quantity > 0;
      });

      if (hasExpiringBatch) expiringIn7DaysCount++;
    });

    return {
      totalCount,
      totalStockValue,
      lowStockCount,
      outOfStockCount,
      averageIngredientCost: totalCount > 0 ? sumCosts / totalCount : 0,
      expiringIn7DaysCount,
    };
  }

  /**
   * Registra a Entrada Integrada vinda do módulo de COMPRAS.
   * Atualiza Estoque, Custo Médio Ponderado, Maior/Menor preço e Histórico de Movimentação.
   */
  public registerPurchaseEntry(
    ingredientId: string,
    quantityAdded: number,
    unitPrice: number,
    supplierName: string,
    batchData?: { batchNumber: string; expirationDate: string }
  ): void {
    const ing = this.getIngredientById(ingredientId);
    if (!ing) return;

    const previousTotalValue = ing.currentStock * ing.averageCost;
    const newTotalValue = previousTotalValue + quantityAdded * unitPrice;
    const newStock = ing.currentStock + quantityAdded;

    // Custo Médio Ponderado
    ing.averageCost = newStock > 0 ? newTotalValue / newStock : unitPrice;
    ing.currentStock = newStock;
    ing.lastPurchasePrice = unitPrice;
    ing.lastPurchaseDate = new Date().toISOString().split('T')[0];
    ing.primarySupplierName = supplierName;

    if (unitPrice < ing.lowestCost || ing.lowestCost === 0) ing.lowestCost = unitPrice;
    if (unitPrice > ing.highestCost) ing.highestCost = unitPrice;

    // Registra Fornecedor no Histórico
    ing.supplierHistory = ing.supplierHistory || [];
    ing.supplierHistory.unshift({
      supplierId: `sup_${Date.now()}`,
      supplierName,
      price: unitPrice,
      unit: ing.conversion.purchaseUnit,
      date: ing.lastPurchaseDate,
    });

    // Registra Lote se fornecido
    if (batchData) {
      ing.batches = ing.batches || [];
      ing.batches.push({
        id: `b_${Date.now()}`,
        batchNumber: batchData.batchNumber,
        quantity: quantityAdded,
        entryDate: ing.lastPurchaseDate,
        expirationDate: batchData.expirationDate,
      });
    }

    // Registra Movimento
    ing.movements = ing.movements || [];
    ing.movements.unshift({
      id: `mov_${Date.now()}`,
      date: ing.lastPurchaseDate,
      type: 'COMPRA',
      quantity: quantityAdded,
      unit: ing.conversion.stockUnit,
      balanceAfter: newStock,
      description: `Entrada via Compras (${supplierName})`,
    });

    ing.updatedAt = new Date().toISOString();

    this.persistAndNotify(EventTypes.INGREDIENT_UPDATED, ing);
  }

  /**
   * Ajusta estoque diretamente (Entrada / Saída / Perda / Produção)
   */
  public adjustStock(
    ingredientId: string,
    quantityDelta: number,
    type: MovementType,
    description: string
  ): void {
    const ing = this.getIngredientById(ingredientId);
    if (!ing) return;

    const newStock = Math.max(0, ing.currentStock + quantityDelta);
    ing.currentStock = newStock;

    ing.movements = ing.movements || [];
    ing.movements.unshift({
      id: `mov_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type,
      quantity: quantityDelta,
      unit: ing.conversion.stockUnit,
      balanceAfter: newStock,
      description,
    });

    ing.updatedAt = new Date().toISOString();

    this.persistAndNotify(EventTypes.INGREDIENT_UPDATED, ing);
  }

  public saveIngredient(data: Partial<Ingredient>): Ingredient {
    if (data.id) {
      const index = this.ingredients.findIndex((i) => i.id === data.id);
      if (index !== -1) {
        this.ingredients[index] = {
          ...this.ingredients[index],
          ...data,
          updatedAt: new Date().toISOString(),
        } as Ingredient;

        const updated = this.ingredients[index];
        this.persistAndNotify(EventTypes.INGREDIENT_UPDATED, updated);
        return updated;
      }
    }

    const newIng: Ingredient = {
      id: `ing_${Date.now()}`,
      name: data.name || 'Novo Ingrediente',
      category: data.category || 'Outros',
      brand: data.brand || '',
      sku: data.sku || '',
      description: data.description || '',
      active: true,
      conversion: data.conversion || {
        purchaseUnit: 'kg',
        stockUnit: 'kg',
        recipeUnit: 'g',
        conversionFactor: 1000,
      },
      currentStock: data.currentStock || 0,
      minStock: data.minStock || 1,
      lastPurchasePrice: data.lastPurchasePrice || 0,
      averageCost: data.averageCost || data.lastPurchasePrice || 0,
      lowestCost: data.lastPurchasePrice || 0,
      highestCost: data.lastPurchasePrice || 0,
      supplierHistory: [],
      batches: [],
      movements: [],
      usedInRecipeIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.ingredients.unshift(newIng);
    this.persistAndNotify(EventTypes.INGREDIENT_CREATED, newIng);
    return newIng;
  }

  public deleteIngredient(id: string): void {
    this.ingredients = this.ingredients.filter((i) => i.id !== id);
    this.persistAndNotify(EventTypes.INGREDIENT_DELETED, { id });
  }
}

export const ingredientService = new IngredientServiceSingleton();
export const IngredientService = ingredientService;
export default ingredientService;