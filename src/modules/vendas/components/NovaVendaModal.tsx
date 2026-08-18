import React, { useState } from 'react';
import { ProdutoVendaItem, ClienteVenda, FormaPagamento, CanalVenda, Venda } from '../types/venda.types';
import { formatarMoeda } from '../utils/vendaFormatters';
import { X, Search, AlertTriangle, Plus, Minus, UserCheck, UserPlus, CreditCard, ShoppingCart } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  catalogoProdutos: ProdutoVendaItem[];
  onSalvarVenda: (vendaData: Omit<Venda, 'id' | 'codigoVenda' | 'dataHora' | 'status'>) => void;
}

interface ItemCarrinho {
  produtoId: string;
  nome: string;
  precoUnitario: number;
  quantidade: number;
}

export const NovaVendaModal: React.FC<Props> = ({ isOpen, onClose, catalogoProdutos, onSalvarVenda }) => {
  if (!isOpen) return null;

  // Estado do Form
  const [tipoCliente, setTipoCliente] = useState<'anonimo' | 'cadastrado'>('anonimo');
  const [cliente, setCliente] = useState<ClienteVenda>({ nome: 'Consumidor não identificado' });
  const [buscaProduto, setBuscaProduto] = useState('');
  const [carrinho, setCarrinho] = useState<ProdutoVendaItem[]>([]);
  const [descontoTipo, setDescontoTipo] = useState<'brl' | 'percentual'>('brl');
  const [descontoValorInput, setDescontoValorInput] = useState<number>(0);
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>('pix');
  const [canalVenda, setCanalVenda] = useState<CanalVenda>('retirada');
  const [taxaIfoodPercentual, setTaxaIfoodPercentual] = useState<number>(canalVenda === 'ifood' ? 27 : 0);
  const [taxaEntrega, setTaxaEntrega] = useState<number>(0);
  const [erroEstoque, setErroEstoque] = useState<string | null>(null);

  // Adicionar Produto ao Carrinho
  const adicionarAoCarrinho = (prod: ProdutoVendaItem) => {
    setErroEstoque(null);
    const itemExistente = carrinho.find((i) => i.produtoId === prod.produtoId);
    const qtdAtual = itemExistente ? itemExistente.quantidade : 0;

    if (qtdAtual + 1 > prod.estoqueAtual) {
      setErroEstoque(`⚠️ Estoque insuficiente. Disponível: ${prod.estoqueAtual} unidades de "${prod.nome}".`);
      return;
    }

    if (itemExistente) {
      setCarrinho(
        carrinho.map((i) =>
          i.produtoId === prod.produtoId
            ? { ...i, quantidade: i.quantidade + 1, subtotal: (i.quantidade + 1) * i.precoUnitario }
            : i
        )
      );
    } else {
      setCarrinho([...carrinho, { ...prod, quantidade: 1, subtotal: prod.precoUnitario }]);
    }
  };

  const alterarQuantidade = (produtoId: string, delta: number) => {
    setErroEstoque(null);
    const item = carrinho.find((i) => i.produtoId === produtoId);
    if (!item) return;

    const novaQtd = item.quantidade + delta;
    if (novaQtd <= 0) {
      setCarrinho(carrinho.filter((i) => i.produtoId !== produtoId));
      return;
    }

    if (novaQtd > item.estoqueAtual) {
      setErroEstoque(`⚠️ Estoque insuficiente. Disponível: ${item.estoqueAtual} unidades.`);
      return;
    }

    setCarrinho(
      carrinho.map((i) =>
        i.produtoId === produtoId
          ? { ...i, quantidade: novaQtd, subtotal: novaQtd * i.precoUnitario }
          : i
      )
    );
  };

  // Cálculos Financeiros
  const subtotal = carrinho.reduce((sum, item) => sum + item.subtotal, 0);
  
  let valorDesconto = 0;
  if (descontoTipo === 'brl') {
    valorDesconto = Math.min(descontoValorInput, subtotal);
  } else {
    valorDesconto = (subtotal * Math.min(descontoValorInput, 100)) / 100;
  }

  const taxaPlataformaValor = canalVenda === 'ifood' ? (subtotal * taxaIfoodPercentual) / 100 : 0;
  const totalTaxas = taxaPlataformaValor + taxaEntrega;
  const valorTotalFinal = Math.max(0, subtotal - valorDesconto + taxaEntrega);
  const receitaLiquida = Math.max(0, valorTotalFinal - taxaPlataformaValor);
  
  const custoTotalIngredientes = carrinho.reduce((sum, item) => sum + item.custoUnitario * item.quantidade, 0);
  const lucroEstimado = receitaLiquida - custoTotalIngredientes;

  const handleFinalizarVenda = () => {
    if (carrinho.length === 0) {
      alert('Adicione pelo menos um produto ao carrinho!');
      return;
    }

    onSalvarVenda({
      cliente,
      itens: carrinho,
      subtotal,
      descontoGeral: descontoValorInput,
      descontoTipo,
      valorDescontoGeral: valorDesconto,
      taxas: {
        taxaPlataformaPorcentagem: taxaIfoodPercentual,
        taxaPlataformaValor,
        taxaEntrega,
        taxaPagamento: 0,
        outrasTaxas: 0,
        totalTaxas,
      },
      valorTotal: valorTotalFinal,
      receitaLiquida,
      custoTotalIngredientes,
      lucroEstimado,
      formaPagamento,
      canalVenda,
    });

    onClose();
  };

  const produtosFiltrados = catalogoProdutos.filter(
    (p) =>
      p.nome.toLowerCase().includes(buscaProduto.toLowerCase()) ||
      p.categoria.toLowerCase().includes(buscaProduto.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-center items-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-xs">
        {/* Cabeçalho do Modal */}
        <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-pink-400" />
            <h2 className="font-black text-sm tracking-tight">Nova Venda (PDV Instantâneo)</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Lado Esquerdo: Seleção de Produtos & Cliente */}
          <div className="lg:col-span-7 space-y-4">
            {/* Seção Cliente */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
              <span className="font-extrabold text-slate-700 block">👤 Cliente da Venda</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTipoCliente('anonimo');
                    setCliente({ nome: 'Consumidor não identificado' });
                  }}
                  className={`flex-1 py-1.5 rounded-xl font-bold border transition ${
                    tipoCliente === 'anonimo'
                      ? 'bg-pink-600 text-white border-pink-600'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  Não Identificado
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTipoCliente('cadastrado');
                    setCliente({ nome: 'Maria Silva', telefone: '(13) 99887-1122' });
                  }}
                  className={`flex-1 py-1.5 rounded-xl font-bold border transition ${
                    tipoCliente === 'cadastrado'
                      ? 'bg-pink-600 text-white border-pink-600'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  Cliente Cadastrado
                </button>
              </div>

              {tipoCliente === 'cadastrado' && (
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 flex justify-between items-center">
                  <div>
                    <p className="font-black text-slate-900">{cliente.nome}</p>
                    <p className="text-[10px] text-slate-400 font-bold">{cliente.telefone}</p>
                  </div>
                  <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">
                    Cliente Ativo
                  </span>
                </div>
              )}
            </div>

            {/* Busca de Produtos */}
            <div className="space-y-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar produto por nome ou categoria..."
                  value={buscaProduto}
                  onChange={(e) => setBuscaProduto(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800"
                />
              </div>

              {/* Erro de Estoque Alerta */}
              {erroEstoque && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl font-bold flex items-center gap-2 text-[11px]">
                  <AlertTriangle size={15} className="text-rose-600 shrink-0" />
                  <span>{erroEstoque}</span>
                </div>
              )}

              {/* Lista do Catálogo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                {produtosFiltrados.map((prod) => (
                  <div
                    key={prod.produtoId}
                    onClick={() => adicionarAoCarrinho(prod)}
                    className="p-3 bg-white hover:bg-pink-50/50 rounded-2xl border border-slate-200 cursor-pointer transition flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-[9px] font-black uppercase text-pink-600 bg-pink-50 px-1.5 py-0.5 rounded-md">
                        {prod.categoria}
                      </span>
                      <p className="font-extrabold text-slate-900 mt-1">{prod.nome}</p>
                    </div>

                    <div className="flex justify-between items-end mt-2">
                      <span className="font-black text-slate-900 text-xs">{formatarMoeda(prod.precoUnitario)}</span>
                      <span
                        className={`text-[10px] font-bold ${
                          prod.estoqueAtual < 5 ? 'text-rose-600' : 'text-slate-400'
                        }`}
                      >
                        Estoque: {prod.estoqueAtual} un
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lado Direito: Resumo do Carrinho & Pagamento */}
          <div className="lg:col-span-5 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <h3 className="font-black text-slate-900 border-b border-slate-200 pb-2">🛒 Itens da Venda</h3>

              {carrinho.length === 0 ? (
                <p className="text-center py-6 text-slate-400 font-bold">Nenhum produto adicionado.</p>
              ) : (
                <div className="space-y-2 max-h-40 overflow-y-auto">
              {carrinho.map((item: ItemCarrinho) => (                    <div key={item.produtoId} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200">
                      <div>
                        <p className="font-bold text-slate-900">{item.nome}</p>
                        <p className="text-[10px] text-slate-400 font-semibold">{formatarMoeda(item.precoUnitario)} un</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => alterarQuantidade(item.produtoId, -1)}
                          className="p-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-black text-slate-900 px-1">{item.quantidade}</span>
                        <button
                          type="button"
                          onClick={() => alterarQuantidade(item.produtoId, 1)}
                          className="p-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Desconto & Canal */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Desconto</label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min="0"
                      value={descontoValorInput}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescontoValorInput(Number(e.target.value))}                      className="w-full p-1.5 bg-white border border-slate-200 rounded-xl font-extrabold text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setDescontoTipo(descontoTipo === 'brl' ? 'percentual' : 'brl')}
                      className="px-2 bg-slate-200 hover:bg-slate-300 font-black rounded-xl"
                    >
                      {descontoTipo === 'brl' ? 'R$' : '%'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Canal de Venda</label>
                  <select
                    value={canalVenda}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {                      const canal = e.target.value as CanalVenda;
                      setCanalVenda(canal);
                      setTaxaIfoodPercentual(canal === 'ifood' ? 27 : 0);
                    }}
                    className="w-full p-1.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-800"
                  >
                    <option value="retirada">Retirada / Balcão</option>
                    <option value="entrega_propria">Entrega Própria</option>
                    <option value="delivery">Delivery</option>
                    <option value="ifood">iFood (27%)</option>
                  </select>
                </div>
              </div>

              {/* Forma de Pagamento */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">Forma de Pagamento</label>
                <select
                  value={formaPagamento}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormaPagamento(e.target.value as FormaPagamento)}                  className="w-full p-1.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-800"
                >
                  <option value="pix">Pix</option>
                  <option value="dinheiro">Dinheiro</option>
                  <option value="debito">Cartão de Débito</option>
                  <option value="credito">Cartão de Crédito</option>
                  <option value="transferencia">Transferência</option>
                </select>
              </div>

              {/* Resumo Financeiro */}
              <div className="p-3 bg-white rounded-2xl border border-slate-200 space-y-1 font-semibold">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span>{formatarMoeda(subtotal)}</span>
                </div>
                {valorDesconto > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Desconto:</span>
                    <span>- {formatarMoeda(valorDesconto)}</span>
                  </div>
                )}
                {canalVenda === 'ifood' && (
                  <div className="flex justify-between text-amber-600">
                    <span>Taxa iFood ({taxaIfoodPercentual}%):</span>
                    <span>- {formatarMoeda(taxaPlataformaValor)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-900 font-black text-sm pt-1 border-t border-slate-100">
                  <span>Total do Cliente:</span>
                  <span>{formatarMoeda(valorTotalFinal)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 text-[10px] font-extrabold pt-1">
                  <span>Lucro Estimado Real:</span>
                  <span>{formatarMoeda(lucroEstimado)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinalizarVenda}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-md transition cursor-pointer text-xs"
            >
              Confirmar & Concluir Venda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};