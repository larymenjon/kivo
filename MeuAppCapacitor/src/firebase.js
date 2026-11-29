import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, setAnalyticsCollectionEnabled } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const hasFirebaseConfig = Object.values(firebaseConfig).every((value) => typeof value === 'string' && value.length > 0);
export const firebaseApp = hasFirebaseConfig
  ? (getApps().length ? getApp() : initializeApp(firebaseConfig))
  : null;

let analyticsInstance;
let consentRequestId = 0;

export async function setAnalyticsConsent(enabled) {
  const requestId = ++consentRequestId;
  localStorage.setItem('kivo-analytics-consent', enabled ? 'granted' : 'denied');

  if (!enabled) {
    if (analyticsInstance) setAnalyticsCollectionEnabled(analyticsInstance, false);
    return true;
  }

  if (!firebaseApp) return false;

  try {
    if (!(await isSupported()) || requestId !== consentRequestId) return false;
    analyticsInstance ??= getAnalytics(firebaseApp);
    if (requestId !== consentRequestId) return false;
    setAnalyticsCollectionEnabled(analyticsInstance, true);
    return true;
  } catch {
    return false;
  }
}

export function initializeAnalyticsFromConsent() {
  if (localStorage.getItem('kivo-analytics-consent') === 'granted') {
    return setAnalyticsConsent(true);
  }
  return Promise.resolve(false);
}
