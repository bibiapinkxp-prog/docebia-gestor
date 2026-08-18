export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
};

// Formatador de Data para o padrão pt-BR (DD/MM/AAAA)
export const formatDate = (dateString: string | Date): string => {
  if (!dateString) return '';
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  return new Intl.DateTimeFormat('pt-BR').format(date);
};

// Formatador de Porcentagem (ex: 15%)
export const formatPercent = (value: number): string => {
  return `${(value || 0).toFixed(1)}%`;
};