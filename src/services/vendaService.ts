import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

export interface Venda {
  id?: string;
  clienteId?: string;
  clienteNome?: string;
  itens: Array<{
    produtoId: string;
    nome: string;
    quantidade: number;
    precoUnitario: number;
    subtotal: number;
  }>;
  valorTotal: number;
  desconto?: number;
  formaPagamento: 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'pix';
  status: 'concluida' | 'cancelada' | 'pendente';
  dataVenda: Date | Timestamp;
  createdAt?: Date | Timestamp;
}

const COLLECTION_NAME = 'vendas';

export const vendaService = {
  async getAll(): Promise<Venda[]> {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(docSnap => ({
      id: docSnap.id,
      ...docSnap.data()
    })) as Venda[];
  },

  async getById(id: string): Promise<Venda | null> {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Venda;
    }
    return null;
  },

  async create(venda: Omit<Venda, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...venda,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  },

  async update(id: string, venda: Partial<Venda>): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, venda);
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
  }
};