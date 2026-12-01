import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

// Referencia a la coleccion de productos
const productsCollection = collection(db, 'products');

export const getAllProducts = async () => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map((producto) => ({ id: producto.id, ...producto.data() }));
};

export const getProductById = async (id) => {
  const ref = doc(productsCollection, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) {
    return null;
  }
  return { id: snapshot.id, ...snapshot.data() };
};

export const createProduct = async (product) => {
  const ref = await addDoc(productsCollection, product);
  return { id: ref.id, ...product };
};

export const updateProduct = async (id, product) => {
  const ref = doc(productsCollection, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) {
    return null;
  }
  await updateDoc(ref, product);
  return { id: snapshot.id, ...snapshot.data(), ...product };
};

export const deleteProduct = async (id) => {
  const ref = doc(productsCollection, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) {
    return null;
  }
  await deleteDoc(ref);
  return { id: snapshot.id, ...snapshot.data() };
};
