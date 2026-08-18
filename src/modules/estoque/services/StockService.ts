import { StockItem, StockMovement, StockDeductionRequirement } from '../types/stock.types';
import { Recipe } from '../../fichas-tecnicas/types/recipe.types';

const STORAGE_KEY = '@app:stock_items';

/**
 * Busca todos os itens do estoque armazenados
 */
export function getItems(): StockItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (error) {
    console.error('Erro ao ler estoque do localStorage:', error);
  }
  return [];
}

/**
 * Salva a lista de itens no localStorage
 */
export function saveItems(items: StockItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Erro ao salvar estoque no localStorage:', error);
  }
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Converte quantidades para a unidade base equivalente (kg -> g, l -> ml)
 */
export function normalizeQuantity(quantity: number, unit: string): number {
  switch (unit.toLowerCase()) {
    case 'kg':
    case 'l':
      return quantity * 1000;
    case 'g':
    case 'ml':
    case 'un':
    default:
      return quantity;
  }
}

export function getStockStatus(item: StockItem): 'normal' | 'low' | 'out' | 'over' {
  if (item.currentStock <= 0) return 'out';
  if (item.currentStock <= item.minStock) return 'low';
  if (item.maxStock && item.currentStock > item.maxStock) return 'over';
  return 'normal';
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
}

export function calculateTotalStockValue(items: StockItem[]): number {
  return roundMoney(
    items.reduce((acc, item) => acc + item.currentStock * item.unitCost, 0)
  );
}

/**
 * Calcula o novo Custo Médio Ponderado após a entrada de uma nova compra de insumos.
 */
export function calculateWeightedAverageCost(
  currentStock: number,
  currentUnitCost: number,
  newQuantity: number,
  newUnitCost: number
): number {
  const currentTotalVal = currentStock * currentUnitCost;
  const newTotalVal = newQuantity * newUnitCost;
  const totalQty = currentStock + newQuantity;

  if (totalQty <= 0) return newUnitCost;
  return roundMoney((currentTotalVal + newTotalVal) / totalQty);
}

/**
 * Verifica se há insumos suficientes no estoque para produzir N batidas de uma Receita.
 */
export function checkStockAvailabilityForRecipe(
  recipe: Recipe,
  batchMultiplier: number = 1,
  stockItems: StockItem[]
): StockDeductionRequirement[] {
  const requirements: StockDeductionRequirement[] = [];

  recipe.ingredients.forEach((ing) => {
    const stockItem = stockItems.find((s) => s.id === ing.ingredientId);
    const requiredQty = ing.quantity * batchMultiplier;
    const currentStockNormalized = stockItem ? normalizeQuantity(stockItem.currentStock, stockItem.unit) : 0;
    const requiredQtyNormalized = normalizeQuantity(requiredQty, ing.unit);

    const hasEnough = currentStockNormalized >= requiredQtyNormalized;
    const missing = hasEnough ? 0 : requiredQtyNormalized - currentStockNormalized;

    requirements.push({
      ingredientId: ing.ingredientId,
      requiredQuantity: requiredQty,
      unit: ing.unit,
      hasEnoughStock: hasEnough,
      missingQuantity: missing,
    });
  });

  return requirements;
}

/**
 * Processa a movimentação de saída/baixa no estoque a partir de uma receita
 */
export function processRecipeStockDeduction(
  recipe: Recipe,
  batchMultiplier: number = 1,
  stockItems: StockItem[]
): { updatedStockItems: StockItem[]; movements: Omit<StockMovement, 'id'>[] } {
  const updatedStockItems = [...stockItems];
  const movements: Omit<StockMovement, 'id'>[] = [];
  const now = new Date().toISOString();

  recipe.ingredients.forEach((ing) => {
    const index = updatedStockItems.findIndex((s) => s.id === ing.ingredientId);
    if (index !== -1) {
      const item = updatedStockItems[index];
      const qtyToDeduct = ing.quantity * batchMultiplier;

      updatedStockItems[index] = {
        ...item,
        currentStock: Math.max(0, item.currentStock - qtyToDeduct),
        updatedAt: now,
      };

      movements.push({
        itemId: item.id,
        itemName: item.name,
        category: item.category,
        date: now,
        type: 'Saída',
        quantity: qtyToDeduct,
        unit: ing.unit,
        reason: 'Produção',
        unitCost: item.unitCost,
        totalValue: roundMoney(qtyToDeduct * item.unitCost),
        notes: `Baixa automática referente à produção da receita: ${recipe.productName}`,
      });
    }
  });

  return { updatedStockItems, movements };
}

// Objeto agrupando todas as funções para suportar chamadas tipo StockService.getItems(...)
export const StockService = {
  getItems,
  saveItems,
  normalizeQuantity,
  getStockStatus,
  formatCurrency,
  calculateTotalStockValue,
  calculateWeightedAverageCost,
  checkStockAvailabilityForRecipe,
  processRecipeStockDeduction,
};

export default StockService;