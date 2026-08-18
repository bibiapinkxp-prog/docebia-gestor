import React from 'react';
import { X } from 'lucide-react';
import { PackagingItem } from '../types/package.types';
import { PackageForm } from './PackageForm';

interface PackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<PackagingItem, 'id' | 'status' | 'createdAt' | 'updatedAt'> & { id?: string }) => void;
  initialData?: PackagingItem | null;
}

export function PackageModal({ isOpen, onClose, onSave, initialData }: PackageModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-rose-100 max-w-lg w-full p-6 shadow-xl space-y-4">
        {/* Cabeçalho do Modal */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h3 className="text-base font-bold text-stone-800">
            {initialData ? 'Editar Embalagem' : 'Cadastrar Nova Embalagem'}
          </h3>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 p-1 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Corpo do Modal (Formulário) */}
        <PackageForm
          initialData={initialData}
          onSubmit={(data) => {
            onSave(data);
            onClose();
          }}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

export default PackageModal;