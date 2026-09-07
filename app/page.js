import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DoctorsSection from "@/components/DoctorsSection";
import TreatmentsSection from "@/components/TreatmentsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import DoshaCtaSection from "@/components/DoshaCtaSection";
import RetreatComingSoonSection from "@/components/RetreatComingSoonSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = pageMetadata({
  title: "Sa-Hitam Ayurveda | Ayurvedic Healthcare & Wellness Clinic",
  description:
    "Sa-Hitam Ayurveda is a hereditary Ayurvedic clinic — classical diagnosis through Nadi Pariksha, physician-guided Panchakarma, bespoke therapies, and personalised Dosha-based wellness consultations.",
  path: "/",
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      <Navbar />

      <main className="flex-1">
        {/* §1 — Hero */}
        <HeroSection />

        {/* §2 — About Sahitam */}
        <AboutSection />

        {/* §3 — Vaidyas */}
        <DoctorsSection />

        {/* §4 — Curated Ayurvedic Therapies */}
        <TreatmentsSection />

        {/* §5 — Testimonials */}
        <TestimonialsSection />

        {/* §6 — Know Your Dosha (teaser band; interactive quiz lives in
            DoshaQuizSection.js, kept for a future dedicated route) */}
        <DoshaCtaSection />

        {/* §7 — Retreat / Coming Soon (waitlist form kept in RetreatSection.js) */}
        <RetreatComingSoonSection />

        {/* §8 — Contact form (writes to contactMessages; id="contact") */}
        <ContactSection />
      </main>

      {/* §9 — Footer */}
      <Footer />
    </div>
  );
}
