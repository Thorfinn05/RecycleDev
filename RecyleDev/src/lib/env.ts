
// Environment variable access with fallbacks
// This provides type safety and fallbacks when accessing environment variables

// Firebase configuration
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBRNiYSQf3UOUmLPXe86IjXeSIC3m3gTKs",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "recycledev-61edf.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "recycledev-61edf",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "recycledev-61edf.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "380043703225",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:380043703225:web:4ffc7e0d8992331159fc68",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-B34298T45C"
};

// Gemini API key
export const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyD2Nlk9UQp_YYbKuFw9aVYnrSh2gEIQ3fI";

// Log warning if environment variables are missing in development
if (import.meta.env.DEV) {
  const missingVars: string[] = [];
  
  if (!import.meta.env.VITE_FIREBASE_API_KEY) missingVars.push('VITE_FIREBASE_API_KEY');
  if (!import.meta.env.VITE_GEMINI_API_KEY) missingVars.push('VITE_GEMINI_API_KEY');
  
  if (missingVars.length > 0) {
    console.warn(`⚠️ Missing environment variables: ${missingVars.join(', ')}`);
    console.warn('Please create a .env.local file at the root of your project with these variables.');
  }
}