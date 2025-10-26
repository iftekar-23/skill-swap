// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8M3uGPJzhydF6Kz-LyTMQ3AeOtLKMtsM",
  authDomain: "skill-swap-app-1a883.firebaseapp.com",
  projectId: "skill-swap-app-1a883",
  storageBucket: "skill-swap-app-1a883.firebasestorage.app",
  messagingSenderId: "902914738881",
  appId: "1:902914738881:web:4b9848f54f659d2ea4e240"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);