import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwRscxonIeqdYA0-SYHjN0iaa2uCw0NjA",
  authDomain: "viral-video-ecbf6.firebaseapp.com",
  databaseURL: "https://viral-video-ecbf6-default-rtdb.firebaseio.com",
  projectId: "viral-video-ecbf6",
  storageBucket: "viral-video-ecbf6.firebasestorage.app",
  messagingSenderId: "877277560445",
  appId: "1:877277560445:web:7a1295f3b9e52b84e47b14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const storage = getStorage(app);