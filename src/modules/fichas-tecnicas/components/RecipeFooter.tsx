import React from 'react';
import { Save, Copy, Printer, FileText, ArrowLeft } from 'lucide-react';

interface RecipeFooterProps {
  onSave: () => void;
  onSaveAndContinue?: () => void;
  onDuplicate?: () => void;
  onPrint?: () => void;
  onExportPDF?: () => void;
  onCancel: () => void;
  isEditing?: boolean;
}

export const RecipeFooter: React.FC<RecipeFooterProps> = ({
  onSave,
  onSaveAndContinue,
  onDuplicate,
  onPrint,
  onExportPDF,
  onCancel,
  isEditing,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs text-xs">
      <button
        type="button"
        onClick={onCancel}
        className="flex items-center gap-1.5 px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Cancelar
      </button>

      <div className="flex flex-wrap items-center gap-2">
        {onPrint && (
          <button
            type="button"
            onClick={onPrint}
            className="flex items-center gap-1.5 px-3 py-2.5 border border-stone-200 hover:bg-stone-50 text-stone-600 font-bold rounded-xl transition-colors cursor-pointer"
          >
            <Printer size={15} /> Imprimir
          </button>
        )}

        {onExportPDF && (
          <button
            type="button"
            onClick={onExportPDF}
            className="flex items-center gap-1.5 px-3 py-2.5 border border-stone-200 hover:bg-stone-50 text-stone-600 font-bold rounded-xl transition-colors cursor-pointer"
          >
            <FileText size={15} /> Exportar PDF
          </button>
        )}

        {isEditing && onDuplicate && (
          <button
            type="button"
            onClick={onDuplicate}
            className="flex items-center gap-1.5 px-3 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold rounded-xl border border-amber-200 transition-colors cursor-pointer"
          >
            <Copy size={15} /> Duplicar Ficha
          </button>
        )}

        {onSaveAndContinue && (
          <button
            type="button"
            onClick={onSaveAndContinue}
            className="px-4 py-2.5 bg-stone-800 hover:bg-stone-900 text-white font-bold rounded-xl transition-colors cursor-pointer"
          >
            Salvar e Continuar
          </button>
        )}

        <button
          type="button"
          onClick={onSave}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          <Save size={16} /> Salvar
        </button>
      </div>
    </div>
  );
};

export default RecipeFooter;