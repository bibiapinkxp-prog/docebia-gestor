import React from 'react';
import { DashboardQuickActions, QuickAction } from '../components/DashboardQuickActions';
import { DashboardWidget } from '../components/DashboardWidget';
import { Zap } from 'lucide-react';

export function QuickActionWidget({ actions, onNavigate }: { actions?: QuickAction[]; onNavigate?: (path: string) => void }) {
  return (
    <DashboardWidget
      title="Ações Rápidas"
      subtitle="Atalhos do sistema"
      icon={<Zap size={18} />}
    >
      <DashboardQuickActions actions={actions} onNavigate={onNavigate} />
    </DashboardWidget>
  );
}

export default QuickActionWidget;