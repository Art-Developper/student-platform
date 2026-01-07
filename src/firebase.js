// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfrzbKdBg1QVca9XJ4weYe5y_g9OGUS9U",
  authDomain: "student-paltform-demo.firebaseapp.com",
  projectId: "student-paltform-demo",
  storageBucket: "student-paltform-demo.firebasestorage.app",
  messagingSenderId: "48345750048",
  appId: "1:48345750048:web:ff1e2b1036a3bdb4397a45",
  measurementId: "G-5GCST6CVHC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);