import { db } from './firebase';
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from 'firebase/firestore';

/**
 * Busca todos os documentos de uma coleção
 */
export async function getAllDocuments<T = any>(collectionName: string): Promise<T[]> {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as T[];
  } catch (error) {
    console.error(`Erro ao buscar ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Adiciona um novo documento a uma coleção
 */
export async function addDocument<T = any>(collectionName: string, data: any): Promise<T> {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...data,
      criadoEm: new Date().toISOString()
    });
    return { id: docRef.id, ...data } as T;
  } catch (error) {
    console.error(`Erro ao adicionar em ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Atualiza um documento existente pelo ID
 */
export async function updateDocument<T = any>(collectionName: string, id: string, data: any): Promise<T> {
  try {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, {
      ...data,
      atualizadoEm: new Date().toISOString()
    });
    return { id, ...data } as T;
  } catch (error) {
    console.error(`Erro ao atualizar em ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Remove um documento pelo ID
 */
export async function deleteDocument(collectionName: string, id: string): Promise<string> {
  try {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
    return id;
  } catch (error) {
    console.error(`Erro ao deletar de ${collectionName}:`, error);
    throw error;
  }
}