import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDQJ4eurPW3nV5ID_gw7nj3c2nQIKWoAbU",
  authDomain: "habitus-d066e.firebaseapp.com",
  projectId: "habitus-d066e",
  storageBucket: "habitus-d066e.firebasestorage.app",
  messagingSenderId: "425177301724",
  appId: "1:425177301724:web:d492f65e5e697226f36a19",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);