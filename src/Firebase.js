// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCyKe-zB7b087tH9b_fqVYSN8uqokcLvWg",
  authDomain: "blog-project-57663.firebaseapp.com",
  projectId: "blog-project-57663",
  storageBucket: "blog-project-57663.firebasestorage.app",
  messagingSenderId: "152874886994",
  appId: "1:152874886994:web:75657ac6f13eade8b27c8b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app)