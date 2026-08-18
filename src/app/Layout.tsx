import React, { useState } from 'react';
import { Sidebar } from '../shared/components/layout/Sidebar';

interface LayoutProps {
  children?: React.ReactNode;
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPath = '/', onNavigate }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        currentPath={currentPath}
        onNavigate={onNavigate}
      />
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;