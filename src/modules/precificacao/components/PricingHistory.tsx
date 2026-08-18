import React from 'react';
import { History } from 'lucide-react';

export const PricingHistory: React.FC = () => {
  return (
    <div className="p-4 bg-white rounded-2xl border border-stone-200 text-xs space-y-2">
      <h4 className="font-bold text-stone-800 flex items-center gap-2">
        <History size={16} className="text-stone-500" /> Histórico de Alterações de Preço
      </h4>
      <p className="text-stone-400">Nenhum reajuste recente registrado para este produto.</p>
    </div>
  );
};