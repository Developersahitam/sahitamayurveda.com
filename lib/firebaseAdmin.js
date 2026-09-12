import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Server-only Firebase Admin SDK client — bypasses Firestore security rules,
// so it's what the reference-ID lookup and the Dosha-quiz submission route
// use for reads/queries the public client SDK's rules don't allow (the
// `leads` collection rules are locked down to create-only, no client reads).
// NEVER import this file from a Client Component or expose these env vars
// with a NEXT_PUBLIC_ prefix.
//
// Generate credentials via Firebase Console → Project Settings → Service
// Accounts → Generate new private key, then set:
//   FIREBASE_ADMIN_PROJECT_ID
//   FIREBASE_ADMIN_CLIENT_EMAIL
//   FIREBASE_ADMIN_PRIVATE_KEY   (paste the key including \n escapes as-is —
//                                 they're unescaped below)
const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

export const isAdminConfigured = Boolean(projectId && clientEmail && privateKey);

let adminDb = null;

if (isAdminConfigured) {
  try {
    const app = getApps().length > 0 ? getApps()[0] : initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
    });
    adminDb = getFirestore(app);
  } catch (error) {
    console.warn("Firebase Admin initialization failed:", error);
  }
}

export { adminDb };
