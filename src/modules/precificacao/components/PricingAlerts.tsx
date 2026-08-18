import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface PricingAlertsProps {
  isAlertMargin: boolean;
  desiredMargin: number;
}

export const PricingAlerts: React.FC<PricingAlertsProps> = ({ isAlertMargin, desiredMargin }) => {
  if (!isAlertMargin && desiredMargin >= 30) return null;

  return (
    <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2.5 text-xs text-amber-800">
      <AlertTriangle size={18} className="text-amber-600 shrink-0" />
      <span>
        Atenção: A margem de lucro de <strong>{desiredMargin}%</strong> está abaixo do recomendado para confeitaria (30% a 50%).
      </span>
    </div>
  );
};