import React from 'react';
import { Building2, Phone, Mail, MapPin } from 'lucide-react';

interface SupplierProps {
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  totalPurchases?: number;
}

export function PurchaseSupplierCard({
  name,
  phone,
  email,
  address,
  totalPurchases = 0,
}: SupplierProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-100 text-slate-700 rounded-xl">
            <Building2 size={20} />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">{name}</h4>
            <p className="text-[11px] text-slate-400">{totalPurchases} compras realizadas</p>
          </div>
        </div>
      </div>

      <div className="space-y-1 text-xs text-slate-500 pt-2 border-t border-slate-100">
        {phone && (
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-slate-400" />
            <span>{phone}</span>
          </div>
        )}
        {email && (
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-slate-400" />
            <span>{email}</span>
          </div>
        )}
        {address && (
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-slate-400" />
            <span>{address}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default PurchaseSupplierCard;