import React, { useState } from 'react';
import { Order, OrderItem, PaymentMethod, SalesChannel } from '../types/order.types';
import { orderService } from '../services/OrderService';
import { calculateSubtotal, calculateOrderTotal, formatCurrency } from '../utils/orderCalculators';
import { Plus, Trash2, Save, X, ShoppingBag } from 'lucide-react';

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

export function OrderForm({ onSuccess, onCancel }: Props) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  
  const [channel, setChannel] = useState<SalesChannel>('WHATSAPP');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PIX');
  const [deliveryType, setDeliveryType] = useState<'DELIVERY' | 'RETIRADA'>('DELIVERY');
  
  const [deliveryDate, setDeliveryDate] = useState(new Date().toISOString().split('T')[0]);
  const [deliveryTime, setDeliveryTime] = useState('17:00');
  const [deliveryFee, setDeliveryFee] = useState(7.0);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState('');

  // Itens em Montagem
  const [items, setItems] = useState<OrderItem[]>([
    {
      id: 'item_1',
      productId: 'p1',
      productName: 'Bolo de Pote Chocolate',
      unitPrice: 12.0,
      quantity: 1,
      subtotal: 12.0,
    },
  ]);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: `item_${Date.now()}`,
        productId: `p_${Date.now()}`,
        productName: 'Novo Produto / Doces',
        unitPrice: 10.0,
        quantity: 1,
        subtotal: 10.0,
      },
    ]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, field: keyof OrderItem, val: any) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: val };
          if (field === 'unitPrice' || field === 'quantity') {
            updated.subtotal = (updated.unitPrice || 0) * (updated.quantity || 0);
          }
          return updated;
        }
        return item;
      })
    );
  };

  const subtotal = calculateSubtotal(items);
  const total = calculateOrderTotal(subtotal, discount, deliveryFee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const orderPayload: Partial<Order> = {
      customer: {
        name: customerName || 'Cliente Balcão',
        phone: customerPhone,
        address: customerAddress,
      },
      items,
      subtotal,
      discount,
      deliveryFee: deliveryType === 'DELIVERY' ? deliveryFee : 0,
      total,
      paymentMethod,
      channel,
      delivery: {
        type: deliveryType,
        fee: deliveryType === 'DELIVERY' ? deliveryFee : 0,
        deliveryDate,
        deliveryTime,
      },
      notes,
    };

    orderService.saveOrder(orderPayload);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-md space-y-4 text-xs">
      <div className="flex justify-between items-center border-b border-stone-100 pb-3">
        <h3 className="font-black text-stone-900 text-sm flex items-center gap-2">
          <ShoppingBag size={16} className="text-rose-600" /> Criar Novo Pedido
        </h3>
        <button type="button" onClick={onCancel} className="p-1 text-stone-400 hover:text-stone-600">
          <X size={18} />
        </button>
      </div>

      {/* Dados do Cliente e Canal */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-stone-700 mb-1">Nome do Cliente *</label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-medium focus:border-rose-500 outline-none"
            placeholder="Ex: Maria Oliveira"
          />
        </div>
        <div>
          <label className="block font-bold text-stone-700 mb-1">Telefone / WhatsApp</label>
          <input
            type="text"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-medium focus:border-rose-500 outline-none"
            placeholder="(13) 99999-0000"
          />
        </div>
        <div>
          <label className="block font-bold text-stone-700 mb-1">Canal de Venda</label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value as SalesChannel)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-bold bg-white"
          >
            <option value="WHATSAPP">WhatsApp</option>
            <option value="IFOOD">iFood</option>
            <option value="INSTAGRAM">Instagram</option>
            <option value="BALCAO">Balcão / Presencial</option>
          </select>
        </div>
      </div>

      {/* Itens do Pedido */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="font-extrabold text-stone-800 text-[11px] uppercase tracking-wider">Produtos do Pedido</label>
          <button
            type="button"
            onClick={addItem}
            className="text-rose-600 font-bold flex items-center gap-1 hover:underline"
          >
            <Plus size={14} /> Adicionar Item
          </button>
        </div>

        {items.map((item) => (
          <div key={item.id} className="flex gap-2 items-center bg-stone-50 p-2 rounded-xl border border-stone-200">
            <input
              type="text"
              value={item.productName}
              onChange={(e) => updateItem(item.id, 'productName', e.target.value)}
              className="flex-1 p-2 border border-stone-200 rounded-lg font-bold bg-white"
              placeholder="Nome do produto"
            />
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
              className="w-16 p-2 border border-stone-200 rounded-lg text-center font-black bg-white"
            />
            <input
              type="number"
              step="0.5"
              value={item.unitPrice}
              onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
              className="w-24 p-2 border border-stone-200 rounded-lg text-right font-black bg-white"
            />
            <span className="w-24 text-right font-black text-stone-800">{formatCurrency(item.subtotal)}</span>
            <button type="button" onClick={() => removeItem(item.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* Entrega e Pagamento */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
        <div>
          <label className="block font-bold text-stone-700 mb-1">Modalidade</label>
          <select
            value={deliveryType}
            onChange={(e) => setDeliveryType(e.target.value as any)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-bold bg-white"
          >
            <option value="DELIVERY">Delivery</option>
            <option value="RETIRADA">Retirada no Local</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Taxa Entrega (R$)</label>
          <input
            type="number"
            step="0.5"
            disabled={deliveryType === 'RETIRADA'}
            value={deliveryFee}
            onChange={(e) => setDeliveryFee(parseFloat(e.target.value) || 0)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-black"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Desconto (R$)</label>
          <input
            type="number"
            step="0.5"
            value={discount}
            onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-black text-rose-600"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Forma Pagamento</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            className="w-full p-2.5 border border-stone-200 rounded-xl font-bold bg-white"
          >
            <option value="PIX">PIX</option>
            <option value="CARTAO_CREDITO">Cartão de Crédito</option>
            <option value="CARTAO_DEBITO">Cartão de Débito</option>
            <option value="DINHEIRO">Dinheiro</option>
          </select>
        </div>
      </div>

      {/* Resumo Final */}
      <div className="p-3 bg-stone-900 text-white rounded-xl flex justify-between items-center font-bold">
        <span>Total do Pedido:</span>
        <span className="text-base font-black text-emerald-400">{formatCurrency(total)}</span>
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-stone-100 font-bold text-stone-700 rounded-xl">
          Cancelar
        </button>
        <button type="submit" className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs flex items-center gap-1.5">
          <Save size={15} /> Finalizar & Confirmar Pedido
        </button>
      </div>
    </form>
  );
}

export default OrderForm;