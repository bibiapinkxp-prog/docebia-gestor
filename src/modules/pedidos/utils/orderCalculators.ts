import { OrderItem, Order } from '../types/order.types';
import { Venda, TaxasVenda } from '../types/vendas.types';

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Recalcula o subtotal dos itens garantindo que quantidade * unitPrice seja respeitado
 */
export function calculateSubtotal(items: OrderItem[]): number {
  return roundMoney(
    (items || []).reduce((acc, item) => {
      const itemSubtotal = item.quantity * item.unitPrice;
      return acc + itemSubtotal;
    }, 0)
  );
}

export function calculateOrderTotal(
  subtotal: number,
  discount: number = 0,
  deliveryFee: number = 0
): number {
  const total = subtotal - discount + deliveryFee;
  return roundMoney(Math.max(0, total));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
}

/**
 * Converte um Pedido concluído em registro de Venda Financeira,
 * calculando o lucro estimado com base nas taxas de canal e custos dos insumos.
 */
export function convertOrderToVenda(
  order: Order,
  taxas: TaxasVenda,
  custoTotalIngredientes: number
): Venda {
  const valorTotal = order.total;
  const totalTaxasCalculado =
    taxas.totalTaxas > 0
      ? taxas.totalTaxas
      : roundMoney(
          valorTotal * (taxas.taxaPlataformaPorcentagem / 100) +
            taxas.taxaPagamento +
            taxas.outrasTaxas
        );

  const receitaLiquida = roundMoney(valorTotal - totalTaxasCalculado);
  const lucroEstimado = roundMoney(receitaLiquida - custoTotalIngredientes);

  return {
    id: order.id,
    codigoVenda: `#${order.orderNumber.toString().padStart(4, '0')}`,
    dataHora: order.createdAt,
    cliente: {
      id: order.customer.id,
      nome: order.customer.name,
      telefone: order.customer.phone,
    },
    itens: order.items.map((item) => ({
      produtoId: item.productId,
      nome: item.productName,
      precoUnitario: item.unitPrice,
      custoUnitario: 0,
      quantidade: item.quantity,
      descontoItem: 0,
      subtotal: item.subtotal,
    })),
    subtotal: order.subtotal,
    descontoGeral: order.discount,
    descontoTipo: 'brl',
    valorDescontoGeral: order.discount,
    taxas: {
      ...taxas,
      totalTaxas: totalTaxasCalculado,
    },
    valorTotal,
    receitaLiquida,
    custoTotalIngredientes,
    lucroEstimado,
    formaPagamento: order.paymentMethod,
    canalVenda: order.channel,
    status: order.status === 'CANCELADO' ? 'CANCELADA' : 'PAGA',
  };
}