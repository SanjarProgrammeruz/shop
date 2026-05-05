// ==================== FIREBASE CONFIG ====================
// O'zingizning Firebase loyiha sozlamalarini shu yerga qo'ying
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
   apiKey: "AIzaSyCUCl4q_hK7KUZvGMvkMqxgsTSqpvWg_cY",
  authDomain: "e-commerse-b21b3.firebaseapp.com",
  projectId: "e-commerse-b21b3",
  storageBucket: "e-commerse-b21b3.firebasestorage.app",
  messagingSenderId: "296281239218",
  appId: "1:296281239218:web:620d7ad4aa0194efbea3ab",
  measurementId: "G-KFVE4V66LJ"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;
