import { storageService } from '@/core/storage/storageService';
import { STORAGE_KEYS } from '@/core/storage/storageKeys';
import { eventBus } from '@/core/events/EventBus';
import { EventTypes } from '@/core/events/EventTypes';
import { Recipe, CalculatedRecipeCosts } from '../types/recipe.types';

const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'rec_1',
    productName: 'Bolo de Pote Ninho',
    category: 'Bolos de Pote',
    version: 'Receita Padrão',
    status: 'Ativa',
    yieldQuantity: 10,
    yieldUnit: 'un',
    wastePercentage: 5,
    laborTimeMinutes: 45,
    laborHourlyRate: 20,
    additionalCosts: 2.0,
    sellingPrice: 12.0,
    ingredients: [
      { id: '1', ingredientId: 'ing_1', name: 'Leite condensado', quantity: 395, unit: 'g', unitCost: 0.04, totalCost: 15.80 },
      { id: '2', ingredientId: 'ing_2', name: 'Creme de leite', quantity: 200, unit: 'g', unitCost: 0.02, totalCost: 4.00 },
      { id: '3', ingredientId: 'ing_3', name: 'Leite em pó', quantity: 100, unit: 'g', unitCost: 0.05, totalCost: 5.00 },
    ],
    packages: [
      { id: 'p1', packageId: 'pkg_1', name: 'Pote 250 ml', quantity: 10, unitCost: 0.80, totalCost: 8.00 },
      { id: 'p2', packageId: 'pkg_2', name: 'Tampa', quantity: 10, unitCost: 0.20, totalCost: 2.00 },
    ],
    steps: [
      { id: 's1', stepNumber: 1, title: 'Preparação', description: 'Misturar o leite condensado e o creme de leite.' },
      { id: 's2', stepNumber: 2, title: 'Cozimento', description: 'Levar ao fogo brando até atingir ponto de colher.' },
      { id: 's3', stepNumber: 3, title: 'Montagem', description: 'Montar camadas de bolo e creme nos potes de 250ml.' },
    ],
    observations: 'Validade: 5 dias refrigerado entre 2°C e 8°C.',
  },
];

export class RecipeService {
  public static async getAll(): Promise<Recipe[]> {
    return storageService.initSeedData<Recipe>(STORAGE_KEYS.RECIPES, INITIAL_RECIPES);
  }

  public static async getRecipes(): Promise<Recipe[]> {
    return this.getAll();
  }

  public static async getRecipeById(id: string): Promise<Recipe | undefined> {
    const recipes = await this.getAll();
    return recipes.find((r) => r.id === id);
  }

  /**
   * Calcula todos os custos detalhados de uma Ficha Técnica (BOM)
   */
  public static calculateRecipeCosts(recipe: Recipe): CalculatedRecipeCosts {
    const ingredientsCost = recipe.ingredients.reduce((acc, item) => acc + (item.quantity * item.unitCost), 0);
    const packagesCost = recipe.packages.reduce((acc, item) => acc + (item.quantity * item.unitCost), 0);
    
    const subtotal = ingredientsCost + packagesCost;
    const wasteCost = subtotal * ((recipe.wastePercentage || 0) / 100);
    const laborCost = ((recipe.laborTimeMinutes || 0) / 60) * (recipe.laborHourlyRate || 0);
    const totalCost = subtotal + wasteCost + laborCost + (recipe.additionalCosts || 0);
    
    const unitCost = recipe.yieldQuantity > 0 ? totalCost / recipe.yieldQuantity : 0;
    const margin = recipe.sellingPrice > 0 ? ((recipe.sellingPrice - unitCost) / recipe.sellingPrice) * 100 : 0;

    return {
      ingredientsCost,
      packagesCost,
      wasteCost,
      laborCost,
      additionalCosts: recipe.additionalCosts || 0,
      totalCost,
      unitCost,
      marginPercent: margin,
    };
  }

  public static async saveRecipe(recipe: Recipe): Promise<Recipe> {
    const recipes = await this.getAll();
    const index = recipes.findIndex((r) => r.id === recipe.id);
    const now = new Date().toISOString();

    let updatedRecipe = { ...recipe, updatedAt: now };

    if (index >= 0) {
      recipes[index] = updatedRecipe;
      storageService.set(STORAGE_KEYS.RECIPES, recipes);
      eventBus.publish(EventTypes.RECIPE_UPDATED, updatedRecipe);
    } else {
      updatedRecipe.id = updatedRecipe.id || `rec_${Date.now()}`;
      recipes.push(updatedRecipe);
      storageService.set(STORAGE_KEYS.RECIPES, recipes);
      eventBus.publish(EventTypes.RECIPE_CREATED, updatedRecipe);
    }

    return updatedRecipe;
  }

  public static async duplicateRecipe(id: string): Promise<Recipe | null> {
    const recipes = await this.getAll();
    const original = recipes.find((r) => r.id === id);
    if (!original) return null;

    const duplicated: Recipe = {
      ...original,
      id: `rec_${Date.now()}`,
      productName: `${original.productName} (Cópia)`,
      version: `${original.version} v2`,
    };

    recipes.push(duplicated);
    storageService.set(STORAGE_KEYS.RECIPES, recipes);
    eventBus.publish(EventTypes.RECIPE_CREATED, duplicated);
    return duplicated;
  }

  public static async deleteRecipe(id: string): Promise<void> {
    const recipes = await this.getAll();
    const filtered = recipes.filter((r) => r.id !== id);
    storageService.set(STORAGE_KEYS.RECIPES, filtered);
    eventBus.publish(EventTypes.RECIPE_DELETED, { id });
  }

  /**
   * Recalcula o custo das fichas técnicas reativamente quando o valor de um insumo muda
   */
  public static async updateIngredientCostInRecipes(ingredientId: string, newUnitCost: number): Promise<void> {
    const recipes = await this.getAll();
    let isUpdated = false;

    recipes.forEach((recipe) => {
      recipe.ingredients.forEach((ing) => {
        if (ing.ingredientId === ingredientId) {
          ing.unitCost = newUnitCost;
          ing.totalCost = ing.quantity * newUnitCost;
          isUpdated = true;
        }
      });
    });

    if (isUpdated) {
      storageService.set(STORAGE_KEYS.RECIPES, recipes);
      eventBus.publish(EventTypes.RECIPE_UPDATED, { batchUpdate: true });
    }
  }
}