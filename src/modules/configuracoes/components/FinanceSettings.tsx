import React from 'react';
import { FinanceSettings as IFinanceSettings } from '../types/settings.types';
import { SettingsCard } from './SettingsCard';

interface Props {
  data: IFinanceSettings;
  onChange: (data: IFinanceSettings) => void;
}

export const FinanceSettings: React.FC<Props> = ({ data, onChange }) => {
  return (
    <SettingsCard title="Financeiro & iFood" description="Parâmetros de cálculo de precificação e taxas de venda">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '4px' }}>
            Moeda
          </label>
          <select
            value={data.currency}
            onChange={(e) => onChange({ ...data, currency: e.target.value })}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px' }}
          >
            <option value="BRL">Real (R$)</option>
            <option value="USD">Dólar ($)</option>
            <option value="EUR">Euro (€)</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '4px' }}>
            Margem de Lucro Padrão (%)
          </label>
          <input
            type="number"
            value={data.defaultMargin}
            onChange={(e) => onChange({ ...data, defaultMargin: Number(e.target.value) })}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '4px' }}>
            Taxa iFood Padrão (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={data.ifoodFee}
            onChange={(e) => onChange({ ...data, ifoodFee: Number(e.target.value) })}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px' }}
          />
        </div>
      </div>
    </SettingsCard>
  );
};