import React from 'react';
import { BookOpen, Plus, Download } from 'lucide-react';

interface RecipeHeaderProps {
  onNewRecipe: () => void;
  onExport?: () => void;
}

export const RecipeHeader: React.FC<RecipeHeaderProps> = ({ onNewRecipe, onExport }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-stone-800 flex items-center gap-2">
          <BookOpen className="text-rose-500" size={28} />
          Fichas Técnicas
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Cadastre e gerencie a composição, rendimento, custos e modo de preparo dos seus produtos.
        </p>
      </div>

      <div className="flex items-center gap-2">
        {onExport && (
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Download size={16} />
            Exportar
          </button>
        )}
        <button
          onClick={onNewRecipe}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus size={16} />
          Nova Ficha Técnica
        </button>
      </div>
    </div>
  );
};

export default RecipeHeader;