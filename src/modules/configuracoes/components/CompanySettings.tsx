import React from 'react';
import { CompanySettings as ICompanySettings } from '../types/settings.types';

interface Props {
  data: ICompanySettings;
  onChange: (data: ICompanySettings) => void;
}

export function CompanySettings({ data, onChange }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-800">🏪 Dados da Empresa</h2>
        <p className="text-xs text-stone-500 mt-0.5">Informações exibidas em comprovantes, relatórios e fichas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2 flex items-center gap-4 p-3 bg-stone-50 border border-stone-200 rounded-xl">
          <div className="w-16 h-16 rounded-xl bg-white border border-stone-200 flex items-center justify-center overflow-hidden shrink-0">
            {data.logoUrl ? (
              <img src={data.logoUrl} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl text-stone-300">🍰</span>
            )}
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-stone-700 mb-1">URL do Logo / Imagem</label>
            <input
              type="text"
              value={data.logoUrl || ''}
              onChange={(e) => onChange({ ...data, logoUrl: e.target.value })}
              placeholder="https://suaimagem.com/logo.png"
              className="w-full px-3 py-1.5 border border-stone-200 rounded-lg text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">Nome do Negócio</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            placeholder="Ex: Doce Bia Gourmet"
            className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">WhatsApp / Telefone</label>
          <input
            type="text"
            value={data.phone}
            onChange={(e) => onChange({ ...data, phone: e.target.value })}
            placeholder="(13) 99999-9999"
            className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">Instagram</label>
          <input
            type="text"
            value={data.instagram}
            onChange={(e) => onChange({ ...data, instagram: e.target.value })}
            placeholder="@docebiagourmet"
            className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">Endereço Completo</label>
          <input
            type="text"
            value={data.address}
            onChange={(e) => onChange({ ...data, address: e.target.value })}
            placeholder="São Vicente - SP"
            className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export default CompanySettings;