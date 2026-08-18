import React from 'react';
import { ChannelPricingResult } from '../types/pricing.types';
import { Store, ShoppingBag, Globe } from 'lucide-react';

interface PricingScenarioCardProps {
  channels: ChannelPricingResult[];
}

export const PricingScenarioCard: React.FC<PricingScenarioCardProps> = ({ channels }) => {
  const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

  const getIcon = (id: string) => {
    if (id === 'ifood') return <ShoppingBag size={18} className="text-rose-600" />;
    if (id === 'direta') return <Store size={18} className="text-emerald-600" />;
    return <Globe size={18} className="text-blue-600" />;
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs space-y-3">
      <h4 className="font-extrabold text-stone-900 text-xs uppercase tracking-wider">
        Comparativo por Canal de Venda (Venda Direta x iFood x Outros)
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {channels.map((ch) => (
          <div key={ch.channelId} className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 space-y-2">
            <div className="flex items-center gap-2 font-bold text-xs text-stone-800">
              {getIcon(ch.channelId)}
              <span>{ch.channelName}</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] text-stone-500 font-medium">Preço Venda:</span>
                <span className="text-base font-black text-stone-900">{fmt(ch.suggestedPrice)}</span>
              </div>
              <div className="flex justify-between text-[11px] text-stone-500">
                <span>Taxas Canal / Imposto:</span>
                <span className="text-rose-600 font-bold">{fmt(ch.channelFeesValue + ch.taxValue)}</span>
              </div>
              <div className="flex justify-between text-[11px] text-stone-500">
                <span>Lucro Líquido:</span>
                <span className="text-emerald-600 font-black">{fmt(ch.netProfitValue)} ({ch.grossMarginPercent}%)</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};