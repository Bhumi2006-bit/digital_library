// src/app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

// <- use your project's values (you already have these)
const firebaseConfig = {
  apiKey: "AIzaSyBFaFXpyTrPTn1NZmHzaDJ0Lg2-pK-M5kY",
  authDomain: "akshar-paaul-digital-library.firebaseapp.com",
  projectId: "akshar-paaul-digital-library",
  storageBucket: "akshar-paaul-digital-library.appspot.com",
  messagingSenderId: "62473095073",
  appId: "1:62473095073:web:7fe2afb325ad4573c36de0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);