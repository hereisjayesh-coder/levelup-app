// Firebase configuration
// TEMPORARY CONFIG - Replace with your own Firebase project credentials
// Follow the setup guide to get your real config values

export const firebaseConfig = {
   apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDummy-Key-For-Development-Only-Replace-Me",
   authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "levelup-demo.firebaseapp.com",
   projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "levelup-demo",
   storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "levelup-demo.appspot.com",
   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
   appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:abc123def456",
};
