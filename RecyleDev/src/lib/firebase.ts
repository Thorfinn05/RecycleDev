
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { supabase } from './supabase';

// Firebase configuration - using hardcoded values since env variables aren't loading correctly
const firebaseConfig = {
  apiKey: "AIzaSyBRNiYSQf3UOUmLPXe86IjXeSIC3m3gTKs",
  authDomain: "recycledev-61edf.firebaseapp.com",
  projectId: "recycledev-61edf",
  storageBucket: "recycledev-61edf.firebasestorage.app",
  messagingSenderId: "380043703225",
  appId: "1:380043703225:web:4ffc7e0d8992331159fc68",
  measurementId: "G-B34298T45C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);

// Export Supabase as a replacement for Firestore and Storage
const db = supabase;
const storage = supabase.storage;

// Create a Timestamp equivalent for Supabase
export const Timestamp = {
  now: () => new Date().toISOString(),
  fromDate: (date: Date) => date.toISOString()
};

export const serverTimestamp = () => new Date().toISOString();

// Re-export Firebase/Firestore API functions
// These are stub functions that provide compatibility for the transition to Supabase
export {
  app, auth, db, storage
};

// Stub function for collection reference - needed for Community.tsx
export const collection = (db: any, path: string) => {
  console.warn('Using collection compatibility function - convert to Supabase queries');
  return {
    path,
    db
  };
};

// Stub function for document reference
export const doc = (db: any, path: string, id?: string) => {
  console.warn('Using doc compatibility function - convert to Supabase queries');
  return {
    path: id ? `${path}/${id}` : path,
    id: id || path.split('/').pop(),
    db
  };
};

// Stub functions for Firestore operations that are now handled by Supabase
export const addDoc = async (collectionRef: any, data: any) => {
  console.warn('Using addDoc compatibility function - convert to Supabase queries');
  // Basic implementation for Community.tsx compatibility
  const table = collectionRef.path;
  const { data: result, error } = await supabase
    .from(table)
    .insert([data])
    .select();
  
  if (error) throw error;
  return { id: result[0].id };
};

export const getDocs = async (queryRef: any) => {
  console.warn('Using getDocs compatibility function - convert to Supabase queries');
  // Basic implementation for compatibility
  const { data, error } = await supabase
    .from(queryRef.path)
    .select('*');
  
  if (error) throw error;
  return { 
    docs: data.map((doc: any) => ({ 
      id: doc.id, 
      data: () => doc 
    })) 
  };
};

export const updateDoc = async (docRef: any, data: any) => {
  console.warn('Using updateDoc compatibility function - convert to Supabase queries');
  // Basic implementation for compatibility
  const { error } = await supabase
    .from(docRef.path.split('/')[0])
    .update(data)
    .eq('id', docRef.id);
  
  if (error) throw error;
  return {};
};

export const query = (collectionRef: any, ...queryConstraints: any[]) => {
  console.warn('Using query compatibility function - convert to Supabase queries');
  // Just return the collection reference for now
  return collectionRef;
};

export const orderBy = (field: string, direction: 'asc' | 'desc' = 'asc') => {
  console.warn('Using orderBy compatibility function - convert to Supabase queries');
  return { type: 'orderBy', field, direction };
};

export const limit = (n: number) => {
  console.warn('Using limit compatibility function - convert to Supabase queries');
  return { type: 'limit', value: n };
};

export const where = (field: string, op: string, value: any) => {
  console.warn('Using where compatibility function - convert to Supabase queries');
  return { type: 'where', field, op, value };
};

export const increment = (n: number) => {
  console.warn('Using increment compatibility function - convert to Supabase queries');
  return { type: 'increment', value: n };
};

// Custom implementation for ref to handle Supabase storage
export function ref(storage: any, path: string) {
  console.warn('Using ref compatibility function - convert to Supabase storage methods');
  return {
    path,
    fullPath: path,
    name: path.split('/').pop() || '',
    parent: null,
    root: null,
    bucket: '',
    storage: storage
  };
}

// Stub functions for storage operations
export const uploadBytes = async (ref: any, data: any) => {
  console.warn('Using uploadBytes compatibility function - convert to Supabase storage methods');
  return null;
};

export const getDownloadURL = async (ref: any) => {
  console.warn('Using getDownloadURL compatibility function - convert to Supabase storage methods');
  return '';
};