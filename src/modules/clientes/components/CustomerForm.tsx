import React, { useState } from 'react';
import { Customer } from '../types/customer.types';
import { CustomerService, CreateCustomerDTO } from '../services/CustomerService';

interface CustomerFormProps {
  initialData?: Customer;
  onSuccess: (customer: Customer) => void;
  onCancel: () => void;
}

export const CustomerForm: React.FC<CustomerFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateCustomerDTO>({
    name: initialData?.name || '',
    phone: initialData?.phone || '',
    whatsapp: initialData?.whatsapp || initialData?.phone || '',
    email: initialData?.email || '',
    cpf: initialData?.cpf || '',
    notes: initialData?.notes || '',
    address: {
      street: initialData?.address?.street || '',
      number: initialData?.address?.number || '',
      complement: initialData?.address?.complement || '',
      neighborhood: initialData?.address?.neighborhood || '',
      city: initialData?.address?.city || 'São Vicente',
      state: initialData?.address?.state || 'SP',
      zipCode: initialData?.address?.zipCode || '',
    },
    preferences: {
      dietaryRestrictions: initialData?.preferences?.dietaryRestrictions || [],
      favoriteFlavors: initialData?.preferences?.favoriteFlavors || [],
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      address: {
        ...prev.address!,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let result: Customer;
      if (initialData?.id) {
        result = await CustomerService.update(initialData.id, formData);
      } else {
        result = await CustomerService.create(formData);
      }
      onSuccess(result);
    } catch (error) {
      console.error('Erro ao salvar cliente:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-xl font-bold text-slate-800">
          {initialData ? 'Editar Cliente' : 'Novo Cadastro de Cliente'}
        </h2>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          ✕
        </button>
      </div>

      {/* Dados Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Nome Completo *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm p-2 border"
            placeholder="Ex: Ana Maria"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Telefone *</label>
          <input
            type="text"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm p-2 border"
            placeholder="(13) 99999-0000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">WhatsApp</label>
          <input
            type="text"
            name="whatsapp"
            value={formData.whatsapp}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm p-2 border"
            placeholder="(13) 99999-0000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">E-mail</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm p-2 border"
            placeholder="cliente@email.com"
          />
        </div>
      </div>

      {/* Endereço */}
      <div className="border-t pt-4">
        <h3 className="text-md font-semibold text-slate-700 mb-3">Endereço de Entrega</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700">Rua / Logradouro</label>
            <input
              type="text"
              name="street"
              value={formData.address?.street}
              onChange={handleAddressChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Número</label>
            <input
              type="text"
              name="number"
              value={formData.address?.number}
              onChange={handleAddressChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Complemento</label>
            <input
              type="text"
              name="complement"
              value={formData.address?.complement}
              onChange={handleAddressChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border"
              placeholder="Apto, Bloco, etc."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Bairro</label>
            <input
              type="text"
              name="neighborhood"
              value={formData.address?.neighborhood}
              onChange={handleAddressChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Cidade / UF</label>
            <input
              type="text"
              name="city"
              value={`${formData.address?.city} - ${formData.address?.state}`}
              onChange={handleAddressChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border bg-slate-50"
            />
          </div>
        </div>
      </div>

      {/* Observações */}
      <div className="border-t pt-4">
        <label className="block text-sm font-medium text-slate-700">Observações Gerais</label>
        <textarea
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm p-2 border"
          placeholder="Ex: Prefere entregas no período da tarde. Alérgico a amendoim."
        />
      </div>

      {/* Ações */}
      <div className="flex justify-end gap-3 border-t pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 disabled:opacity-50"
        >
          {loading ? 'Salving...' : 'Salvar Cadastro'}
        </button>
      </div>
    </form>
  );
};