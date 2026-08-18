import React from 'react';
import { Purchase } from '../types/purchase.types';
import { PurchaseStatusBadge } from './PurchaseStatusBagde';
import { PurchaseItemsTable } from './PurchaseItemsTable';

interface Props {
  purchases: Purchase[];
  onSelectPurchase?: (purchase: Purchase) => void;
}

export function PurchaseHistory({ purchases, onSelectPurchase }: Props) {
  if (purchases.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400">
        <p className="font-semibold text-slate-600">Nenhum histórico encontrado</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {purchases.map((purchase) => (
        <div
          key={purchase.id}
          className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 transition hover:border-pink-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {purchase.id} • {purchase.purchaseDate}
              </span>
              <h4 className="font-bold text-slate-800 text-base">{purchase.supplierName}</h4>
            </div>

            <div className="flex items-center gap-3">
              <PurchaseStatusBadge status={purchase.status} />
              <span className="text-lg font-black text-pink-600">
                R$ {(purchase.totalAmount || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Tabela dos Itens comprados */}
          <PurchaseItemsTable items={purchase.items} />

          {purchase.notes && (
            <p className="text-xs italic text-slate-500 bg-slate-50 p-2 rounded-lg">
              Obs: {purchase.notes}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default PurchaseHistory;