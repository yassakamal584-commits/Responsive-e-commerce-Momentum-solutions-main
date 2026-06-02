// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBT675XwLIviCkR-1gCtFCixoRnx3Dz6Ro",
  authDomain: "clone-furniture.firebaseapp.com",
  projectId: "clone-furniture",
  storageBucket: "clone-furniture.firebasestorage.app",
  messagingSenderId: "427591778517",
  appId: "1:427591778517:web:2514ec75670a0a364aa25c",
  measurementId: "G-GQT30HDDHC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
