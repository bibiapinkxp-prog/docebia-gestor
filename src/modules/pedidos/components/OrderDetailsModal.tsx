import React from 'react';
import { Order } from '../types/order.types';
import { CustomerCard } from './CustomerCard';
import { DeliveryCard } from './DeliveryCard';
import { PaymentCard } from './PaymentCard';
import { OrderItemsTable } from './OrderItemsTable';
import { OrderStatusBadge } from './OrderStatusBadge';
import { OrderTimeline } from './OrderTimeline';
import { X, CheckCircle2, FileText, ShoppingBag } from 'lucide-react';

interface OrderDetailsModalProps {
  isOpen: boolean;
  order: Order | null;
  onClose: () => void;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({
  isOpen,
  order,
  onClose,
}) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl border border-stone-200 shadow-xl overflow-hidden flex flex-col max-h-[90vh] text-xs">
        
        {/* Cabeçalho */}
        <div className="p-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-rose-500" />
            <span className="text-base font-black">Pedido #{order.orderNumber}</span>
            <OrderStatusBadge status={order.status} />
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-stone-800 rounded-lg text-stone-400 hover:text-white transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Corpo com Scroll */}
        <div className="p-5 overflow-y-auto space-y-4">
          
          {/* Timeline de Produção */}
          <OrderTimeline currentStatus={order.status} />

          {/* Cards de Detalhes (Cliente, Entrega e Pagamento) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <CustomerCard customer={order.customer} />
            <DeliveryCard delivery={order.delivery} />
            <PaymentCard
              method={order.paymentMethod}
              isPaid={order.isPaid}
              total={order.total}
              subtotal={order.subtotal}
              discount={order.discount}
              deliveryFee={order.deliveryFee}
            />
          </div>

          {/* Observações do Pedido */}
          {order.notes && (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-[11px] flex gap-2 items-start">
              <FileText size={14} className="shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold">Observações do Pedido:</strong>
                <p>{order.notes}</p>
              </div>
            </div>
          )}

          {/* Tabela de Itens */}
          <div>
            <h4 className="font-extrabold text-stone-800 mb-2 uppercase text-[10px] tracking-wider">
              Itens Solicitados
            </h4>
            <OrderItemsTable items={order.items} />
          </div>

          {/* Painel de Integração Automática DoceBia */}
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-wrap justify-between items-center gap-2 text-[11px]">
            <span className="font-bold text-stone-600">Tríplice Integração DoceBia:</span>
            <div className="flex gap-3 font-bold">
              <span className={`flex items-center gap-1 ${order.integratedToStock ? 'text-emerald-600' : 'text-stone-400'}`}>
                <CheckCircle2 size={12} /> Estoque
              </span>
              <span className={`flex items-center gap-1 ${order.integratedToFinance ? 'text-emerald-600' : 'text-stone-400'}`}>
                <CheckCircle2 size={12} /> Financeiro
              </span>
              <span className={`flex items-center gap-1 ${order.integratedToCustomer ? 'text-emerald-600' : 'text-stone-400'}`}>
                <CheckCircle2 size={12} /> Cliente (CRM)
              </span>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="p-3 bg-stone-50 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-200 hover:bg-stone-300 font-bold text-stone-800 rounded-xl cursor-pointer transition"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;