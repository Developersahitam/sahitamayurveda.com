import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import SplitHero from "@/components/SplitHero";
import EditorialSplit from "@/components/EditorialSplit";
import PillarRow from "@/components/PillarRow";
import CorporateEnquiryForm from "@/components/CorporateEnquiryForm";
import Footer from "@/components/Footer";

export const metadata = pageMetadata({
  title: "Corporate Ayurvedic Wellness | Sa-Hitam Ayurveda",
  description:
    "Ayurvedic wellness programmes for teams from Sa-Hitam Ayurveda — on-site wellness days, executive stress programmes, and corporate retreat packages, built by the same Vaidyas who run the clinic.",
  path: "/corporate",
});

// The three offerings mirror the "Interested In" options on the enquiry form.
const offerings = [
  {
    title: "Team Wellness Days",
    description:
      "On-site sessions built around your workplace — guided breathwork, posture and desk-strain care, and a Vaidya-led talk on daily routine (dinacharya).",
  },
  {
    title: "Executive Stress Programs",
    description:
      "Confidential one-on-one consultations for senior staff: pulse assessment, a personalised protocol, and follow-up check-ins over a defined period.",
  },
  {
    title: "Corporate Retreat Packages",
    description:
      "Off-site immersive stays that pair classical Panchakarma and sattvic food with quiet, unhurried time away from the desk.",
  },
];

export default function CorporatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      {/* Light editorial hero — bar needs its solid dark-on-bone state */}
      <Navbar solid />

      <main className="flex-1">
        {/* §1 — Hero (two-column split, matching the Clinic page pattern). */}
        <SplitHero
          image="/images/corporate-hero.jpg"
          imageAlt="Ayurvedic wellness session at the workplace"
          eyebrow="For Organisations"
          title="Wellness, brought to your workplace."
          subtitle={[
            "Bring classical, physician-guided wellness into the workplace — without the wellness-week gimmicks.",
            "Programmes are built by the same Vaidyas who run the clinic — assessment first, then a protocol suited to your team and the season.",
          ]}
          primaryCta={{ label: "Get in Touch", href: "#enquire" }}
        />

        {/* §2 — Why corporate wellness at Sahitam */}
        <EditorialSplit
          image="/images/weekly-events.jpg"
          imageAlt="A group wellness session at the Sahitam clinic"
          eyebrow="The Approach"
          heading="Workplace wellness, practised as clinical Ayurveda"
          paragraphs={[
            "Most corporate wellness stops at a one-off session and a fruit basket. Sahitam's programmes are built by the same Vaidyas who run the clinic — assessment first, then a protocol suited to your team and the season.",
            "We work at three scales: short on-site wellness days for the whole team, confidential one-on-one programmes for leadership under sustained stress, and off-site retreat packages when a reset needs real time and distance.",
            "Every engagement is scoped with you. Tell us the team size and what you're hoping to address, and we'll come back with a plan and a quote.",
          ]}
        />

        {/* §3 — What we offer */}
        <PillarRow
          eyebrow="What We Offer"
          heading="Three ways to begin"
          intro="Pick the format that fits where your team is right now — or tell us you're not sure yet and we'll advise."
          pillars={offerings}
        />

        {/* §4 — Enquiry form (writes to corporateEnquiries; id="enquire") */}
        <CorporateEnquiryForm />
      </main>

      {/* §5 — Footer */}
      <Footer />
    </div>
  );
}
