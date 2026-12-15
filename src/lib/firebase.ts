import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "***REMOVED***",
  authDomain: "whatsapp-clone-1d336.firebaseapp.com",
  databaseURL:
    "https://whatsapp-clone-1d336-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "whatsapp-clone-1d336",
  storageBucket: "whatsapp-clone-1d336.firebasestorage.app",
  messagingSenderId: "802255758035",
  appId: "1:802255758035:web:e84265797731d145826a26",
};

export const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);
