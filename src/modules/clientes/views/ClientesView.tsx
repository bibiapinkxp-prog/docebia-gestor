import React, { useState, useMemo } from 'react';
import { Users, Plus, X } from 'lucide-react';
import { useCustomers } from '../hooks/useCustomers';
import { Customer } from '../types/customer.types';
import { CustomerSummary } from '../components/CustomerSummary';
import { CustomerAnalytics } from '../components/CustomerAnalytics';
import { CustomerFilters } from '../components/CustomerFilters';
import { CustomerCard } from '../components/CustomerCard';
import { CustomerForm } from '../components/CustomerForm';
import { CustomerProfile } from '../components/CustomerProfile';

export const ClientesView: React.FC = () => {
  const { customers, loading, refetch } = useCustomers();
  
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | undefined>(undefined);
  
  // Estados de Filtro
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [classificationFilter, setClassificationFilter] = useState<string>('');

  // Filtragem Dinâmica
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.includes(searchTerm) ||
        (customer.email && customer.email.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesClassification = classificationFilter
        ? customer.classification === classificationFilter
        : true;

      return matchesSearch && matchesClassification;
    });
  }, [customers, searchTerm, classificationFilter]);

  const handleOpenCreate = () => {
    setEditingCustomer(undefined);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setSelectedCustomer(null);
    refetch();
  };

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-pink-100 text-pink-600 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Gestão de Clientes (CRM)</h1>
            <p className="text-sm text-slate-500">Acompanhe histórico, vendas e fidelidade.</p>
          </div>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-xl font-semibold shadow-sm transition"
        >
          <Plus size={18} />
          Novo Cliente
        </button>
      </div>

      {/* Resumo Global e Analytics */}
      <CustomerSummary customers={customers} />
      <CustomerAnalytics customers={customers} />

      {/* Modal de Formulário (Criar / Editar) */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="w-full max-w-2xl my-8">
            <CustomerForm
              initialData={editingCustomer}
              onSuccess={handleFormSuccess}
              onCancel={() => setIsFormOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Modal / Painel de Perfil Detalhado */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="w-full max-w-3xl my-8">
            <CustomerProfile
              customer={selectedCustomer}
              onEdit={() => {
                const target = selectedCustomer;
                setSelectedCustomer(null);
                handleOpenEdit(target);
              }}
              onClose={() => setSelectedCustomer(null)}
            />
          </div>
        </div>
      )}

      {/* Filtros e Busca */}
      <CustomerFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        classificationFilter={classificationFilter}
        onClassificationChange={setClassificationFilter}
      />

      {/* Listagem de Clientes */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
          <p className="text-sm text-slate-500">Carregando clientes...</p>
        </div>
      ) : filteredCustomers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm space-y-3">
          <p className="text-base font-semibold text-slate-700">Nenhum cliente encontrado</p>
          <p className="text-xs text-slate-400">
            Tente ajustar os termos da busca ou cadastre um novo cliente.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCustomers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              onSelect={(c) => setSelectedCustomer(c)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientesView;