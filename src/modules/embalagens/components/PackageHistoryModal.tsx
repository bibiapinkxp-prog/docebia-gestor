import React from 'react';
import { X } from 'lucide-react';
import { PackagingItem, PackagingMovement } from '../types/package.types';
import { formatCurrency } from '../utils/packageCalculators';

interface PackageHistoryModalProps {
  isOpen: boolean;
  item: PackagingItem | null;
  movements: PackagingMovement[];
  onClose: () => void;
}

export function PackageHistoryModal({ isOpen, item, movements, onClose }: PackageHistoryModalProps) {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-rose-100 max-w-2xl w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-stone-800">Histórico de Movimentações</h3>
            <p className="text-xs text-stone-400">{item.name}</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={18} />
          </button>
        </div>

        {movements.length === 0 ? (
          <p className="text-center py-8 text-xs text-stone-400">Nenhuma movimentação registrada.</p>
        ) : (
          <div className="max-h-80 overflow-y-auto pr-1">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-100 text-stone-500 font-bold">
                  <th className="p-2.5">Data/Hora</th>
                  <th className="p-2.5">Tipo</th>
                  <th className="p-2.5 text-center">Qtd.</th>
                  <th className="p-2.5 text-center">Saldo</th>
                  <th className="p-2.5">Motivo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {movements.map((mov) => {
                  const isPositive = mov.newStock > mov.previousStock;
                  return (
                    <tr key={mov.id}>
                      <td className="p-2.5 text-[11px] text-stone-500">
                        {new Date(mov.timestamp).toLocaleString('pt-BR')}
                      </td>
                      <td className="p-2.5">
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {mov.type}
                        </span>
                      </td>
                      <td className={`p-2.5 text-center font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {isPositive ? `+${mov.quantity}` : `-${mov.quantity}`}
                      </td>
                      <td className="p-2.5 text-center font-semibold text-stone-800">
                        {mov.previousStock} → {mov.newStock}
                      </td>
                      <td className="p-2.5 text-stone-500 truncate max-w-[150px]">
                        {mov.reason || '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default PackageHistoryModal;