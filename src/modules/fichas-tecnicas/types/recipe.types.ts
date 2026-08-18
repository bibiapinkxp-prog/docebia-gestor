export type WeightUnit = 'g' | 'kg' | 'ml' | 'l' | 'un';

export interface IngredientItem {
  id: string;
  ingredientId: string;
  name: string;
  quantity: number;
  unit: WeightUnit;
  unitCost: number; // Custo proporcional por unidade do ingrediente
  totalCost: number; // quantidade * unitCost
}

export interface PackageItem {
  id: string;
  packageId: string;
  name: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

export interface PreparationStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
}

export interface Recipe {
  id: string;
  productId?: string;
  productName: string;
  category: string;
  version: string;
  status: 'Ativa' | 'Inativa';
  
  // Rendimento
  yieldQuantity: number;
  yieldUnit: string; // ex: 'unidades', 'fatias', 'potes'

  // Composições
  ingredients: IngredientItem[];
  packages: PackageItem[];

  // Ajustes de Custo
  wastePercentage: number; // % Perda na produção
  laborTimeMinutes: number; // Tempo de preparo em minutos
  laborHourlyRate: number; // Valor da hora trabalhada (R$)
  additionalCosts: number; // Custo extra opcional (gás, energia, etc.)

  // Instruções e Obs
  steps: PreparationStep[];
  observations?: string;

  // Precificação Vinculada
  sellingPrice: number; // Preço de venda praticado
}

export interface RecipeSummary {
  ingredientsCost: number;
  packagesCost: number;
  wasteCost: number;
  laborCost: number;
  additionalCosts: number;
  totalCost: number;
  costPerUnit: number;
  sellingPrice: number;
  profitPerUnit: number;
  marginPercentage: number;
}