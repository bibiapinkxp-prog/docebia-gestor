import React from 'react';
import { DREStatement } from '../types';
import { formatCurrency } from '../utils/financialCalculations';
import { FileSpreadsheet } from 'lucide-react';

interface Props {
  dre: DREStatement;
}

export const DRECard: React.FC<Props> = ({ dre }) => {
  const getPercent = (value: number) => {
    if (!dre.receitaBruta) return '0.0%';
    return `${((value / dre.receitaBruta) * 100).toFixed(1)}%`;
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4 text-xs">
      <h3 className="font-extrabold text-sm text-stone-800 flex items-center gap-2 border-b border-stone-100 pb-3">
        <FileSpreadsheet size={18} className="text-rose-500" />
        Demonstração do Resultado do Exercício (DRE Simplificada)
      </h3>

      <div className="space-y-2 divide-y divide-stone-100 font-medium">
        <div className="flex justify-between pt-1">
          <span className="font-extrabold text-stone-800">RECEITA BRUTA</span>
          <span className="font-extrabold text-stone-800">{formatCurrency(dre.receitaBruta)} (100%)</span>
        </div>

        <div className="flex justify-between pt-2 text-stone-500 pl-3">
          <span>(-) Descontos Concedidos</span>
          <span>{formatCurrency(dre.descontos)} ({getPercent(dre.descontos)})</span>
        </div>

        <div className="flex justify-between pt-2 text-stone-500 pl-3">
          <span>(-) Taxas de Meios de Pagamento</span>
          <span>{formatCurrency(dre.taxas)} ({getPercent(dre.taxas)})</span>
        </div>

        <div className="flex justify-between pt-2 font-bold text-stone-800 bg-stone-50 p-2 rounded-lg">
          <span>(=) RECEITA LÍQUIDA</span>
          <span>{formatCurrency(dre.receitaLiquida)} ({getPercent(dre.receitaLiquida)})</span>
        </div>

        <div className="flex justify-between pt-2 text-rose-600 pl-3">
          <span>(-) Custo dos Produtos Vendidos (Ingredientes + Embalagens)</span>
          <span>{formatCurrency(dre.custoProdutosVendidos)} ({getPercent(dre.custoProdutosVendidos)})</span>
        </div>

        <div className="flex justify-between pt-2 font-bold text-stone-800 bg-stone-50 p-2 rounded-lg">
          <span>(=) LUCRO BRUTO</span>
          <span>{formatCurrency(dre.lucroBruto)} ({getPercent(dre.lucroBruto)})</span>
        </div>

        <div className="flex justify-between pt-2 text-stone-500 pl-3">
          <span>(-) Despesas Operacionais (Água, Luz, Gás, Aluguel)</span>
          <span>{formatCurrency(dre.despesasOperacionais)} ({getPercent(dre.despesasOperacionais)})</span>
        </div>

        <div className="flex justify-between pt-2 font-black text-rose-600 bg-rose-50 p-2.5 rounded-xl text-sm">
          <span>(=) LUCRO LÍQUIDO DO PERÍODO</span>
          <span>{formatCurrency(dre.lucroLiquido)} ({getPercent(dre.lucroLiquido)})</span>
        </div>
      </div>
    </div>
  );
};