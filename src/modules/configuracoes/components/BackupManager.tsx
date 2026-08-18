import React, { useRef, useState } from 'react';
import { BackupEngine } from '../backup/BackupEngine';
import { RestoreEngine } from '../backup/RestoreEngine';

export function BackupManager() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const handleExport = () => {
    try {
      BackupEngine.downloadJSONBackup();
      setStatus({ type: 'success', msg: 'Backup local gerado e baixado com sucesso!' });
    } catch (e) {
      setStatus({ type: 'error', msg: 'Erro ao gerar o arquivo de backup.' });
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const json = JSON.parse(evt.target?.result as string);
        const ok = RestoreEngine.restoreFromJSON(json);
        if (ok) {
          setStatus({ type: 'success', msg: 'Dados restaurados! Recarregando sistema...' });
          setTimeout(() => window.location.reload(), 1200);
        } else {
          setStatus({ type: 'error', msg: 'Arquivo JSON em formato incompatível.' });
        }
      } catch (err) {
        setStatus({ type: 'error', msg: 'Erro na leitura do arquivo enviado.' });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-800">💾 Backup & Restauração Local</h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Como este aplicativo roda localmente no seu dispositivo, faça backups periódicos para segurança.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 border border-stone-200 rounded-2xl bg-stone-50/50 space-y-3">
          <div className="text-2xl">📥</div>
          <div>
            <h3 className="text-xs font-bold text-stone-800">Exportar Dados Gerais</h3>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Baixa uma cópia inteira dos seus insumos, receitas, vendas e configurações num único arquivo `.json`.
            </p>
          </div>
          <button
            onClick={handleExport}
            className="w-full py-2.5 bg-rose-500 text-white rounded-xl text-xs font-semibold hover:bg-rose-600 transition-all shadow-xs"
          >
            Baixar Backup Agora
          </button>
        </div>

        <div className="p-5 border border-stone-200 rounded-2xl bg-stone-50/50 space-y-3">
          <div className="text-2xl">📤</div>
          <div>
            <h3 className="text-xs font-bold text-stone-800">Restaurar Cópia</h3>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Substitui os dados locais pelos dados de um arquivo `.json` salvo anteriormente.
            </p>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 bg-stone-800 text-white rounded-xl text-xs font-semibold hover:bg-stone-900 transition-all shadow-xs"
          >
            Selecionar Arquivo Backup
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileImport}
            accept=".json"
            className="hidden"
          />
        </div>
      </div>

      {status && (
        <div
          className={`p-3 rounded-xl text-xs font-medium border ${
            status.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          {status.msg}
        </div>
      )}
    </div>
  );
}

export default BackupManager;