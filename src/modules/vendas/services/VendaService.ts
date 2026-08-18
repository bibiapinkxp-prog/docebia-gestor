/**
 * @deprecated Redirecionado para OrderService para manter ponto único de verdade
 */
import { OrderService } from '@/modules/pedidos/services/OrderService';

export class VendaService {
  static async getVendas() {
    return OrderService.getAll();
  }

  static async registrarNovaVenda(vendaData: any) {
    return OrderService.saveOrder({
      ...vendaData,
      status: 'ENTREGUE',
      isPaid: true,
    });
  }

  static async cancelarVenda(id: string) {
    return OrderService.updateStatus(id, 'CANCELADO');
  }
}