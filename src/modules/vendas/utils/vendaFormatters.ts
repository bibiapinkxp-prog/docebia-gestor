export const formatarMoeda = (valor: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor || 0);
};

export const formatarDataHora = (isoDate: string): string => {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatarCanal = (canal: string): string => {
  if (!canal) return 'Outro';
  const c = canal.toUpperCase();
  const canais: Record<string, string> = {
    IFOOD: 'iFood',
    WHATSAPP: 'WhatsApp',
    INSTAGRAM: 'Instagram',
    BALCAO: 'Balcão / Loja',
    RETIRADA: 'Retirada',
    TELEFONE: 'Telefone',
    DELIVERY: 'Delivery Próprio',
    OUTRO: 'Outros',
  };
  return canais[c] || canal;
};

export const formatarFormaPagamento = (forma: string): string => {
  if (!forma) return 'Outro';
  const f = forma.toUpperCase();
  const formas: Record<string, string> = {
    PIX: 'Pix',
    DINHEIRO: 'Dinheiro',
    CARTAO_DEBITO: 'Cartão de Débito',
    CARTAO_CREDITO: 'Cartão de Crédito',
    LINK_PAGAMENTO: 'Link de Pagamento',
    TRANSFERENCIA: 'Transferência',
    OUTRO: 'Outros',
  };
  return formas[f] || forma;
};