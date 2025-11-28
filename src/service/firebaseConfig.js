// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
// import ( getFirestore ) from 'firebase/firestore'
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA8oFX9x3SogvrnJ_2LL7nGKcDrvJtmp8s",
  authDomain: "aitripp.firebaseapp.com",
  projectId: "aitripp",
  storageBucket: "aitripp.firebasestorage.app",
  messagingSenderId: "671052996699",
  appId: "1:671052996699:web:45550f8eac17fbc9961f7e"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
