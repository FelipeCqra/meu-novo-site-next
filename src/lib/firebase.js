import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Importa o banco de dados Firestore

// Substitua este objeto pelas SUAS chaves do Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDF32fIa2rgHMbKJ18VJU8T3b9W1TIuVw4",
  authDomain: "gym-tracker-versao-2.firebaseapp.com",
  projectId: "gym-tracker-versao-2",
  storageBucket: "gym-tracker-versao-2.firebasestorage.app",
  messagingSenderId: "471227739908",
  appId: "1:471227739908:web:f16b47a53333ec1d056a51",
};

// Inicializa o aplicativo do Firebase
const app = initializeApp(firebaseConfig);

// Exporta o banco de dados para podermos importar e usar nas nossas páginas!
export const db = getFirestore(app);
