// firebase.ts
import { initializeApp, getApps, getApp, } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyD59nl68iap4kIkW78CJEJX53Ia6Zyerfc',
  authDomain: 'sim-registration-c8dd4.firebaseapp.com',
  projectId: 'sim-registration-c8dd4',
  storageBucket: 'sim-registration-c8dd4.appspot.com',
  messagingSenderId: '594852646244',
  appId: '1:594852646244:web:4d321326f4bdf94349fe71',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 
export const storage = getFirestore(app); // ✅ THIS must be the Firestore instance
