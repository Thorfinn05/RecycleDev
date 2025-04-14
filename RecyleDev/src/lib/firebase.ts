
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase configuration - using hardcoded values since env variables aren't loading correctly
const firebaseConfig = {
  apiKey: "AIzaSyBRNiYSQf3UOUmLPXe86IjXeSIC3m3gTKs",
  authDomain: "recycledev-61edf.firebaseapp.com",
  projectId: "recycledev-61edf",
  storageBucket: "recycledev-61edf.firebasestorage.app",
  messagingSenderId: "380043703225",
  appId: "1:380043703225:web:4ffc7e0d8992331159fc68",
  measurementId: "G-B34298T45C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
let analytics;
try {
  analytics = getAnalytics(app);
} catch (error) {
  console.log("Analytics failed to initialize:", error);
  // Analytics might fail in environments where it's blocked
}

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };