// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "production-pulse-vlrq8",
  "appId": "1:846870989103:web:eba6bb806d12db64c539da",
  "storageBucket": "production-pulse-vlrq8.firebasestorage.app",
  "apiKey": "AIzaSyCu87N7FTTGE9PXN9HtpEcsRwCsgKOAods",
  "authDomain": "production-pulse-vlrq8.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "846870989103"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app };
