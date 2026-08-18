import React, { useState } from 'react';
import { useOrders } from '../hooks/useOrders';
import { useOrderEvents } from '../hooks/useOrderEvents';
import { OrderSummary } from '../components/OrderSummary';
import { OrderFilters } from '../components/OrderFilters';
import { OrderTable } from '../components/OrderTable';
import { OrderDetailsModal } from '../components/OrderDetailsModal';
import { OrderForm } from '../components/OrderForm';
import { CustomerCard } from '../components/CustomerCard';
import { DeliveryCard } from '../components/DeliveryCard';
import { PaymentCard } from '../components/PaymentCard';
import { OrderItemsTable } from '../components/OrderItemsTable';
import { CustomerHistory } from '../components/CustomerHistory';
import { OrderTimeline } from '../components/OrderTimeline';
import { Order, OrderStatus } from '../types/order.types';
import { formatCurrency } from '../utils/orderCalculators';
import { Plus, ShoppingBag, LayoutList, FilePlus, ArrowRight, XCircle } from 'lucide-react';

export const PedidosView: React.FC = () => {
  const {
    orders,
    summary,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    changeStatus,
    refresh,
  } = useOrders();

  const [viewMode, setViewMode] = useState<'LISTA' | 'NOVO_PEDIDO'>('LISTA');
  const [activeTab, setActiveTab] = useState<
    'CLIENTE' | 'PRODUTOS' | 'ENTREGA' | 'PAGAMENTO' | 'HISTORICO'
  >('CLIENTE');
  
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // 🔔 Escuta Eventos Globais via Bus do Sistema
  useOrderEvents({
    onOrderCreated: () => {
      refresh();
    },
    onOrderStatusChanged: () => {
      refresh();
    },
  });

  const handleOpenDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  return (
    <div className="p-4 md:p-6 space-y-5 bg-stone-100 min-h-screen text-xs text-stone-800">
      {/* Cabeçalho de Navegação e Ações rápidas */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-black text-stone-900 tracking-tight">Pedidos & Delivery</h1>
          <p className="text-xs font-semibold text-stone-500">
            Área de Vendas e Central Operacional do DoceBia Gestor
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('LISTA')}
            className={`px-3 py-2 rounded-xl font-bold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'LISTA'
                ? 'bg-stone-900 text-white'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <LayoutList size={15} /> Painel de Pedidos
          </button>
          <button
            onClick={() => setViewMode('NOVO_PEDIDO')}
            className={`px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'NOVO_PEDIDO'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
            }`}
          >
            <Plus size={16} /> Novo Pedido
          </button>
        </div>
      </div>

      {/* Dashboard de Indicadores em Tempo Real */}
      <OrderSummary summary={summary} />

      {/* MODO 1: Lista e Gerenciamento do Funil de Pedidos */}
      {viewMode === 'LISTA' && (
        <div className="space-y-4">
          <OrderFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />

          <OrderTable
            orders={orders}
            onSelectOrder={handleOpenDetails}
            onChangeStatus={changeStatus}
          />
        </div>
      )}

      {/* MODO 2: Formulário por Abas / Lançamento Completo */}
      {viewMode === 'NOVO_PEDIDO' && (
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Painel Principal com Navegação por Abas */}
          <div className="flex-1 bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="border-b border-stone-200 flex gap-4 pb-1 overflow-x-auto">
              {(['CLIENTE', 'PRODUTOS', 'ENTREGA', 'PAGAMENTO', 'HISTORICO'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2.5 border-b-2 font-black transition whitespace-nowrap cursor-pointer ${
                      activeTab === tab
                        ? 'border-rose-600 text-rose-600'
                        : 'border-transparent text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    {tab.charAt(0) + tab.slice(1).toLowerCase()}
                  </button>
                )
              )}
            </div>

            {/* Conteúdo Dinâmico conforme a Aba Selecionada */}
            {activeTab === 'CLIENTE' && (
              <div className="space-y-4">
                <h3 className="font-extrabold text-stone-900 text-sm">Dados e Perfil do Cliente</h3>
                <OrderForm
                  onSuccess={() => {
                    setViewMode('LISTA');
                    refresh();
                  }}
                  onCancel={() => setViewMode('LISTA')}
                />
              </div>
            )}

            {activeTab === 'PRODUTOS' && (
              <div className="space-y-3">
                <h3 className="font-extrabold text-stone-900 text-sm">Itens e Fichas Técnicas</h3>
                <p className="text-stone-500 font-medium">
                  Adicione produtos ao pedido ou consulte a disponibilidade de produção.
                </p>
                {selectedOrder && <OrderItemsTable items={selectedOrder.items} />}
              </div>
            )}

            {activeTab === 'ENTREGA' && (
              <div className="space-y-3">
                <h3 className="font-extrabold text-stone-900 text-sm">Logística e Delivery</h3>
                {selectedOrder && <DeliveryCard delivery={selectedOrder.delivery} />}
              </div>
            )}

            {activeTab === 'PAGAMENTO' && (
              <div className="space-y-3">
                <h3 className="font-extrabold text-stone-900 text-sm">Forma de Pagamento e Faturamento</h3>
                {selectedOrder && (
                  <PaymentCard
                    method={selectedOrder.paymentMethod}
                    isPaid={selectedOrder.isPaid}
                    total={selectedOrder.total}
                    subtotal={selectedOrder.subtotal}
                    discount={selectedOrder.discount}
                    deliveryFee={selectedOrder.deliveryFee}
                  />
                )}
              </div>
            )}

            {activeTab === 'HISTORICO' && (
              <div className="space-y-3">
                <h3 className="font-extrabold text-stone-900 text-sm">Histórico de Pedidos Anteriores</h3>
                <CustomerHistory
                  orders={orders}
                  customerPhone={selectedOrder?.customer.phone}
                />
              </div>
            )}
          </div>

          {/* Resumo Lateral em Tempo Real */}
          <div className="w-full lg:w-80 bg-stone-900 text-white p-4 rounded-2xl flex flex-col gap-3 justify-between shadow-md">
            <div className="space-y-3">
              <h4 className="font-black text-sm border-b border-stone-800 pb-2 flex items-center gap-2">
                <ShoppingBag size={16} className="text-rose-500" /> Resumo da Venda
              </h4>
              <div className="flex justify-between text-stone-300">
                <span>Subtotal:</span>
                <span className="font-bold text-white">{formatCurrency(180)}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>Desconto:</span>
                <span className="font-bold">- {formatCurrency(10)}</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Taxa Entrega:</span>
                <span className="font-bold text-white">{formatCurrency(15)}</span>
              </div>
              <div className="flex justify-between text-base font-black border-t border-stone-800 pt-2 text-emerald-400">
                <span>Total Final:</span>
                <span>{formatCurrency(185)}</span>
              </div>
              <div className="border-t border-stone-800 pt-2 text-[11px]">
                <span className="text-stone-400 block font-bold">Margem / Lucro Estimado:</span>
                <p className="font-black text-emerald-400 text-xs">R$ 102,30 (55,3%)</p>
              </div>
            </div>

            <button
              onClick={() => setViewMode('LISTA')}
              className="w-full py-2.5 bg-stone-800 hover:bg-stone-700 font-bold rounded-xl text-stone-300 transition text-center cursor-pointer"
            >
              Voltar para Lista
            </button>
          </div>
        </div>
      )}

      {/* Modal de Detalhes do Pedido */}
      <OrderDetailsModal
        isOpen={isDetailsOpen}
        order={selectedOrder}
        onClose={() => setIsDetailsOpen(false)}
      />
    </div>
  );
};

export default PedidosView;