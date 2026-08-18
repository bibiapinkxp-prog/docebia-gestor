import React from 'react';
import { Customer } from '../types/customer.types';

interface CustomerProfileProps {
  customer: Customer;
  onEdit?: () => void;
  onClose?: () => void;
}

export const CustomerProfile: React.FC<CustomerProfileProps> = ({ customer, onEdit, onClose }) => {
  const stats = customer.stats || {
    totalOrders: 0,
    totalSpent: 0,
    averageTicket: 0,
    completedPurchasesCount: 0,
    lastOrderDate: undefined,
    favoriteProduct: undefined,
  };

  const points = customer.loyalty?.points || 0;

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 space-y-6">
      {/* Cabeçalho do Perfil */}
      <div className="flex justify-between items-start border-b pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-800">{customer.name}</h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                customer.classification === 'VIP'
                  ? 'bg-amber-100 text-amber-800'
                  : customer.classification === 'RECORRENTE'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {customer.classification}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Cadastrado em: {new Date(customer.createdAt).toLocaleDateString('pt-BR')}
          </p>
        </div>

        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={onEdit}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              Editar
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl font-bold px-2">
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Cards de Métricas do Histórico & Fidelidade */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
          <p className="text-xs font-medium text-pink-600 uppercase tracking-wide">Total de Pedidos</p>
          <p className="text-2xl font-extrabold text-pink-900 mt-1">{stats.totalOrders}</p>
        </div>

        <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
          <p className="text-xs font-medium text-emerald-600 uppercase tracking-wide">Total Gasto</p>
          <p className="text-2xl font-extrabold text-emerald-900 mt-1">
            R$ {stats.totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Ticket Médio</p>
          <p className="text-2xl font-extrabold text-blue-900 mt-1">
            R$ {stats.averageTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
          <p className="text-xs font-medium text-purple-600 uppercase tracking-wide">Pontos de Fidelidade</p>
          <p className="text-2xl font-extrabold text-purple-900 mt-1">{points} pts</p>
        </div>
      </div>

      {/* Detalhes Adicionais: Última Compra e Produto Favorito */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
        <div>
          <span className="text-xs font-semibold text-slate-500 uppercase">Última Compra:</span>
          <p className="text-sm font-medium text-slate-800 mt-0.5">
            {stats.lastOrderDate
              ? new Date(stats.lastOrderDate).toLocaleDateString('pt-BR')
              : 'Nenhuma compra registrada'}
          </p>
        </div>

        <div>
          <span className="text-xs font-semibold text-slate-500 uppercase">Produto Favorito:</span>
          <p className="text-sm font-medium text-slate-800 mt-0.5">
            {stats.favoriteProduct?.productName || 'Ainda não identificado'}
          </p>
        </div>
      </div>

      {/* Informações de Contato e Endereço */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-4">
        <div>
          <h3 className="text-sm font-bold text-slate-700 uppercase mb-2">Contato</h3>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>
              <strong className="text-slate-800">Telefone:</strong> {customer.phone}
            </li>
            <li>
              <strong className="text-slate-800">WhatsApp:</strong> {customer.whatsapp || customer.phone}
            </li>
            {customer.email && (
              <li>
                <strong className="text-slate-800">E-mail:</strong> {customer.email}
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-700 uppercase mb-2">Endereço</h3>
          {customer.address?.street ? (
            <p className="text-sm text-slate-600 leading-relaxed">
              {customer.address.street}, nº {customer.address.number}
              {customer.address.complement ? ` - ${customer.address.complement}` : ''}
              <br />
              {customer.address.neighborhood} - {customer.address.city}/{customer.address.state}
            </p>
          ) : (
            <p className="text-sm text-slate-400 italic">Endereço não cadastrado</p>
          )}
        </div>
      </div>

      {/* Observações */}
      {customer.notes && (
        <div className="border-t pt-4">
          <h3 className="text-sm font-bold text-slate-700 uppercase mb-1">Observações</h3>
          <p className="text-sm text-slate-600 bg-amber-50 p-3 rounded-md border border-amber-200">
            {customer.notes}
          </p>
        </div>
      )}
    </div>
  );
};