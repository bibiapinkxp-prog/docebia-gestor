import React from 'react';
import { PaymentMethod } from '../types/order.types';
import { formatCurrency } from '../utils/orderCalculators';
import { CreditCard, CheckCircle, Clock } from 'lucide-react';

interface Props {
  method: PaymentMethod;
  isPaid: boolean;
  total: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
}

export function PaymentCard({
  method,
  isPaid,
  total,
  subtotal,
  discount,
  deliveryFee,
}: Props) {
  return (
    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2 text-xs">
      <div className="flex justify-between items-center font-black text-stone-900">
        <span className="flex items-center gap-1.5">
          <CreditCard size={15} className="text-rose-600" />
          {method.replace('_', ' ')}
        </span>
        <span
          className={`px-2 py-0.5 rounded-md text-[9px] font-black flex items-center gap-1 ${
            isPaid
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {isPaid ? <CheckCircle size={10} /> : <Clock size={10} />}
          {isPaid ? 'Pago' : 'Pendente'}
        </span>
      </div>

      <div className="space-y-1 text-[11px] text-stone-600 border-t border-stone-200 pt-1.5 font-semibold">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-rose-600">
            <span>Desconto:</span>
            <span>- {formatCurrency(discount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Taxa Entrega:</span>
          <span>+ {formatCurrency(deliveryFee)}</span>
        </div>
        <div className="flex justify-between font-black text-xs text-stone-900 border-t border-stone-200 pt-1">
          <span>Total:</span>
          <span className="text-emerald-600">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}

export default PaymentCard;