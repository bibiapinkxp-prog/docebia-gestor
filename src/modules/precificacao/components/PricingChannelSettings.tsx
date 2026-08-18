import React from 'react';
import { Settings } from 'lucide-react';

export const PricingChannelSettings: React.FC = () => {
  return (
    <div className="p-4 bg-white rounded-2xl border border-stone-200 text-xs space-y-2">
      <h4 className="font-bold text-stone-800 flex items-center gap-2">
        <Settings size={16} className="text-stone-500" /> Configuração de Taxas dos Canais
      </h4>
      <p className="text-stone-500">
        Defina as comissões do iFood, maquininhas e impostos para recalcular automaticamente todas as fichas técnicas.
      </p>
    </div>
  );
};