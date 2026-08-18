import { PackagingItem, PackagingMovement, PackagingCategory, MovementType } from '../types/package.types';
import { getPackagingStatus } from '../utils/packageCalculators';

const STORAGE_KEY_ITEMS = 'doce_bia_packaging_items';
const STORAGE_KEY_MOVEMENTS = 'doce_bia_packaging_movements';

// Dados iniciais de demonstração
const INITIAL_PACKAGES: PackagingItem[] = [
  {
    id: 'pkg-1',
    name: 'Pote 250ml',
    category: 'Potes',
    unit: 'un',
    unitCost: 0.85,
    currentStock: 85,
    minStock: 20,
    status: 'NORMAL',
    notes: 'Pote transparente para bolo no pote',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pkg-2',
    name: 'Tampa 250ml',
    category: 'Tampas',
    unit: 'un',
    unitCost: 0.2,
    currentStock: 85,
    minStock: 20,
    status: 'NORMAL',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pkg-3',
    name: 'Sacola Kraft',
    category: 'Sacolas',
    unit: 'un',
    unitCost: 0.3,
    currentStock: 12,
    minStock: 15,
    status: 'LOW',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export class PackageService {
  public static getPackages(): PackagingItem[] {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    if (!data) {
      localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(INITIAL_PACKAGES));
      return INITIAL_PACKAGES;
    }
    return JSON.parse(data);
  }

  public static getMovements(packageId?: string): PackagingMovement[] {
    const data = localStorage.getItem(STORAGE_KEY_MOVEMENTS);
    const movements: PackagingMovement[] = data ? JSON.parse(data) : [];
    if (packageId) {
      return movements.filter((m) => m.packageId === packageId);
    }
    return movements;
  }

  public static savePackage(item: Omit<PackagingItem, 'id' | 'status' | 'createdAt' | 'updatedAt'> & { id?: string }): PackagingItem {
    const items = this.getPackages();
    const now = new Date().toISOString();
    const status = getPackagingStatus(item.currentStock, item.minStock);

    if (item.id) {
      // Atualizar existente
      const index = items.findIndex((i) => i.id === item.id);
      if (index !== -1) {
        const updated: PackagingItem = {
          ...items[index],
          ...item,
          status,
          updatedAt: now,
        };
        items[index] = updated;
        localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
        return updated;
      }
    }

    // Criar novo
    const newItem: PackagingItem = {
      ...item,
      id: `pkg-${Date.now()}`,
      status,
      createdAt: now,
      updatedAt: now,
    };
    items.push(newItem);
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
    return newItem;
  }

  public static registerMovement(
    packageId: string,
    type: MovementType,
    quantity: number, // Pode ser positivo ou negativo dependendo do contexto
    reason?: string,
    referenceId?: string,
    newUnitCost?: number
  ): PackagingItem | null {
    const items = this.getPackages();
    const pkgIndex = items.findIndex((i) => i.id === packageId);
    if (pkgIndex === -1) return null;

    const pkg = items[pkgIndex];
    const previousStock = pkg.currentStock;
    let newStock = previousStock;

    if (type === 'ADJUSTMENT') {
      newStock = quantity; // Na contagem, a quantidade recebida é o novo total absoluto
    } else {
      newStock = previousStock + quantity;
    }

    if (newStock < 0) newStock = 0;

    const unitCost = newUnitCost !== undefined ? newUnitCost : pkg.unitCost;
    const diffQuantity = Math.abs(newStock - previousStock);

    // Atualizar embalagem
    pkg.currentStock = newStock;
    pkg.unitCost = unitCost;
    pkg.status = getPackagingStatus(newStock, pkg.minStock);
    pkg.updatedAt = new Date().toISOString();

    items[pkgIndex] = pkg;
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));

    // Registrar movimentação
    const movement: PackagingMovement = {
      id: `mov-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      packageId,
      type,
      quantity: diffQuantity,
      previousStock,
      newStock,
      unitCost,
      totalValue: diffQuantity * unitCost,
      reason,
      referenceId,
      timestamp: new Date().toISOString(),
    };

    const movements = this.getMovements();
    movements.unshift(movement);
    localStorage.setItem(STORAGE_KEY_MOVEMENTS, JSON.stringify(movements));

    return pkg;
  }

  public static deletePackage(id: string): void {
    const items = this.getPackages().filter((i) => i.id !== id);
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
  }

  // Baixa Automática acionada por Venda ou Ordem de Produção
  public static processAutomaticDeduction(
    recipePackaging: Array<{ packageId: string; quantityNeeded: number }>,
    orderMultiplier: number = 1,
    referenceId?: string
  ): void {
    recipePackaging.forEach(({ packageId, quantityNeeded }) => {
      const totalToDeduct = -(quantityNeeded * orderMultiplier);
      this.registerMovement(
        packageId,
        'OUT_SALE',
        totalToDeduct,
        'Baixa automática via Venda/Produção',
        referenceId
      );
    });
  }
}