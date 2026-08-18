import { useState, useEffect, useCallback } from 'react';
import { Venda, VendaDashboardMetrics, VendaFiltros, ProdutoVendaItem } from '../types/venda.types';
import { VendaService } from '../services/VendaService';

export const useVendas = () => {
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [metrics, setMetrics] = useState<VendaDashboardMetrics | null>(null);
  const [catalogo, setCatalogo] = useState<ProdutoVendaItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filtros, setFiltros] = useState<VendaFiltros>({
    periodo: 'mes',
    formaPagamento: 'todos',
    canalVenda: 'todos',
    status: 'todos',
  });

  const carregarDados = useCallback(() => {
    setLoading(true);
    const lista = VendaService.getVendas(filtros);
    const dashboard = VendaService.getDashboardMetrics();
    const produtos = VendaService.getProdutosCatalogo();

    setVendas(lista);
    setMetrics(dashboard);
    setCatalogo(produtos);
    setLoading(false);
  }, [filtros]);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const registrarVenda = (novaVenda: Omit<Venda, 'id' | 'codigoVenda' | 'dataHora' | 'status'>) => {
    const v = VendaService.registrarNovaVenda(novaVenda);
    carregarDados();
    return v;
  };

  const cancelarVenda = (idVenda: string, motivo: string) => {
    const res = VendaService.cancelarVenda(idVenda, motivo);
    carregarDados();
    return res;
  };

  return {
    vendas,
    metrics,
    catalogo,
    loading,
    filtros,
    setFiltros,
    registrarVenda,
    cancelarVenda,
    recarregar: carregarDados,
  };
};