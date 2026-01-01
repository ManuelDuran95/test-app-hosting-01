import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// 1. Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// 2. Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_NgBvxA1638mc6BnW44SHkkqnbnIdAlA",
  authDomain: "manuelmata-dev.firebaseapp.com",
  projectId: "manuelmata-dev",
  storageBucket: "manuelmata-dev.firebasestorage.app",
  messagingSenderId: "95436488673",
  appId: "1:95436488673:web:73e6b8b6e4a6064388dca0",
  measurementId: "G-00CG23KFER"
};

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);

// 4. Initialize Analytics safely (only in the browser)
if (typeof window !== 'undefined') {
  getAnalytics(app);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};