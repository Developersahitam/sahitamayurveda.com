import crypto from "crypto";

// A single shared password, not a full auth system — see /doctor-lookup's
// own notes on why that's the deliberate scope here. The session cookie's
// value is a hash of the password rather than the password itself, so nothing
// re-derivable travels back and forth after the initial check, but it's
// still just "knows the password", not per-user identity or a revocable
// session — rotating DOCTOR_LOOKUP_PASSWORD invalidates every open session.
export const SESSION_COOKIE_NAME = "doctor_lookup_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8; // 8 hours

function configuredPassword() {
  return process.env.DOCTOR_LOOKUP_PASSWORD || "";
}

function expectedSessionToken() {
  return crypto.createHash("sha256").update(configuredPassword()).digest("hex");
}

export function isLookupConfigured() {
  return Boolean(configuredPassword());
}

export function isCorrectPassword(candidate) {
  const password = configuredPassword();
  if (!password || !candidate) return false;
  const a = Buffer.from(String(candidate));
  const b = Buffer.from(password);
  // Different lengths would throw in timingSafeEqual — a real mismatch either way.
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function hasValidSession(cookieValue) {
  if (!cookieValue || !isLookupConfigured()) return false;
  const expected = expectedSessionToken();
  const a = Buffer.from(cookieValue);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function sessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    value: expectedSessionToken(),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
