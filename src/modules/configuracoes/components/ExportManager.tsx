import React, { useState } from 'react';
import { MultiModuleExporter } from '../export/MultiModuleExporter';

export function ExportManager() {
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const handleExportRecipes = () => {
    const recipes = MultiModuleExporter.getStorageData('@app_recipes_v1');
    if (recipes.length === 0) {
      // Exemplo de dados demonstrativos caso ainda não existam no localStorage
      const sample = [
        { id: '1', nome: 'Bolo de Pote Ninho com Nutella', rendimento: '10 un', custoTotal: 25.50, precoSugerido: 60.00 },
        { id: '2', nome: 'Brigadeiro Gourmet 15g', rendimento: '50 un', custoTotal: 18.20, precoSugerido: 50.00 }
      ];
      MultiModuleExporter.exportToCSV(sample, 'fichas_tecnicas');
    } else {
      MultiModuleExporter.exportToCSV(recipes, 'fichas_tecnicas');
    }
    showToast('Fichas Técnicas exportadas em CSV!');
  };

  const handleExportIngredients = () => {
    const ingredients = MultiModuleExporter.getStorageData('@app_ingredients_v1');
    if (ingredients.length === 0) {
      const sample = [
        { id: '1', ingrediente: 'Leite Condensado 395g', marca: 'Moça', unidade: 'un', precoUnidade: 6.50, estoqueAtual: 24 },
        { id: '2', ingrediente: 'Cacau em Pó 100%', marca: 'Harald', unidade: 'kg', precoUnidade: 42.00, estoqueAtual: 2.5 }
      ];
      MultiModuleExporter.exportToCSV(sample, 'lista_insumos');
    } else {
      MultiModuleExporter.exportToCSV(ingredients, 'lista_insumos');
    }
    showToast('Lista de Insumos exportada em CSV!');
  };

  const handleExportSales = () => {
    const sales = MultiModuleExporter.getStorageData('@app_sales_v1');
    if (sales.length === 0) {
      const sample = [
        { id: '101', data: '2026-04-10', cliente: 'Balcão', valorTotal: 45.00, formaPagamento: 'PIX', canal: 'Direto' },
        { id: '102', data: '2026-04-11', cliente: 'iFood Pedido #4401', valorTotal: 82.00, formaPagamento: 'iFood App', canal: 'iFood' }
      ];
      MultiModuleExporter.exportToCSV(sample, 'historico_vendas');
    } else {
      MultiModuleExporter.exportToCSV(sales, 'historico_vendas');
    }
    showToast('Histórico de Vendas exportado em CSV!');
  };

  const showToast = (msg: string) => {
    setExportStatus(msg);
    setTimeout(() => setExportStatus(null), 3000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-800">📤 Exportação de Dados</h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Exporte suas fichas técnicas, cadastros e relatórios para arquivos em formato planilha (Excel/CSV).
        </p>
      </div>

      {exportStatus && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold">
          ✅ {exportStatus}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card Fichas Técnicas */}
        <div
          onClick={handleExportRecipes}
          className="p-4 border border-stone-200 rounded-xl hover:border-rose-400 hover:bg-rose-50/20 transition-all cursor-pointer group"
        >
          <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">📋</span>
          <h4 className="text-xs font-bold text-stone-800">Fichas Técnicas</h4>
          <p className="text-[11px] text-stone-500 mt-1">
            Exportar receitas, custos e rendimento em planilha CSV.
          </p>
          <span className="inline-block mt-3 text-[10px] font-bold text-rose-600">
            Baixar CSV →
          </span>
        </div>

        {/* Card Lista de Insumos */}
        <div
          onClick={handleExportIngredients}
          className="p-4 border border-stone-200 rounded-xl hover:border-rose-400 hover:bg-rose-50/20 transition-all cursor-pointer group"
        >
          <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">🏷️</span>
          <h4 className="text-xs font-bold text-stone-800">Lista de Insumos</h4>
          <p className="text-[11px] text-stone-500 mt-1">
            Exportar tabela de ingredientes, estoque e preços de custo.
          </p>
          <span className="inline-block mt-3 text-[10px] font-bold text-rose-600">
            Baixar CSV →
          </span>
        </div>

        {/* Card Relatório de Vendas */}
        <div
          onClick={handleExportSales}
          className="p-4 border border-stone-200 rounded-xl hover:border-rose-400 hover:bg-rose-50/20 transition-all cursor-pointer group"
        >
          <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">📊</span>
          <h4 className="text-xs font-bold text-stone-800">Histórico de Vendas</h4>
          <p className="text-[11px] text-stone-500 mt-1">
            Exportar registros de pedidos, canais de venda e faturamento.
          </p>
          <span className="inline-block mt-3 text-[10px] font-bold text-rose-600">
            Baixar CSV →
          </span>
        </div>
      </div>
    </div>
  );
}

export default ExportManager;