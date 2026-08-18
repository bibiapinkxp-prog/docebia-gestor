export type ProductUnit = 'un' | 'g' | 'kg' | 'ml' | 'l' | 'cx' | 'kit';
export type ProductStatus = 'ativo' | 'inativo';
export type ProductType = 'simples' | 'combo';

export interface ComboItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  photoUrl?: string;
  price: number;
  cost: number;
  marginPercent: number; // Calculada: ((Preço - Custo) / Preço) * 100
  minStock: number;
  currentStock: number;
  unit: ProductUnit;
  status: ProductStatus;
  type: ProductType;
  comboItems?: ComboItem[]; // Presente apenas se type === 'combo'
  createdAt: string;
}

export interface ProductFiltersState {
  search: string;
  category: string;
  status: 'todos' | 'ativo' | 'inativo';
  type: 'todos' | 'simples' | 'combo';
}