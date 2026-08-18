import React, { useState } from 'react';
import { Venda } from '../types/venda.types';
import { formatarMoeda, formatarDataHora, formatarFormaPagamento, formatarCanal } from '../utils/vendaFormatters';
import { X, Printer, Ban, ShieldAlert } from 'lucide-react';

interface Props {
  venda: Venda | null;
  onClose: () => void;
  onCancelarVenda: (idVenda: string, motivo: string) => void;
}

export const DetalheVendaModal: React.FC<Props> = ({ venda, onClose, onCancelarVenda }) => {
  const [modalCancelarOpen, setModalCancelarOpen] = useState(false);
  const [motivo, setMotivo] = useState('');

  if (!venda) return null;

  const handleConfirmarCancelamento = () => {
    if (!motivo.trim()) {
      alert('Por favor, informe o motivo do cancelamento.');
      return;
    }
    onCancelarVenda(venda.id, motivo);
    setModalCancelarOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-center items-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-xs">
        {/* Topo do Modal */}
        <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center">
          <div>
            <h2 className="font-black text-sm tracking-tight">Venda {venda.codigoVenda}</h2>
            <p className="text-[10px] text-slate-400 font-semibold">{formatarDataHora(venda.dataHora)}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Status Alerta */}
          {venda.status === 'cancelada' && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl font-bold flex items-center gap-2">
              <ShieldAlert size={16} className="text-rose-600" />
              <span>Venda Cancelada. Motivo: "{venda.motivoCancelamento}"</span>
            </div>
          )}

          {/* Dados do Cliente & Canal */}
          <div className="grid grid-cols-2 gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div>
              <span className="text-[10px] text-slate-400 font-bold block">Cliente</span>
              <p className="font-black text-slate-900">{venda.cliente.nome}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block">Canal de Venda</span>
              <p className="font-black text-slate-900">{formatarCanal(venda.canalVenda)}</p>
            </div>
          </div>

          {/* Lista de Produtos */}
          <div>
            <h4 className="font-extrabold text-slate-800 mb-2">Produtos da Venda</h4>
            <div className="space-y-1.5">
              {venda.itens.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl font-bold">
                  <span>
                    {item.quantidade} × {item.nome}
                  </span>
                  <span className="font-black text-slate-900">{formatarMoeda(item.subtotal)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Resumo de Custos e Lucro Estimado por Venda */}
          <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-2 font-semibold">
            <div className="flex justify-between">
              <span className="text-slate-400">Subtotal:</span>
              <span>{formatarMoeda(venda.subtotal)}</span>
            </div>
            <div className="flex justify-between text-rose-400">
              <span>Desconto:</span>
              <span>- {formatarMoeda(venda.valorDescontoGeral)}</span>
            </div>
            <div className="flex justify-between text-amber-400">
              <span>Taxas de Plataforma/Entrega:</span>
              <span>- {formatarMoeda(venda.taxas.totalTaxas)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Custo dos Produtos (Ficha Técnica):</span>
              <span>- {formatarMoeda(venda.custoTotalIngredientes)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-800 font-black text-sm text-emerald-400">
              <span>Lucro Estimado na Venda:</span>
              <span>{formatarMoeda(venda.lucroEstimado)}</span>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl transition flex items-center gap-1.5"
            >
              <Printer size={14} /> Imprimir Comprovante
            </button>

            {venda.status === 'paga' && (
              <button
                onClick={() => setModalCancelarOpen(true)}
                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold rounded-xl transition flex items-center gap-1.5"
              >
                <Ban size={14} /> Cancelar / Estornar Venda
              </button>
            )}
          </div>

          {/* Modal Modal Confirmar Cancelamento */}
          {modalCancelarOpen && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-3 mt-3">
              <h5 className="font-black text-rose-900">Confirmar Estorno da Venda {venda.codigoVenda}</h5>
              <p className="text-[11px] text-rose-700 font-medium">
                Esta ação devolverá os itens vendidos ao estoque e estornará a entrada financeira no Fluxo de Caixa[cite: 9].
              </p>

              <textarea
                placeholder="Informe o motivo do estorno/cancelamento..."
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                className="w-full p-2 bg-white border border-rose-300 rounded-xl font-bold text-slate-800"
              />

              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setModalCancelarOpen(false)}
                  className="px-3 py-1.5 bg-slate-200 font-bold rounded-xl text-slate-700"
                >
                  Voltar
                </button>
                <button
                  onClick={handleConfirmarCancelamento}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-xl"
                >
                  Confirmar Estorno
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};