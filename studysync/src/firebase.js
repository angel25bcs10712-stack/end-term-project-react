import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA6a2DyfrAiOJcpmVG4d0wILf_CHA77XUk",
  authDomain: "studysync-4ea25.firebaseapp.com",
  projectId: "studysync-4ea25",
  storageBucket: "studysync-4ea25.firebasestorage.app",
  messagingSenderId: "894832881149",
  appId: "1:894832881149:web:5463b68557231155da3d94"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
