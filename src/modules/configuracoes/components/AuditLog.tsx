import React, { useState, useEffect } from 'react';
import { AuditService, AuditEntry } from '../services/AuditService';

export function AuditLog() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [filter, setFilter] = useState<string>('ALL');

  useEffect(() => {
    setLogs(AuditService.getLogs());
  }, []);

  const handleClear = () => {
    if (window.confirm('Tem certeza que deseja limpar todo o histórico de auditoria?')) {
      AuditService.clearLogs();
      setLogs([]);
    }
  };

  const filteredLogs = filter === 'ALL' 
    ? logs 
    : logs.filter((log) => log.category === filter);

  const getCategoryBadge = (category: AuditEntry['category']) => {
    switch (category) {
      case 'CONFIG':
        return <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Configurações</span>;
      case 'STOCK':
        return <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Estoque</span>;
      case 'FINANCE':
        return <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Financeiro</span>;
      case 'BACKUP':
        return <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Backup</span>;
      default:
        return <span className="bg-stone-100 text-stone-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Sistema</span>;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-stone-800">📜 Log de Auditoria</h2>
          <p className="text-xs text-stone-500 mt-0.5">Histórico das últimas ações e atualizações efetuadas no sistema.</p>
        </div>

        {logs.length > 0 && (
          <button
            onClick={handleClear}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 transition-all self-start sm:self-auto"
          >
            Limpar Histórico
          </button>
        )}
      </div>

      {/* Filtros por Categoria */}
      {logs.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
          {['ALL', 'CONFIG', 'STOCK', 'FINANCE', 'BACKUP'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                filter === cat
                  ? 'bg-stone-800 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat === 'ALL' ? 'Todos' : cat}
            </button>
          ))}
        </div>
      )}

      {/* Lista de Registros ou Estado Vazio */}
      {filteredLogs.length === 0 ? (
        <div className="p-8 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200">
          <span className="text-3xl mb-2 block">📋</span>
          <h3 className="text-sm font-semibold text-stone-700">Registros zerados</h3>
          <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto">
            {filter === 'ALL' 
              ? 'Nenhuma alteração crítica registrada até o momento.' 
              : 'Nenhum registro encontrado para esta categoria.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {filteredLogs.map((item) => (
            <div
              key={item.id}
              className="p-3 border border-stone-100 bg-stone-50/50 rounded-xl flex items-start justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {getCategoryBadge(item.category)}
                  <span className="font-semibold text-stone-800">{item.action}</span>
                </div>
                <p className="text-stone-500 text-[11px]">{item.details}</p>
              </div>

              <span className="text-[10px] text-stone-400 whitespace-nowrap">
                {new Date(item.timestamp).toLocaleString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AuditLog;