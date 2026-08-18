import React from 'react';
import { CustomerData } from '../types/order.types';
import { User, Phone, MapPin } from 'lucide-react';

interface Props {
  customer: CustomerData;
}

export function CustomerCard({ customer }: Props) {
  return (
    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5 text-xs">
      <div className="flex items-center gap-2 font-black text-stone-900">
        <User size={15} className="text-rose-600" />
        <span>{customer.name}</span>
      </div>
      {customer.phone && (
        <div className="flex items-center gap-2 font-medium text-stone-600">
          <Phone size={13} className="text-stone-400" />
          <span>{customer.phone}</span>
        </div>
      )}
      {customer.address && (
        <div className="flex items-start gap-2 font-medium text-stone-600">
          <MapPin size={13} className="text-stone-400 shrink-0 mt-0.5" />
          <span>
            {customer.address}
            {customer.neighborhood ? `, ${customer.neighborhood}` : ''}
            {customer.city ? ` - ${customer.city}` : ''}
          </span>
        </div>
      )}
    </div>
  );
}

export default CustomerCard;