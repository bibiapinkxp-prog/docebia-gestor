import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      {/* Sidebar Oficial */}
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

      {/* Conteúdo Principal + Header */}
      <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <Header onMenuButtonClick={toggleSidebar} />

        <main className="w-full flex-1 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {/* Ponto de renderização das páginas dos módulos */}
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;