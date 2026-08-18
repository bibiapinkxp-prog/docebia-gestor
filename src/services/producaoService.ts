/**
 * @deprecated Utilize `ProductionService` em `@/modules/producao/services/ProductionService`
 */
import { ProductionService } from '@/modules/producao/services/ProductionService';

export * from '@/modules/producao/services/ProductionService';

/**
 * Adapter para manter compatibilidade com componentes legado de execução rápida
 */
export async function executarOrdemProducao(params: {
  fichaTecnica: any;
  quantidadeProduzida: number;
}) {
  try {
    const newOrder = await ProductionService.createOrder(
      params.fichaTecnica.id,
      params.quantidadeProduzida
    );
    const result = await ProductionService.completeOrder(newOrder.id);
    return {
      sucesso: result.success,
      mensagem: result.message,
      ordemProducao: result.order,
    };
  } catch (error: any) {
    return {
      sucesso: false,
      mensagem: error.message || 'Erro ao executar a produção.',
    };
  }
}