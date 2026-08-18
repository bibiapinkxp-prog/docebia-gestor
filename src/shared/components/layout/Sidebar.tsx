import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { NAVIGATION_ITEMS, NavigationItem } from '../../../core/config/navigation';

export interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen = false, 
  onClose = () => {},
  currentPath,
  onNavigate 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const activePath = currentPath || location.pathname;

  // Utilitário para renderizar ícones dinâmicos do Lucide
  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as unknown as Record<string, React.ElementType>)[iconName];
    return IconComponent ? <IconComponent className="h-5 w-5" /> : <LucideIcons.HelpCircle className="h-5 w-5" />;
  };

  const handleNavClick = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      navigate(path);
    }
    onClose();
  };

  return (
    <>
      {/* Overlay para Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Container da Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white border-r border-gray-200 dark:bg-gray-800 dark:border-gray-700 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header do Menu / Logo */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700">
          <span className="text-xl font-bold text-pink-600 dark:text-pink-400">DoceBia Gestor</span>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
            aria-label="Fechar menu"
          >
            <LucideIcons.X className="h-6 w-6" />
          </button>
        </div>

        {/* Lista de Navegação */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {NAVIGATION_ITEMS.map((item: NavigationItem) => {
            const isActive = activePath === item.path;

            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-pink-50 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700/50'
                }`}
              >
                {renderIcon(item.icon)}
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;