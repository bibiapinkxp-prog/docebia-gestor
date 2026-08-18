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

export interface Embalagem {
  id?: string;
  nome: string;
  tipo: string;
  quantidadeEstoque: number;
  custoUnitario: number;
  fornecedor?: string;
  capacidadeUnidades?: number;
  createdAt?: Date | Timestamp;
}

const COLLECTION_NAME = 'embalagens';

export const packageService = {
  async getAll(): Promise<Embalagem[]> {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(docSnap => ({
      id: docSnap.id,
      ...docSnap.data()
    })) as Embalagem[];
  },

  async getById(id: string): Promise<Embalagem | null> {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Embalagem;
    }
    return null;
  },

  async create(embalagem: Omit<Embalagem, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...embalagem,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  },

  async update(id: string, embalagem: Partial<Embalagem>): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, embalagem);
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
  }
};