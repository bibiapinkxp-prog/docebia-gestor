import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

export interface Precificacao {
  id?: string;
  produtoId: string;
  custoInsumos: number;
  custoEmbalagem: number;
  custoFixoAtribuido: number;
  margemLucroDesejada: number; // Ex: 0.30 para 30%
  precoSugerido: number;
  precoPraticado: number;
  updatedAt?: Date | Timestamp;
}

const COLLECTION_NAME = 'precificacoes';

export const pricingService = {
  async getAll(): Promise<Precificacao[]> {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(docSnap => ({
      id: docSnap.id,
      ...docSnap.data()
    })) as Precificacao[];
  },

  async getByProdutoId(produtoId: string): Promise<Precificacao | null> {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const found = querySnapshot.docs.find(d => d.data().produtoId === produtoId);
    if (found) {
      return { id: found.id, ...found.data() } as Precificacao;
    }
    return null;
  },

  async saveOrUpdate(precificacao: Omit<Precificacao, 'id'>): Promise<string> {
    if (precificacao.produtoId) {
      const existing = await this.getByProdutoId(precificacao.produtoId);
      if (existing && existing.id) {
        await updateDoc(doc(db, COLLECTION_NAME, existing.id), {
          ...precificacao,
          updatedAt: Timestamp.now()
        });
        return existing.id;
      }
    }
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...precificacao,
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  },

  // Utilitário de cálculo de preço
  calculateSuggestedPrice(
    custoTotal: number, 
    margemLucro: number, 
    taxasAdicionais: number = 0
  ): number {
    if (margemLucro >= 1) return custoTotal;
    const precoBase = custoTotal / (1 - margemLucro);
    return precoBase * (1 + taxasAdicionais);
  }
};