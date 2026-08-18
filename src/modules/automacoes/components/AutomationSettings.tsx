import React from 'react';

export function AutomationSettings() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
      <div>
        <h3 className="text-base font-bold text-stone-800">⚙️ Configurações das Automações</h3>
        <p className="text-xs text-stone-500 mt-0.5">Parâmetros de execução e notificações do sistema.</p>
      </div>

      <div className="space-y-3 text-xs">
        <label className="flex items-center justify-between p-3.5 border border-stone-200 rounded-xl cursor-pointer hover:bg-stone-50">
          <div>
            <span className="font-bold text-stone-800 block">Notificar sobre falta de insumos na confirmação de pedido</span>
            <span className="text-stone-400 text-[11px]">Gera sugestão de compra automaticamente.</span>
          </div>
          <input type="checkbox" defaultChecked className="rounded text-rose-500 focus:ring-rose-500" />
        </label>

        <label className="flex items-center justify-between p-3.5 border border-stone-200 rounded-xl cursor-pointer hover:bg-stone-50">
          <div>
            <span className="font-bold text-stone-800 block">Baixa automática em tempo real</span>
            <span className="text-stone-400 text-[11px]">Desconta ingredientes no exato momento da conclusão da produção.</span>
          </div>
          <input type="checkbox" defaultChecked className="rounded text-rose-500 focus:ring-rose-500" />
        </label>
      </div>
    </div>
  );
}