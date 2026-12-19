// Client-side Firebase initialization.
// All values come from NEXT_PUBLIC_* env vars — see .env.local.example.
// These keys are safe to expose in the browser; access is controlled by
// Firebase Security Rules (see /firestore.rules), not by hiding this config.
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

function hasFirebaseConfig() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

// Guard initialization so the app still renders (with mock data) if the
// developer hasn't added real Firebase credentials yet.
if (hasFirebaseConfig()) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} else if (typeof window !== "undefined") {
  // eslint-disable-next-line no-console
  console.warn(
    "[NepYub] Firebase env vars are missing. Running with mock data only. " +
      "Copy .env.local.example to .env.local and add your project keys."
  );
}

export { app, auth, db, storage, hasFirebaseConfig };
