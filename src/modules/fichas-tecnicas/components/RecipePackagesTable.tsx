import React from 'react';
import { Plus, Trash2, Box } from 'lucide-react';
import { PackageItem } from '../types/recipe.types';
import { formatCurrency } from '../utils/recipeCalculators';

interface RecipePackagesTableProps {
  packages: PackageItem[];
  onChange: (packages: PackageItem[]) => void;
}

export const RecipePackagesTable: React.FC<RecipePackagesTableProps> = ({ packages, onChange }) => {
  const handleAdd = () => {
    const newPackage: PackageItem = {
      id: `pkg_item_${Date.now()}`,
      packageId: 'pkg_1',
      name: 'Pote / Embalagem',
      quantity: 1,
      unitCost: 0.80,
      totalCost: 0.80,
    };
    onChange([...packages, newPackage]);
  };

  const handleRemove = (id: string) => {
    onChange(packages.filter((p) => p.id !== id));
  };

  const handleUpdate = (id: string, field: keyof PackageItem, value: any) => {
    const updated = packages.map((pkg) => {
      if (pkg.id === id) {
        const newPkg = { ...pkg, [field]: value };
        if (field === 'quantity' || field === 'unitCost') {
          newPkg.totalCost = Number(newPkg.quantity) * Number(newPkg.unitCost);
        }
        return newPkg;
      }
      return pkg;
    });
    onChange(updated);
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-stone-800 flex items-center gap-1.5">
          <Box size={16} className="text-amber-600" />
          2. Embalagens da Receita
        </h4>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 text-amber-700 hover:text-amber-800 font-bold bg-amber-50 px-2.5 py-1.5 rounded-xl border border-amber-200 cursor-pointer transition-colors"
        >
          <Plus size={14} /> Adicionar Embalagem
        </button>
      </div>

      <div className="overflow-x-auto border border-stone-200 rounded-xl">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-semibold">
            <tr>
              <th className="p-2.5">Embalagem</th>
              <th className="p-2.5 w-24 text-center">Qtd.</th>
              <th className="p-2.5 text-right">Custo Un.</th>
              <th className="p-2.5 text-right">Subtotal</th>
              <th className="p-2.5 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {packages.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-stone-400 italic">
                  Nenhuma embalagem adicionada a esta receita.
                </td>
              </tr>
            ) : (
              packages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-stone-50/50">
                  <td className="p-2.5 font-bold text-stone-800">{pkg.name}</td>
                  <td className="p-2.5">
                    <input
                      type="number"
                      min="1"
                      value={pkg.quantity}
                      onChange={(e) => handleUpdate(pkg.id, 'quantity', Number(e.target.value))}
                      className="w-full text-center border border-stone-200 rounded-lg p-1 font-bold"
                    />
                  </td>
                  <td className="p-2.5 text-right text-stone-500 font-medium">
                    {formatCurrency(pkg.unitCost)}
                  </td>
                  <td className="p-2.5 text-right font-extrabold text-stone-800">
                    {formatCurrency(pkg.totalCost)}
                  </td>
                  <td className="p-2.5 text-center">
                    <button
                      type="button"
                      onClick={() => handleRemove(pkg.id)}
                      className="text-stone-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecipePackagesTable;