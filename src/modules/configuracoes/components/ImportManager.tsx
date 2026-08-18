import React, { useState, useRef } from 'react';
import { MultiModuleImporter, ImportSummary } from '../import/MultiModuleImporter';

export function ImportManager() {
  const [targetModule, setTargetModule] = useState<string>('@app_ingredients_v1');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState<ImportSummary | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    setIsProcessing(true);
    setSummary(null);

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        let parsedData: any[] = [];

        if (file.name.endsWith('.json')) {
          const json = JSON.parse(text);
          parsedData = Array.isArray(json) ? json : [json];
        } else if (file.name.endsWith('.csv')) {
          parsedData = MultiModuleImporter.parseCSV(text);
        } else {
          setSummary({
            successCount: 0,
            errorCount: 1,
            message: 'Formato de arquivo não suportado. Use .CSV ou .JSON',
          });
          setIsProcessing(false);
          return;
        }

        const result = MultiModuleImporter.processImport(targetModule, parsedData);
        setSummary(result);
      } catch (err) {
        setSummary({
          successCount: 0,
          errorCount: 1,
          message: 'Falha ao ler o arquivo. Verifique se a estrutura está correta.',
        });
      } finally {
        setIsProcessing(false);
      }
    };

    reader.readAsText(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-800">📥 Importação de Dados</h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Importe cadastros em massa a partir de planilhas Excel (CSV) ou backups JSON.
        </p>
      </div>

      {/* Seleção do Módulo de Destino */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-stone-700 block">
          Destino da Importação:
        </label>
        <select
          value={targetModule}
          onChange={(e) => setTargetModule(e.target.value)}
          className="w-full sm:w-72 text-xs p-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all cursor-pointer"
        >
          <option value="@app_ingredients_v1">🏷️ Lista de Insumos / Ingredientes</option>
          <option value="@app_recipes_v1">📋 Fichas Técnicas / Receitas</option>
          <option value="@app_sales_v1">📊 Histórico de Vendas</option>
        </select>
      </div>

      {/* Input de Arquivo Escondido */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json"
        onChange={handleInputChange}
        className="hidden"
      />

      {/* Área de Soltar Arquivo (Drag & Drop) */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`p-8 border-2 border-dashed rounded-2xl text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-rose-500 bg-rose-50/50 scale-[0.99]'
            : 'border-stone-200 bg-stone-50/50 hover:border-rose-300 hover:bg-stone-50'
        }`}
      >
        <span className="text-3xl mb-2 block">
          {isProcessing ? '🔄' : isDragging ? '📥' : '📁'}
        </span>
        <p className="text-xs font-semibold text-stone-700">
          {isProcessing
            ? 'Processando arquivo...'
            : isDragging
            ? 'Solte o arquivo para iniciar a importação'
            : 'Clique para selecionar ou arraste o arquivo aqui'}
        </p>
        <p className="text-[11px] text-stone-400 mt-1">Suporta arquivos .CSV ou .JSON</p>
      </div>

      {/* Exibição do Resultado da Importação */}
      {summary && (
        <div
          className={`p-4 rounded-xl border text-xs ${
            summary.errorCount > 0
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <p className="font-bold mb-0.5">
            {summary.errorCount > 0 ? '⚠️ Atenção na Importação' : '✅ Sucesso!'}
          </p>
          <p>{summary.message}</p>
        </div>
      )}
    </div>
  );
}

export default ImportManager;