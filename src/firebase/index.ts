'use client';

import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getFirebaseConfig } from './config';

// These are scoped to the module, so they're only created once.
let firebaseApp: FirebaseApp | undefined;
let auth: Auth | undefined;
let firestore: Firestore | undefined;

function initializeFirebase() {
  if (typeof window !== 'undefined') {
    if (!firebaseApp) {
      const firebaseConfig = getFirebaseConfig();
      if (firebaseConfig.apiKey !== 'missing') {
        const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
        firebaseApp = app;
        auth = getAuth(app);
        firestore = getFirestore(app);
      }
    }
  }
  
  return { firebaseApp: firebaseApp ?? null, auth: auth ?? null, firestore: firestore ?? null };
}

export { initializeFirebase };
export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
