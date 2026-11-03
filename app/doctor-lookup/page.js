import { redirect } from "next/navigation";

// The doctor lookup now lives inside the clinic dashboard (Assessments tab).
// Kept as a redirect so old bookmarks keep working.
export default function DoctorLookupPage() {
  redirect("/dashboard#assessments");
}
