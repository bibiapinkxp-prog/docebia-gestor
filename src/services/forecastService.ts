import { 
  collection, 
  getDocs, 
  query, 
  where, 
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

export interface PrevisaoDemanda {
  produtoId: string;
  produtoNome: string;
  quantidadeEstimada: number;
  periodoInspecionadoDias: number;
  historicoVendasTotal: number;
}

export const forecastService = {
  async getForecastByPeriod(diasHistorico: number = 30): Promise<PrevisaoDemanda[]> {
    const dataCorte = new Date();
    dataCorte.setDate(dataCorte.getDate() - diasHistorico);

    // Consulta histórico recente de vendas para estimar demanda
    const vendasRef = collection(db, 'vendas');
    const q = query(vendasRef, where('dataVenda', '>=', Timestamp.fromDate(dataCorte)));
    const querySnapshot = await getDocs(q);

    const acumuladorProdutos: Record<string, { nome: string; totalQtd: number }> = {};

    querySnapshot.docs.forEach(docSnap => {
      const vendaData = docSnap.data();
      if (Array.isArray(vendaData.itens)) {
        vendaData.itens.forEach((item: any) => {
          if (!acumuladorProdutos[item.produtoId]) {
            acumuladorProdutos[item.produtoId] = {
              nome: item.nome || 'Produto Sem Nome',
              totalQtd: 0
            };
          }
          acumuladorProdutos[item.produtoId].totalQtd += item.quantidade || 0;
        });
      }
    });

    return Object.entries(acumuladorProdutos).map(([produtoId, val]) => ({
      produtoId,
      produtoNome: val.nome,
      historicoVendasTotal: val.totalQtd,
      periodoInspecionadoDias: diasHistorico,
      // Estimativa simples para o próximo período com base no histórico
      quantidadeEstimada: Math.ceil(val.totalQtd)
    }));
  }
};