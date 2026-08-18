import React from 'react';
import { X } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-xl space-y-4">
        <div className="flex justify-between items-center border-b border-stone-100 pb-3">
          <h3 className="font-extrabold text-stone-900 text-sm">{title}</h3>
          <button onClick={onClose} className="p-1 text-stone-400 hover:text-stone-600 rounded-lg cursor-pointer">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};