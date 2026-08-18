import React from 'react';
import { AlertCenter } from '../components/AlertCenter';
import { SystemAlert } from '../types';

export function AlertWidget({ alerts = [] }: { alerts?: SystemAlert[] }) {
  return <AlertCenter alerts={alerts} />;
}

export default AlertWidget;