import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA8HZP3B-ikBnAp680g5AItdjM9xd6LlZI",
  authDomain: "app-mobile-unisuam.firebaseapp.com",
  projectId: "app-mobile-unisuam",
  storageBucket: "app-mobile-unisuam.firebasestorage.app",
  messagingSenderId: "165342652662",
  appId: "1:165342652662:web:41ca65542747193565a4d7",
  measurementId: "G-QWbWMDSDYD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);