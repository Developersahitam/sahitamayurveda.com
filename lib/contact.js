// Single source for the public contact number. Mirrors NEXT_PUBLIC_WHATSAPP_NUMBER
// from .env.local, with the same fallback literal the Consult-a-Vaidya flow in
// DoshaQuizSection uses — so nothing here is a newly hardcoded number.
export const CONTACT_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

// Digits only — safe for both tel: and wa.me.
const digits = CONTACT_NUMBER.replace(/[^0-9]/g, "");

/** tel: href for the contact number. */
export const telHref = `tel:+${digits}`;

/**
 * wa.me link with an optional pre-filled message — same pattern as the
 * Dosha-quiz WhatsApp redirect (digits-only number, encoded ?text=).
 */
export function whatsappHref(message = "") {
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Single source for the public enquiry email. Mirrors NEXT_PUBLIC_CONTACT_EMAIL
// from .env.local.
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "enquiry@sahitamayurveda.com";

/** mailto: href for the contact email. */
export const mailtoHref = `mailto:${CONTACT_EMAIL}`;
