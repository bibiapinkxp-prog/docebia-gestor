import React from 'react';

interface FilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  classificationFilter: string;
  onClassificationChange: (value: string) => void;
}

export function CustomerFilters({
  searchTerm,
  onSearchChange,
  classificationFilter,
  onClassificationChange,
}: FilterProps) {
  return (
    <div className="bg-white p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
      <div className="w-full sm:w-1/2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por nome, telefone ou e-mail..."
          className="w-full p-2.5 text-sm border border-stone-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
        />
      </div>

      <div className="w-full sm:w-auto flex gap-2">
        <select
          value={classificationFilter}
          onChange={(e) => onClassificationChange(e.target.value)}
          className="p-2.5 text-sm border border-stone-300 rounded-lg bg-white text-stone-700 focus:ring-pink-500"
        >
          <option value="">Todas as Classificações</option>
          <option value="NOVO">Novo</option>
          <option value="RECORRENTE">Recorrente</option>
          <option value="VIP">VIP</option>
          <option value="INATIVO">Inativo</option>
          <option value="EM_RISCO">Em Risco</option>
        </select>
      </div>
    </div>
  );
}