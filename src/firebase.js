import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBTo_U9gkvmRTEW3_jdfHNZKekasSNfWWc",
  authDomain: "photo-folio-5492f.firebaseapp.com",
  projectId: "photo-folio-5492f",
  storageBucket: "photo-folio-5492f.firebasestorage.app",
  messagingSenderId: "362501818435",
  appId: "1:362501818435:web:a7c39344b3a316a73e2cf6",
  measurementId: "G-MKXRY08PES"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };