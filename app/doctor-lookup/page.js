import DoctorLookupClient from "@/components/DoctorLookupClient";

// Internal tool, not a public page — kept out of search entirely (also
// listed in robots.js's disallow, though that only stops well-behaved
// crawlers; the actual access control is the password gate + server-side
// session check, not this).
export const metadata = {
  title: "Doctor Lookup",
  robots: { index: false, follow: false },
};

export default function DoctorLookupPage() {
  return (
    <main className="min-h-screen bg-bone flex items-start sm:items-center justify-center px-5 py-12 sm:py-16">
      <DoctorLookupClient />
    </main>
  );
}
