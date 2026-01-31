import { FirebaseOptions } from 'firebase/app';

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function getFirebaseConfig() {
  if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'your-api-key') {
    // A bit of a hack to prevent errors on first run,
    // as the user needs to supply their own config.
    if (typeof window !== 'undefined') {
        console.warn('Firebase config is missing or incomplete. Please add your Firebase project configuration to the .env file.');
    }
    // Return a dummy config to avoid crashing the app
    return {
        apiKey: "missing",
        authDomain: "missing.firebaseapp.com",
        projectId: "missing",
        storageBucket: "missing.appspot.com",
        messagingSenderId: "missing",
        appId: "missing"
    };
  }
  return firebaseConfig;
}
