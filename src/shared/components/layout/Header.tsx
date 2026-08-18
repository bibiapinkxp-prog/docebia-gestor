import React from 'react';
import { useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const location = useLocation();
  const getPageTitle = (pathname: string) => {
    const titles: Record<string, string> = {
      '/dashboard': 'Dashboard Geral',
      '/produtos': 'Catálogo de Produtos',
      '/ingredientes': 'Gestão de Ingredientes',
      '/embalagens': 'Controle de Embalagens',
      '/fichas-tecnicas': 'Fichas Técnicas',
      '/precificacao': 'Calculadora de Precificação',
      '/estoque': 'Controle de Estoque',
      '/compras': 'Gestão de Compras',
      '/producao': 'Ordem de Produção',
      '/pedidos': 'Pedidos & Encomendas',
      '/financeiro': 'Fluxo Financeiro',
      '/clientes': 'Carteira de Clientes',
      '/relatorios': 'Relatórios Gerenciais',
      '/automacoes': 'Automações',
      '/configuracoes': 'Configurações do Sistema',
    };
    return titles[pathname] || 'DoceBia Gestor';
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <h2 className="text-lg font-bold text-slate-800">{getPageTitle(location.pathname)}</h2>
      <div className="flex items-center gap-3">
        <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all relative">
          🔔
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full"></span>
        </button>
        <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all">
          ⚙️
        </button>
      </div>
    </header>
  );
};