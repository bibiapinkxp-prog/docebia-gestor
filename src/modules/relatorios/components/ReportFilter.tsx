import React from 'react';
import { ReportFilterState, DateRangePreset } from '../types/report.types';
import { Calendar, Filter } from 'lucide-react';

interface Props {
  filters: ReportFilterState;
  onChange: (filters: ReportFilterState) => void;
}

export const ReportFilter: React.FC<Props> = ({ filters, onChange }) => {
  const handlePresetChange = (preset: DateRangePreset) => {
    onChange({ ...filters, preset });
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2 font-extrabold text-slate-700">
        <Filter size={15} className="text-pink-600" />
        <span>Período do Relatório:</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {(['hoje', '7dias', '30dias', 'este_mes', 'mes_anterior'] as DateRangePreset[]).map((preset) => (
          <button
            key={preset}
            onClick={() => handlePresetChange(preset)}
            className={`px-3 py-1.5 rounded-xl font-extrabold transition cursor-pointer ${
              filters.preset === preset
                ? 'bg-pink-600 text-white shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {preset === 'hoje' && 'Hoje'}
            {preset === '7dias' && 'Últimos 7 dias'}
            {preset === '30dias' && 'Últimos 30 dias'}
            {preset === 'este_mes' && 'Este Mês'}
            {preset === 'mes_anterior' && 'Mês Anterior'}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Calendar size={14} className="text-slate-400" />
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
          className="p-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
        />
        <span className="text-slate-400 font-bold">até</span>
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
          className="p-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
        />
      </div>
    </div>
  );
};