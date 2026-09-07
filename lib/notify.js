// In the browser a relative path resolves against the page origin. Outside
// the browser (e.g. a Node script exercising these functions directly)
// there's no page origin, so fall back to an explicit base URL.
const API_BASE_URL =
  typeof window !== "undefined" ? "" : process.env.APP_BASE_URL || "http://127.0.0.1:3000";

/**
 * Fire-and-forget wrapper around POST /api/send-notification. Never throws —
 * a failed or slow email send must not block the Firestore-backed form flow
 * that calls this, so every failure is swallowed and logged instead.
 */
export async function sendNotification(type, data) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/send-notification`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, data }),
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
      // Surface the real reason (bad API key, unverified domain, rate limit,
      // …) instead of a generic message — but still don't throw: a failed
      // email must not roll back the Firestore write that already succeeded.
      console.error(
        `Email notification failed (${type}): HTTP ${res.status} —`,
        body.error || res.statusText
      );
    } else {
      console.log(`Email notification sent (${type}):`, body);
    }
  } catch (error) {
    console.error(`Email notification failed (${type}) — network/parse error:`, error);
  }
}
