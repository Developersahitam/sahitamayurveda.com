import { cookies } from "next/headers";
import {
  SESSION_COOKIE_NAME,
  hasValidSession,
  isCorrectPassword,
  isLookupConfigured,
  sessionCookieOptions,
} from "@/lib/doctorLookupAuth";

// GET — used by the /doctor-lookup page on load to check whether the
// visitor's browser already carries a valid session cookie, so the password
// form isn't shown again within the same session.
export async function GET() {
  const cookieStore = cookies();
  const authenticated = hasValidSession(cookieStore.get(SESSION_COOKIE_NAME)?.value);
  return Response.json({ authenticated });
}

// POST — checks the submitted password against DOCTOR_LOOKUP_PASSWORD and,
// on success, sets the httpOnly session cookie /doctor-lookup and
// /api/lookup-assessment both check.
export async function POST(request) {
  try {
    if (!isLookupConfigured()) {
      return Response.json(
        { success: false, error: "Doctor lookup is not configured (DOCTOR_LOOKUP_PASSWORD is not set)." },
        { status: 503 }
      );
    }

    const { password } = await request.json();

    if (!isCorrectPassword(password)) {
      return Response.json({ success: false, error: "Incorrect password." }, { status: 401 });
    }

    const cookie = sessionCookieOptions();
    const cookieStore = cookies();
    cookieStore.set(cookie.name, cookie.value, {
      httpOnly: cookie.httpOnly,
      secure: cookie.secure,
      sameSite: cookie.sameSite,
      path: cookie.path,
      maxAge: cookie.maxAge,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error checking doctor-lookup password:", error);
    return Response.json({ success: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

// DELETE — sign out of the doctor dashboard (clears the session cookie).
export async function DELETE() {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", { path: "/", maxAge: 0 });
  return Response.json({ success: true });
}
