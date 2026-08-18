import React from 'react';
import { Venda, VendaFiltros } from '../types/venda.types';
import { formatarMoeda, formatarDataHora, formatarFormaPagamento, formatarCanal } from '../utils/vendaFormatters';
import { Eye, Ban } from 'lucide-react';

interface Props {
  vendas: Venda[];
  filtros: VendaFiltros;
  onFiltrosChange: (novosFiltros: VendaFiltros) => void;
  onSelecionarVenda: (venda: Venda) => void;
}

export const HistoricoVendasTable: React.FC<Props> = ({
  vendas,
  filtros,
  onFiltrosChange,
  onSelecionarVenda,
}) => {
  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 text-xs">
      {/* Filtros da Tabela */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-black text-slate-900 text-sm tracking-tight">📋 Histórico de Vendas Realizadas</h3>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Buscar por código ou cliente..."
            value={filtros.buscaRapida || ''}
            onChange={(e) => onFiltrosChange({ ...filtros, buscaRapida: e.target.value })}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 text-xs"
          />

          <select
            value={filtros.formaPagamento}
            onChange={(e) => onFiltrosChange({ ...filtros, formaPagamento: e.target.value as any })}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 text-xs"
          >
            <option value="todos">Todos os Pagamentos</option>
            <option value="pix">Pix</option>
            <option value="dinheiro">Dinheiro</option>
            <option value="debito">Débito</option>
            <option value="credito">Crédito</option>
          </select>
        </div>
      </div>

      {/* Tabela de Vendas */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-extrabold uppercase text-[10px]">
              <th className="p-3">Data</th>
              <th className="p-3">Venda</th>
              <th className="p-3">Cliente</th>
              <th className="p-3">Produtos</th>
              <th className="p-3">Total</th>
              <th className="p-3">Pagamento</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {vendas.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50/80 transition">
                <td className="p-3 text-[11px] font-bold text-slate-500">{formatarDataHora(v.dataHora)}</td>
                <td className="p-3 font-black text-pink-600">{v.codigoVenda}</td>
                <td className="p-3 font-extrabold text-slate-900">{v.cliente.nome}</td>
                <td className="p-3 text-slate-500">{v.itens.length} {v.itens.length === 1 ? 'item' : 'itens'}</td>
                <td className="p-3 font-black text-slate-900">{formatarMoeda(v.valorTotal)}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded-lg text-[10px]">
                    {formatarFormaPagamento(v.formaPagamento)}
                  </span>
                </td>
                <td className="p-3">
                  {v.status === 'paga' ? (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-extrabold rounded-md text-[10px]">
                      Pago
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-extrabold rounded-md text-[10px]">
                      Cancelada
                    </span>
                  )}
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => onSelecionarVenda(v)}
                    className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-900 transition"
                    title="Ver detalhes"
                  >
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};