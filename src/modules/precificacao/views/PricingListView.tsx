import React, { useState } from 'react';
import { usePricing } from '../hooks/usePricing';
import { PricingCostsCard } from '../components/PricingCostsCard';
import { PricingSummary } from '../components/PricingSummary';
import { PricingScenarioCard } from '../components/PricingScenarioCard';
import { PricingAlerts } from '../components/PricingAlerts';
import { PricingFilters } from '../components/PricingFilters';
import { Calculator, Sparkles, Tag } from 'lucide-react';

export const PricingListView: React.FC = () => {
  const { products, loading } = usePricing();
  const [search, setSearch] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string>('1');

  if (loading) {
    return (
      <div className="p-8 text-center text-stone-500 font-bold text-xs">
        Carregando custos, taxas e calculando margens de venda...
      </div>
    );
  }

  const filteredProducts = products.filter((p) =>
    p.productName.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0];
  const directChannel = selectedProduct?.channels.find((c) => c.channelId === 'direta');

  return (
    <div className="p-4 md:p-6 space-y-6 bg-stone-100 min-h-screen text-xs text-stone-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-black text-stone-900 tracking-tight flex items-center gap-2">
            Precificação Inteligente <Sparkles size={18} className="text-rose-600" />
          </h1>
          <p className="text-xs font-semibold text-stone-500">
            Responda à pergunta: <strong>Por quanto devo vender este produto?</strong>
          </p>
        </div>
        <PricingFilters search={search} onSearchChange={setSearch} />
      </div>

      {/* Seleção de Produtos */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filteredProducts.map((prod) => (
          <button
            key={prod.id}
            onClick={() => setSelectedProductId(prod.id)}
            className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
              selectedProductId === prod.id
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <Tag size={14} />
            {prod.productName}
          </button>
        ))}
      </div>

      {selectedProduct && (
        <div className="space-y-5">
          {/* Alerta de Margem */}
          <PricingAlerts
            isAlertMargin={selectedProduct.isAlertMargin}
            desiredMargin={selectedProduct.desiredMarginPercent}
          />

          {/* Resumo da Precificação Base */}
          <PricingSummary
            desiredMarginPercent={selectedProduct.desiredMarginPercent}
            suggestedPriceDirect={directChannel?.suggestedPrice || selectedProduct.basePriceDirect}
            netProfit={directChannel?.netProfitValue || 0}
          />

          {/* Grid: Detalhamento do Custo + Comparativo dos Canais */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div>
              <h3 className="font-black text-stone-900 text-xs uppercase mb-2 flex items-center gap-1.5">
                <Calculator size={15} className="text-rose-600" /> Detalhamento de Custos
              </h3>
              <PricingCostsCard
                ingredientsCost={selectedProduct.ingredientsCost}
                packagingCost={selectedProduct.packagingCost}
                laborCost={selectedProduct.laborCost}
                operationalCost={selectedProduct.operationalCost}
                totalCostUnit={selectedProduct.totalCostUnit}
              />
            </div>

            <div className="lg:col-span-2">
              <PricingScenarioCard channels={selectedProduct.channels} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingListView;