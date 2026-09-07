import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import SplitHero from "@/components/SplitHero";
import EditorialSplit from "@/components/EditorialSplit";
import PillarRow from "@/components/PillarRow";
import DoctorsSection from "@/components/DoctorsSection";
import PhotoGallery from "@/components/PhotoGallery";
import ClinicEventsSection from "@/components/ClinicEventsSection";
import Footer from "@/components/Footer";

export const metadata = pageMetadata({
  title: "The Ayurvedic Clinic | Sa-Hitam Ayurveda",
  description:
    "Inside the Sa-Hitam Ayurveda clinic — classical Ayurvedic diagnosis through Nadi Pariksha, hereditary practice, tailored Prakriti-specific protocols, and physician-supervised Panchakarma.",
  path: "/clinic",
});

// The same three pillars carried on the homepage, so the two stay aligned.
const practices = [
  {
    title: "Classical Pure Vedic Formulations",
    description:
      "Medicines prepared to classical texts, using traditional botanicals and methods — no shortcuts, no proprietary blends.",
  },
  {
    title: "Tailored Prakriti-Specific Care",
    description:
      "Every protocol is built around your individual constitution, then adjusted as your response is observed.",
  },
  {
    title: "Monitored Physician Supervision",
    description:
      "Treatments are overseen from intake to completion by qualified Vaidyas with hereditary and clinical training.",
  },
];

const clinicImages = [
  { src: "/images/clinic/clinic-exterior.jpg", caption: "The clinic exterior" },
  { src: "/images/clinic/clinic-interior.jpg", caption: "Inside the clinic" },
  {
    src: "/images/clinic/clinic-treatment-room.jpg",
    caption: "A treatment room",
  },
];

export default function ClinicPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      {/* Light hero background — bar needs its solid dark-on-bone state */}
      <Navbar solid />

      <main className="flex-1">
        {/* §1 — Hero (two-column split: copy left, portrait image right) */}
        <SplitHero
          image="/images/clinic/clinic-hero.jpg"
          imageAlt="The Sahitam Ayurvedic clinic"
          title="Where Ayurveda Meets Everyday Care"
          subtitle="A working Ayurvedic clinic rooted in hereditary practice — classical diagnosis, tailored protocols, and unhurried physician attention."
          primaryCta={{ label: "Book Consultation", href: "/#contact" }}
          secondaryCta={{ label: "Discover Your Body Type", href: "/quiz" }}
        />

        {/* §2 — Vision / philosophy */}
        <EditorialSplit
          image="/images/about.png"
          imageAlt="Herbal formulations being prepared by hand"
          eyebrow="Our Philosophy"
          heading="Ayurveda as a living clinical discipline"
          paragraphs={[
            "Sahitam was founded on a simple conviction: Ayurveda is most effective when it is practised as clinical medicine, not as a menu of treatments. Every visit starts with understanding your constitution (Prakriti), your history, and the season you're in.",
            "Diagnosis leads. Our physicians work from Nadi Pariksha — pulse assessment — alongside a detailed consultation before any therapy is prescribed. Dietary and daily-routine guidance is set first; classical Panchakarma follows only when it is the right step.",
            "The practice is hereditary and classical. Protocols are supervised end to end by qualified Vaidyas, and the pace is deliberately unhurried — closer to a considered clinical relationship than a spa appointment.",
          ]}
        />

        {/* §3 — Our practices */}
        <PillarRow
          eyebrow="How We Work"
          heading="Our practices"
          pillars={practices}
        />

        {/* §4 — Doctors (shared component, single source of doctor data) */}
        <DoctorsSection />

        {/* §5 — Clinic photo gallery */}
        <PhotoGallery
          eyebrow="The Space"
          heading="Inside the clinic"
          intro="A few views of the clinic — the exterior, the consulting space, and a treatment room."
          images={clinicImages}
        />

        {/* §6 — Weekly events at the clinic */}
        <ClinicEventsSection />
      </main>

      {/* §7 — Footer */}
      <Footer />
    </div>
  );
}
