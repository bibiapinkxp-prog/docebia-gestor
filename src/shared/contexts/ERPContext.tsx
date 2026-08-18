import React, { createContext, useContext, useState, useEffect } from 'react';

// Tipagem dos Tipos Core
export interface Produto {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  estoque: number;
}

export interface Cliente {
  id: string;
  nome: string;
  telefone: string;
  email: string;
}

export interface Pedido {
  id: string;
  clienteId: string;
  valorTotal: number;
  status: 'pendente' | 'em_producao' | 'entregue' | 'cancelado';
  data: string;
}

interface ERPContextData {
  produtos: Produto[];
  clientes: Cliente[];
  pedidos: Pedido[];
  loading: boolean;
  adicionarProduto: (produto: Omit<Produto, 'id'>) => void;
  adicionarCliente: (cliente: Omit<Cliente, 'id'>) => void;
  adicionarPedido: (pedido: Omit<Pedido, 'id'>) => void;
}

// Inicialização segura do Contexto com valores padrão
const ERPContext = createContext<ERPContextData>({
  produtos: [],
  clientes: [],
  pedidos: [],
  loading: false,
  adicionarProduto: () => {},
  adicionarCliente: () => {},
  adicionarPedido: () => {},
});

export const ERPProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Carregamento resiliente (Simulação de backend / LocalStorage fallback)
    const carregarDadosIniciais = async () => {
      try {
        setLoading(true);
        // Exemplo de fallback com dados simulados/iniciais seguros
        const mockProdutos: Produto[] = [
          { id: '1', nome: 'Bolo de Pote Banoffee', preco: 12.0, categoria: 'Bolos de Pote', estoque: 25 },
          { id: '2', nome: 'Mini Pudim Gourmet', preco: 8.5, categoria: 'Pudins', estoque: 15 },
        ];
        const mockClientes: Cliente[] = [
          { id: '1', nome: 'Cliente Exemplo', telefone: '(13) 99999-9999', email: 'contato@cliente.com' },
        ];

        setProdutos(mockProdutos);
        setClientes(mockClientes);
        setPedidos([]);
      } catch (error) {
        console.error('Erro ao carregar dados do ERP:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarDadosIniciais();
  }, []);

  const adicionarProduto = (novo: Omit<Produto, 'id'>) => {
    const item: Produto = { ...novo, id: String(Date.now()) };
    setProdutos((prev) => [...(prev || []), item]);
  };

  const adicionarCliente = (novo: Omit<Cliente, 'id'>) => {
    const item: Cliente = { ...novo, id: String(Date.now()) };
    setClientes((prev) => [...(prev || []), item]);
  };

  const adicionarPedido = (novo: Omit<Pedido, 'id'>) => {
    const item: Pedido = { ...novo, id: String(Date.now()) };
    setPedidos((prev) => [...(prev || []), item]);
  };

  return (
    <ERPContext.Provider
      value={{
        produtos: produtos ?? [],
        clientes: clientes ?? [],
        pedidos: pedidos ?? [],
        loading,
        adicionarProduto,
        adicionarCliente,
        adicionarPedido,
      }}
    >
      {children}
    </ERPContext.Provider>
  );
};

// Hook de consumo seguro
export const useERP = () => {
  const context = useContext(ERPContext);
  if (!context) {
    console.warn('useERP deve ser usado dentro de um ERPProvider. Retornando estado padrão.');
    return {
      produtos: [],
      clientes: [],
      pedidos: [],
      loading: false,
      adicionarProduto: () => {},
      adicionarCliente: () => {},
      adicionarPedido: () => {},
    };
  }
  return context;
};