import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, hasValidSession } from "@/lib/doctorLookupAuth";

/**
 * Shared guard for every /api/dashboard/* route. Returns a 401 Response when
 * the visitor isn't signed in to the doctor dashboard, otherwise null.
 * (Same shared-password session as the original /doctor-lookup — see
 * HANDOVER.md → "Doctor dashboard" for the plan to move to per-doctor logins.)
 */
export function requireDashboardSession() {
  const value = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (hasValidSession(value)) return null;
  return Response.json({ success: false, error: "Please sign in again." }, { status: 401 });
}
