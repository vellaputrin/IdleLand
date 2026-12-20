
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyD6LqVfr6xkhICLc1AVVBpWZgf3-qbM3mM',
  authDomain: 'idleland-cad9b.firebaseapp.com',
  databaseURL: 'https://idleland-cad9b-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'idleland-cad9b',
  storageBucket: 'idleland-cad9b.firebasestorage.app',
  messagingSenderId: '183908245786',
  appId: '1:183908245786:web:b0da4794421b04cd49cca3'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);
