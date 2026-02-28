// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCdr9s0PyTFcY0FF6lWmJuYNDJONihbBYo",
  authDomain: "e-commerce-regsiter-login.firebaseapp.com",
  projectId: "e-commerce-regsiter-login",
  storageBucket: "e-commerce-regsiter-login.firebasestorage.app",
  messagingSenderId: "563230931643",
  appId: "1:563230931643:web:5c9fe45d0fd6297840c79e",
  measurementId: "G-VK3JKD8Y8T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

export default auth; 