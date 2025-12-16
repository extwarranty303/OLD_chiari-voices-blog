import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyC7ulPQWGo22Lb0hqWlZReh6B0GmM5cCgA",
  authDomain: "chiari-voices-blog-6d137.firebaseapp.com",
  projectId: "chiari-voices-blog-6d137",
  storageBucket: "chiari-voices-blog-6d137.appspot.com",
  messagingSenderId: "117053530198",
  appId: "1:117053530198:web:7ee7a4d00292f48b5bdbf7",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
