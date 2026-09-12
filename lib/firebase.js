import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { sendNotification } from "./notify.js";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Check if valid Firebase configuration is provided
const isConfigValid = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== "your_api_key_here"
);

let app = null;
let db = null;

if (typeof window !== "undefined" || isConfigValid) {
  try {
    if (isConfigValid) {
      app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      db = getFirestore(app);
    }
  } catch (error) {
    console.warn("Firebase initialization skipped or failed:", error);
  }
}

/**
 * Submit a consultation lead to Firestore 'leads' collection
 * @param {Object} data
 * @param {string} data.name
 * @param {string} data.phone
 * @param {string|null} [data.email]
 * @param {string} data.doshaResult - Prakriti result, e.g. "Vata", "Vata-Pitta"
 * @param {string|null} [data.mentalState] - e.g. "Sattva", "Rajas", "Tamas" (dosha_quiz only)
 * @param {string|null} [data.amaLevel] - e.g. "Low", "Mild", "Moderate", "High" (dosha_quiz only)
 * @param {boolean} data.preferFemaleDoctor
 * @param {'callback_form'|'whatsapp_click'|'dosha_quiz'} data.source
 * @returns {Promise<{success: boolean, id?: string, error?: string, isMock?: boolean}>}
 */
export async function submitLead(data) {
  try {
    const payload = {
      name: data.name || "Anonymous / WhatsApp Visitor",
      phone: data.phone || "",
      email: data.email?.trim() || null,
      doshaResult: data.doshaResult || "Unassessed",
      mentalState: data.mentalState || null,
      amaLevel: data.amaLevel || null,
      preferFemaleDoctor: Boolean(data.preferFemaleDoctor),
      source: data.source || "callback_form",
      createdAt: isConfigValid ? serverTimestamp() : new Date().toISOString(),
    };

    if (!isConfigValid || !db) {
      console.info("[Firebase Mock] Lead submitted locally (add real keys in .env.local to persist):", payload);
      // Simulate network latency for realistic UX
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { success: true, id: `mock_${Date.now()}`, isMock: true };
    }

    const docRef = await addDoc(collection(db, "leads"), payload);

    // Only the Request-a-Call-Back flow needs an email alert — the
    // WhatsApp-click source already notifies the team directly via WhatsApp.
    if (payload.source === "callback_form") {
      sendNotification("consultation", {
        name: payload.name,
        phone: payload.phone,
        doshaResult: payload.doshaResult,
        preferFemaleDoctor: payload.preferFemaleDoctor,
      });
    }

    return { success: true, id: docRef.id };
  } catch (err) {
    console.error("Error writing lead to Firestore:", err);
    return {
      success: false,
      error: err.message || "Failed to submit lead. Please try again or reach out on WhatsApp.",
    };
  }
}

/**
 * Submit waitlist email to Firestore 'retreatWaitlist' collection
 * @param {string} email
 * @returns {Promise<{success: boolean, id?: string, error?: string, isMock?: boolean}>}
 */
export async function submitRetreatEmail(email) {
  try {
    if (!email || !email.includes("@")) {
      return { success: false, error: "Please provide a valid email address." };
    }

    const payload = {
      email: email.trim().toLowerCase(),
      createdAt: isConfigValid ? serverTimestamp() : new Date().toISOString(),
    };

    if (!isConfigValid || !db) {
      console.info("[Firebase Mock] Retreat waitlist email saved locally:", payload);
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { success: true, id: `mock_retreat_${Date.now()}`, isMock: true };
    }

    const docRef = await addDoc(collection(db, "retreatWaitlist"), payload);

    sendNotification("retreat", { email: payload.email });

    return { success: true, id: docRef.id };
  } catch (err) {
    console.error("Error writing waitlist to Firestore:", err);
    return {
      success: false,
      error: err.message || "Failed to join waitlist. Please try again.",
    };
  }
}

/**
 * Submit a contact-form message to Firestore 'contactMessages' collection.
 * Same pattern as submitLead — mock fallback when Firebase keys are absent.
 * @param {Object} data
 * @param {string} data.name
 * @param {string} data.email
 * @param {string} [data.phone]
 * @param {string} data.message
 * @returns {Promise<{success: boolean, id?: string, error?: string, isMock?: boolean}>}
 */
export async function submitContactMessage(data) {
  try {
    if (!data?.name || !data?.phone) {
      return {
        success: false,
        error: "Please fill in your name and phone number.",
      };
    }

    const payload = {
      name: data.name.trim(),
      email: data.email?.trim().toLowerCase() || null,
      phone: data.phone?.trim() || null,
      message: data.message?.trim() || null,
      source: "contact_form",
      createdAt: isConfigValid ? serverTimestamp() : new Date().toISOString(),
    };

    if (!isConfigValid || !db) {
      console.info("[Firebase Mock] Contact message saved locally:", payload);
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { success: true, id: `mock_contact_${Date.now()}`, isMock: true };
    }

    const docRef = await addDoc(collection(db, "contactMessages"), payload);

    sendNotification("contact", {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      message: payload.message,
    });

    return { success: true, id: docRef.id };
  } catch (err) {
    console.error("Error writing contact message to Firestore:", err);
    return {
      success: false,
      error: err.message || "Failed to send message. Please try again.",
    };
  }
}

/**
 * Submit a corporate-wellness enquiry to Firestore 'corporateEnquiries'.
 * Same mock-fallback pattern as submitContactMessage.
 * @param {Object} data
 * @param {string} data.companyName
 * @param {string} data.contactName
 * @param {string} [data.designation]
 * @param {string} data.email
 * @param {string} data.phone
 * @param {string} [data.teamSize]
 * @param {string} [data.interest]
 * @param {string} [data.message]
 * @returns {Promise<{success: boolean, id?: string, error?: string, isMock?: boolean}>}
 */
export async function submitCorporateEnquiry(data) {
  try {
    // Only Contact Person Name and Phone are mandatory — mirrors the form's
    // zod schema. Company name, email, etc. are optional and may be blank.
    if (!data?.contactName?.trim() || !data?.phone?.trim()) {
      return {
        success: false,
        error: "Please fill in your name and phone number.",
      };
    }

    const payload = {
      companyName: data.companyName?.trim() || null,
      contactName: data.contactName.trim(),
      designation: data.designation?.trim() || null,
      email: data.email?.trim().toLowerCase() || null,
      phone: data.phone.trim(),
      teamSize: data.teamSize || null,
      interest: data.interest || null,
      message: data.message?.trim() || null,
      source: "corporate_form",
      createdAt: isConfigValid ? serverTimestamp() : new Date().toISOString(),
    };

    if (!isConfigValid || !db) {
      console.info("[Firebase Mock] Corporate enquiry saved locally:", payload);
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { success: true, id: `mock_corporate_${Date.now()}`, isMock: true };
    }

    const docRef = await addDoc(collection(db, "corporateEnquiries"), payload);

    sendNotification("corporate", {
      companyName: payload.companyName,
      contactName: payload.contactName,
      designation: payload.designation,
      email: payload.email,
      phone: payload.phone,
      teamSize: payload.teamSize,
      interest: payload.interest,
      message: payload.message,
    });

    return { success: true, id: docRef.id };
  } catch (err) {
    console.error("Error writing corporate enquiry to Firestore:", err);
    return {
      success: false,
      error: err.message || "Failed to send enquiry. Please try again.",
    };
  }
}
