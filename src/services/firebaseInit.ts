import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './firebase';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Enable offline persistence
import { enableIndexedDbPersistence } from 'firebase/firestore';

// DISABLED: Causing slow load times while Firestore connection issue exists
// We're using localStorage as fallback, so persistence is not needed right now
/*
enableIndexedDbPersistence(db).catch((err) => {
   if (err.code === "failed-precondition") {
      console.warn("Multiple tabs open, persistence enabled only in one tab");
   } else if (err.code === "unimplemented") {
      console.warn("Browser does not support offline persistence");
   }
});
*/

export default app;
