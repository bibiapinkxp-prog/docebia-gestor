import React from 'react';
import { DeliveryData } from '../types/order.types';
import { Truck, Clock, Calendar, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../utils/orderCalculators';

interface Props {
  delivery: DeliveryData;
}

export function DeliveryCard({ delivery }: Props) {
  return (
    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2 text-xs">
      <div className="flex justify-between items-center font-black text-stone-900">
        <span className="flex items-center gap-1.5">
          <Truck size={15} className="text-rose-600" />
          {delivery.type === 'DELIVERY' ? 'Entrega em Domicílio' : 'Retirada no Local'}
        </span>
        <span className="text-emerald-700 font-extrabold">{formatCurrency(delivery.fee)}</span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-stone-600 font-semibold">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-stone-400" />
          <span>{delivery.deliveryDate}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-stone-400" />
          <span>{delivery.deliveryTime}</span>
        </div>
      </div>

      {delivery.addressNote && (
        <div className="flex items-start gap-1.5 text-[11px] text-amber-800 bg-amber-50/70 p-2 rounded-lg border border-amber-100">
          <AlertCircle size={13} className="shrink-0 mt-0.5" />
          <span>{delivery.addressNote}</span>
        </div>
      )}
    </div>
  );
}

export default DeliveryCard;