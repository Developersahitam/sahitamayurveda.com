import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import EditorialSplit from "@/components/EditorialSplit";
import RetreatSection from "@/components/RetreatSection";
import Footer from "@/components/Footer";

export const metadata = pageMetadata({
  title: "Ayurvedic Retreat | Sa-Hitam Ayurveda",
  description:
    "An immersive, physician-guided Ayurvedic retreat from Sa-Hitam Ayurveda — currently in development. Join the private preview list for reservation updates.",
  path: "/retreat",
});

export default function RetreatPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      <Navbar />

      <main className="flex-1">
        {/* §1 — Hero */}
        <PageHero
          image="/images/retreat-hero.jpg"
          eyebrow="Coming Soon"
          title="SAHITAM AYURVEDIC RETREAT"
          subtitle="A dedicated place to heal, not just visit."
          featureLine="Classical Ayurvedic care · Immersive stays · Personalised wellness"
          cta={{ label: "Explore the Retreat", href: "#vision" }}
        />

        {/* §2 — Vision statement (kept; copy still placeholder) */}
        <EditorialSplit
          id="vision"
          layout="centered"
          eyebrow="The Vision"
          heading="A dedicated place to heal, not just visit"
          paragraphs={[
            "Sahitam began as a clinic rooted in hereditary Ayurvedic practice. The retreat is its natural extension — the same physicians and the same classical protocols, given room to unfold in a setting built entirely around recovery.",
            "We are designing an immersive residential stay: unhurried daily rituals, food prepared as medicine, and long stretches of quiet among gardens and open air. Every part of the day is meant to support the treatment, not compete with it.",
            "This page is a first look. The words here are placeholders while we shape the programme with our Vaidyas — but the intent is settled: a grounding, physician-guided Ayurvedic destination.",
          ]}
        />

        {/* §3 — Stay connected (waitlist form + retreatWaitlist Firestore write,
            reused from RetreatSection with page-specific copy) */}
        <RetreatSection
          eyebrow="Stay Connected"
          heading="Be the first to know."
          body="Join the private preview list and we'll write to you once retreat reservations open — nothing else."
        />
      </main>

      {/* §4 — Footer */}
      <Footer />
    </div>
  );
}
