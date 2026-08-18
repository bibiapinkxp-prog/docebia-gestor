import React, { useState } from 'react';
import { ScenarioParameters } from '../types/forecast.types';
import { Sliders, RefreshCw } from 'lucide-react';

interface ScenarioSimulatorViewProps {
  onSimulate: (params: ScenarioParameters) => void;
}

export const ScenarioSimulatorView: React.FC<ScenarioSimulatorViewProps> = ({ onSimulate }) => {
  const [demandGrowth, setDemandGrowth] = useState(10);
  const [costVariation, setCostVariation] = useState(0);

  const handleApply = () => {
    onSimulate({
      demandGrowthPercentage: demandGrowth,
      ingredientCostVariation: costVariation,
      capacityHours: 8,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 text-xs space-y-3">
      <h3 className="font-extrabold text-stone-900 text-sm flex items-center gap-2 border-b border-stone-100 pb-2">
        <Sliders size={18} className="text-amber-600" />
        Simulador de Cenarios ("E se...?")
      </h3>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between font-bold text-stone-700 mb-1">
            <span>Aumento de Vendas:</span>
            <span className="text-rose-600">+{demandGrowth}%</span>
          </div>
          <input
            type="range"
            min="-30"
            max="100"
            value={demandGrowth}
            onChange={(e) => setDemandGrowth(Number(e.target.value))}
            className="w-full accent-rose-600"
          />
        </div>

        <div>
          <div className="flex justify-between font-bold text-stone-700 mb-1">
            <span>Variacao no Custo de Insumos:</span>
            <span className="text-amber-600">{costVariation}%</span>
          </div>
          <input
            type="range"
            min="-20"
            max="50"
            value={costVariation}
            onChange={(e) => setCostVariation(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>

        <button
          onClick={handleApply}
          className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <RefreshCw size={14} /> Recalcular Cenario
        </button>
      </div>
    </div>
  );
};