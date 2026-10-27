import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import SplitHero from "@/components/SplitHero";
import EditorialSplit from "@/components/EditorialSplit";
import PillarRow from "@/components/PillarRow";
import CorporateFocusAreas from "@/components/CorporateFocusAreas";
import BrochureDownload from "@/components/BrochureDownload";
import CorporateEnquiryForm from "@/components/CorporateEnquiryForm";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata = pageMetadata({
  title: "Corporate Workplace Health & Wellbeing | Sa-Hitam Ayurveda",
  description:
    "A personalised, preventive and measurable approach to workplace health. Sahitam helps organisations build healthier workplaces through preventive health education, health assessments and personalised wellbeing programmes.",
  path: "/corporate",
});

const BROCHURE_HREF = "/files/sahitam-corporate-wellness-brochure.pdf";

// Approach framework: UNDERSTAND → ASSESS → PERSONALISE → RESTORE → SUSTAIN
const frameworkSteps = [
  {
    title: "UNDERSTAND",
    description:
      "Understand the person behind the symptoms, lifestyle and health goals.",
  },
  {
    title: "ASSESS",
    description:
      "Build a deeper understanding of current health, habits and individual needs.",
  },
  {
    title: "PERSONALISE",
    description:
      "Create a tailored approach based on individual needs, lifestyle and goals.",
  },
  {
    title: "RESTORE",
    description:
      "Support wellbeing through personalised care, nourishment, movement and rest.",
  },
  {
    title: "SUSTAIN",
    description:
      "Help healthier behaviours continue beyond the programme.",
  },
];

// Progression tracked across engagements
const uniqueProgression = [
  "PARTICIPATION",
  "ENGAGEMENT",
  "BEHAVIOUR CHANGE",
  "HEALTH OUTCOMES",
  "BUSINESS OUTCOMES",
];

// The three offerings mirror the "Interested In" options on the enquiry form.
const offerings = [
  {
    title: "TEAM WELLNESS PROGRAMMES",
    description:
      "Preventive health experiences designed around the everyday needs of your workforce — combining health education, Ayurveda, nutrition, movement, stress management and practical lifestyle practices.",
  },
  {
    title: "PERSONALISED LEADERSHIP WELLNESS",
    description:
      "Confidential, one-to-one health programmes for leaders and teams experiencing sustained demands. Each programme begins with an individual assessment and develops into a personalised protocol with follow-up support.",
  },
  {
    title: "SAHITAM RETREAT",
    tagline: "STEP AWAY. SLOW DOWN. RESET.",
    description: [
      "A deeper health experience designed for those who need more than consultations and treatments.",
      "A deeper health experience for teams who need time away from the demands of everyday work. Set amidst the Western Ghats, the retreat brings together personalised Ayurvedic care, nourishing food, movement, rest, education, cultural immersion and connection with nature.",
    ],
  },
];

export default function CorporatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      {/* Light editorial hero — bar needs its solid dark-on-bone state */}
      <Navbar solid />

      <main className="flex-1">
        {/* §1 — Hero (id is observed by FloatingWhatsApp) */}
        <div id="corporate-hero">
          <SplitHero
            image="/images/corporate-hero.jpg"
            imageAlt="Ayurvedic wellness session at the workplace"
            eyebrow="For Organisations"
            title="HEALTHIER PEOPLE. STRONGER ORGANISATIONS."
            subtitle={[
              "Employee health shapes energy, focus, engagement, productivity and long-term workforce resilience.",
              "Sahitam helps organisations build healthier workplaces through preventive health education, health assessments and personalised wellbeing programmes.",
            ]}
            primaryCta={{ label: "Get in Touch", href: "#enquire" }}
            secondaryCta={{
              label: "Download Brochure",
              href: BROCHURE_HREF,
              download: "Sahitam-Corporate-Wellness-Brochure.pdf",
            }}
          />
        </div>

        {/* §1b — Focus areas: Sleep & Mental Wellbeing · Spine, Joint & Muscle
            Care · Yoga, Diet & Lifestyle — each expands with "See more" */}
        <CorporateFocusAreas />

        {/* §2 — Approach section */}
        <EditorialSplit
          image="/images/weekly-events.jpg"
          imageAlt="A group wellness session at the Sahitam clinic"
          eyebrow="The Approach"
          heading="A PREVENTIVE APPROACH TO WORKPLACE HEALTH"
          paragraphs={[
            "Workplace wellbeing should go beyond one-off activities. Sahitam works with organisations to understand their people, assess their needs and create personalised programmes that support healthier behaviours over time.",
          ]}
        />

        {/* §2b — Framework: UNDERSTAND → ASSESS → PERSONALISE → RESTORE → SUSTAIN */}
        <section className="w-full bg-bone -mt-4 md:-mt-6 pb-12 md:pb-16">
          <div className="max-w-editorial mx-auto px-5 md:px-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
              {frameworkSteps.map((step, i) => (
                <article
                  key={i}
                  className="bg-beige flex flex-col gap-3 p-5 md:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-wood/70 text-2xl md:text-3xl leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < frameworkSteps.length - 1 && (
                      <span
                        className="text-wood/40 font-serif text-lg hidden lg:inline-block"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-deep-brown text-lg md:text-xl leading-snug tracking-tightest">
                    {step.title}
                  </h3>
                  <p className="font-body text-taupe text-[15px] leading-relaxed">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §3 — What makes our approach unique */}
        <section className="w-full bg-bone py-10 md:py-[43px]">
          <div className="max-w-editorial mx-auto px-5 md:px-16">
            <div className="max-w-[760px] mx-auto flex flex-col gap-4 md:gap-[18px] text-center">
              <span className="font-eyebrow text-wood tracking-tracked">
                Accountability &amp; Results
              </span>
              <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
                WHAT MAKES OUR APPROACH UNIQUE?
              </h2>
              <div className="flex flex-col gap-4 font-body text-taupe">
                <p>
                  Every Sahitam programme begins with defined objectives,
                  baseline assessments and agreed KPIs.
                </p>
                <p>
                  This allows organisations to track not only participation,
                  but also engagement, behaviour change, relevant health outcomes
                  and business outcomes over time.
                </p>
              </div>
            </div>

            {/* Progression flow */}
            <div className="mt-8 md:mt-10 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-center">
                {uniqueProgression.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col md:flex-row items-center gap-2"
                  >
                    <div className="w-full bg-beige/80 border border-wood/15 p-4 text-center rounded-brand shadow-card flex items-center justify-center min-h-[72px]">
                      <span className="font-eyebrow text-deep-brown font-bold tracking-tracked text-xs leading-snug">
                        {item}
                      </span>
                    </div>
                    {idx < uniqueProgression.length - 1 && (
                      <span
                        className="text-wood/50 font-serif text-lg hidden md:inline-block px-1"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    )}
                    {idx < uniqueProgression.length - 1 && (
                      <span
                        className="text-wood/50 font-serif text-base md:hidden py-1"
                        aria-hidden="true"
                      >
                        &darr;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* §4 — Privacy */}
        <section className="w-full bg-bone py-6 md:py-8">
          <div className="max-w-editorial mx-auto px-5 md:px-16">
            <div className="max-w-[760px] mx-auto bg-beige/40 border border-wood/15 rounded-brand p-6 sm:p-8 flex flex-col gap-3">
              <span className="font-eyebrow text-wood tracking-tracked">
                Privacy &amp; Governance
              </span>
              <h2 className="font-serif font-bold text-deep-brown text-2xl md:text-3xl leading-snug tracking-tightest">
                YOUR PEOPLE&apos;S PRIVACY COMES FIRST.
              </h2>
              <p className="font-body text-taupe leading-relaxed">
                Individual health information remains private. Organisations
                receive aggregated insights that help them understand
                programme participation, engagement and outcomes without
                exposing identifiable personal health information.
              </p>
            </div>
          </div>
        </section>

        {/* §5 — Programmes */}
        <PillarRow
          eyebrow="What We Offer"
          heading="PROGRAMMES DESIGNED AROUND YOUR ORGANISATION"
          intro="From organisation-wide preventive health programmes to personalised leadership care and immersive retreats, each engagement is shaped around your people, objectives and needs."
          pillars={offerings}
        />

        {/* §5b — Brochure download */}
        <BrochureDownload
          href={BROCHURE_HREF}
          fileName="Sahitam-Corporate-Wellness-Brochure.pdf"
          eyebrow="Corporate Brochure"
          heading="Share the full programme with your team."
          body="Download our corporate wellness brochure — programme details, what's included and how we work with organisations."
          meta="PDF · 8 pages · 4 MB"
        />

        {/* §6 — Enquiry form (writes to corporateEnquiries; id="enquire") */}
        <CorporateEnquiryForm />
      </main>

      {/* §7 — Footer. Olive bottom padding (footer colour) keeps the last
          footer lines clear of the floating WhatsApp button at max scroll. */}
      <div className="bg-olive pb-[calc(88px+env(safe-area-inset-bottom))]">
        <Footer />
      </div>

      {/* Floating WhatsApp — hidden over the hero and the enquiry form */}
      <FloatingWhatsApp
        heroId="corporate-hero"
        hideOnId="enquire"
        message="Hi Sahitam, I'm enquiring about corporate wellness programmes for our organisation."
      />
    </div>
  );
}
