import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  DollarSign, 
  ClipboardList, 
  CircleDollarSign, 
  Settings,
  ShoppingCart,
  Users,
  BookOpen,
  Boxes,
  Award,
  ClipboardCheck,
  ChefHat,
  Calculator,
  Truck,
  Percent,
  Warehouse,
  FileCheck,
  Hourglass,
  BadgeAlert,
  ArrowUpDown,
  CreditCard,
  PieChart,
  FileBarChart
} from 'lucide-react';
import React from 'react';

export interface NavigationItem {
  id: string;
  title: string;
  path: string;
  icon: string;
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { id: 'dashboard', title: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { id: 'pedidos', title: 'Pedidos', path: '/pedidos', icon: 'ShoppingCart' },
  { id: 'clientes', title: 'Clientes', path: '/clientes', icon: 'Users' },
  { id: 'produtos', title: 'Produtos', path: '/produtos', icon: 'Package' },
  { id: 'ingredientes', title: 'Ingredientes', path: '/ingredientes', icon: 'Utensils' },
  { id: 'embalagens', title: 'Embalagens', path: '/embalagens', icon: 'Box' },
  { id: 'fichas-tecnicas', title: 'Fichas Técnicas', path: '/fichas-tecnicas', icon: 'FileText' },
  { id: 'precificacao', title: 'Precificação', path: '/precificacao', icon: 'DollarSign' },
  { id: 'estoque', title: 'Estoque', path: '/estoque', icon: 'Archive' },
  { id: 'compras', title: 'Compras', path: '/compras', icon: 'ShoppingBag' },
  { id: 'producao', title: 'Produção', path: '/producao', icon: 'ChefHat' },
  { id: 'planejamento', title: 'Planejamento', path: '/planejamento', icon: 'Calendar' },
  { id: 'financeiro', title: 'Financeiro', path: '/financeiro', icon: 'TrendingUp' },
  { id: 'vendas', title: 'Vendas', path: '/vendas', icon: 'Receipt' },
  { id: 'relatorios', title: 'Relatórios', path: '/relatorios', icon: 'BarChart3' },
  { id: 'automacoes', title: 'Automações', path: '/automacoes', icon: 'Zap' },
  { id: 'assistente', title: 'Assistente IA', path: '/assistente', icon: 'Bot' },
  { id: 'configuracoes', title: 'Configurações', path: '/configuracoes', icon: 'Settings' },
];
