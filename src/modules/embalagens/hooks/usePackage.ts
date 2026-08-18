import { useState, useEffect, useCallback } from 'react';
import { PackagingItem, PackagingMovement, MovementType } from '../types/package.types';
import { PackageService } from '../services/PackageService';
import { calculateSummaryMetrics } from '../utils/packageCalculators';

export function usePackage() {
  const [packages, setPackages] = useState<PackagingItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  const loadData = useCallback(() => {
    const data = PackageService.getPackages();
    setPackages(data);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || pkg.category === selectedCategory;
    const matchesStatus = selectedStatus === 'ALL' || pkg.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const metrics = calculateSummaryMetrics(packages);

  const savePackage = (item: Omit<PackagingItem, 'id' | 'status' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
    PackageService.savePackage(item);
    loadData();
  };

  const deletePackage = (id: string) => {
    PackageService.deletePackage(id);
    loadData();
  };

  const registerMovement = (
    packageId: string,
    type: MovementType,
    quantity: number,
    reason?: string,
    newUnitCost?: number
  ) => {
    PackageService.registerMovement(packageId, type, quantity, reason, undefined, newUnitCost);
    loadData();
  };

  const getMovements = (packageId: string): PackagingMovement[] => {
    return PackageService.getMovements(packageId);
  };

  return {
    packages: filteredPackages,
    allPackages: packages,
    metrics,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedStatus,
    setSelectedStatus,
    savePackage,
    deletePackage,
    registerMovement,
    getMovements,
    refresh: loadData,
  };
}