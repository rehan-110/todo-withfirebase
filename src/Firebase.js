import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAcUk3sTHGUKWQoEELhTp3Rb3JwJAmwdSA",
  authDomain: "rehan-chatapp.firebaseapp.com",
  databaseURL: "https://rehan-chatapp-default-rtdb.firebaseio.com",
  projectId: "rehan-chatapp",
  storageBucket: "rehan-chatapp.firebasestorage.app",
  messagingSenderId: "954120501797",
  appId: "1:954120501797:web:6c377817d45eaa3efb5dcc"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);