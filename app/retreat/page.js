import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import EditorialSplit from "@/components/EditorialSplit";
import RetreatSection from "@/components/RetreatSection";
import BrochureDownload from "@/components/BrochureDownload";

const BROCHURE_HREF = "/files/sahitam-ayurveda-retreat-brochure.pdf";
import Footer from "@/components/Footer";

export const metadata = pageMetadata({
  title: "Ayurvedic Retreat | Sa-Hitam Ayurveda",
  description:
    "A personalised Ayurvedic retreat experience — care, food, movement, rest, education and time away from the demands of everyday life. Coming soon from Sa-Hitam Ayurveda.",
  path: "/retreat",
});

export default function RetreatPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bone text-deep-brown">
      <Navbar />

      <main className="flex-1">
        {/* §1 — Hero */}
        <PageHero
          image="/images/retreat-hero-room.jpg"
          imagePosition="center 20%"
          eyebrow="Coming Soon"
          title="STEP AWAY. SLOW DOWN. RESET."
          subtitle="A deeper health experience for those who need more than consultations and treatments."
          featureLine="A personalised retreat experience that brings together Ayurvedic care, nourishing food, movement, rest, education and time away from the demands of everyday life."
          cta={{ label: "Explore the Retreat", href: "#retreat-intro" }}
          secondaryCta={{
            label: "Download Brochure",
            href: BROCHURE_HREF,
            download: "Sahitam-Ayurveda-Retreat-Brochure.pdf",
          }}
        />

        {/* §2 — Intro / Vision: THE RETREAT */}
        <EditorialSplit
          id="retreat-intro"
          layout="centered"
          eyebrow="The Retreat"
          heading="A space to heal, reset and reconnect"
          paragraphs={[
            "Some health journeys need more than an appointment.",
            "Sahitam Retreat is designed as a space where care can unfold with time — away from the pace, distractions and demands of everyday life.",
            "Set amidst the Western Ghats, the retreat draws from a landscape shaped by forests, rain, stone, soil and rivers. Here, nature is not simply a backdrop; it becomes part of the experience.",
            "The retreat brings together personalised Ayurvedic care, nourishing food, movement, rest, education, cultural immersion and quiet time to create a deeper experience of wellbeing.",
          ]}
        />

        {/* §3 — Ayurvedic Care */}
        <EditorialSplit
          id="ayurvedic-care"
          layout="centered"
          eyebrow="Personalised Care"
          heading="Care that begins with understanding"
          paragraphs={[
            "Every person's health journey is different.",
            "Our physicians take the time to understand the person behind the symptoms, their lifestyle, health goals and individual needs before shaping their care.",
            "The retreat experience is personalised around this understanding, bringing together classical Ayurvedic principles with practical approaches to contemporary wellbeing.",
          ]}
        />

        {/* §4 — The Retreat Experience: 6 elements */}
        <section id="retreat-experience" className="w-full bg-bone">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-9">
            <div className="flex flex-col gap-4 max-w-[720px]">
              <span className="font-eyebrow text-wood tracking-tracked">
                The Retreat Experience
              </span>
              <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
                More than a stay
              </h2>
              <p className="font-body text-taupe">
                The retreat is designed around the idea that healing needs space,
                time and attention.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Personalised Ayurvedic Care",
                  description:
                    "Physician-guided care shaped around your individual health needs and goals.",
                },
                {
                  title: "Nourishing Food",
                  description:
                    "Food designed to support the body and complement the retreat experience.",
                },
                {
                  title: "Movement",
                  description:
                    "Gentle, intentional movement that reconnects you with your body.",
                },
                {
                  title: "Rest",
                  description:
                    "Time and space to slow down, recover and step away from everyday demands.",
                },
                {
                  title: "Education",
                  description:
                    "Understand your body, your habits and the practices that can support lasting wellbeing.",
                },
                {
                  title: "Cultural Immersion",
                  description:
                    "Experience the landscape, traditions and cultural richness of the Western Ghats.",
                },
              ].map((item, i) => (
                <article
                  key={i}
                  className="bg-beige flex flex-col gap-3 p-6 md:p-7"
                >
                  <span className="font-serif font-bold text-wood/70 text-3xl md:text-4xl leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif font-bold text-deep-brown text-xl md:text-[22px] leading-snug tracking-tightest">
                    {item.title}
                  </h3>
                  <p className="font-body text-taupe text-[15px]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §5 — Western Ghats */}
        <section id="western-ghats" className="w-full bg-bone scroll-mt-24">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
            <div className="max-w-[760px] mx-auto flex flex-col gap-4 md:gap-[18px] text-center">
              <span className="font-eyebrow text-wood tracking-tracked">
                The Setting
              </span>
              <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
                A landscape that invites you to slow down
              </h2>
              <div className="flex flex-col gap-4 font-body text-taupe">
                <p>
                  The Western Ghats hold centuries of ecological and cultural
                  memory.
                </p>
                <p>
                  Forests, rain, mountains, rivers and soil create an
                  environment that naturally encourages a different pace of
                  living.
                </p>
                <p>
                  At Sahitam Retreat, this connection with place becomes part
                  of the experience — helping you step away from the familiar
                  and reconnect with yourself and the world around you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* §6 — 5 Elements / 21 Tattvas */}
        <section id="five-elements" className="w-full bg-beige scroll-mt-24">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
            <div className="max-w-[760px] mx-auto flex flex-col gap-4 md:gap-[18px] text-center">
              <span className="font-eyebrow text-wood tracking-tracked">
                Connect with the 5 Elements
              </span>
              <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
                21 Tattvas
              </h2>
              <div className="flex flex-col gap-4 font-body text-taupe">
                <p>
                  Ayurveda sees health as a relationship between the individual
                  and the world around them.
                </p>
                <p>
                  The retreat creates space to explore this relationship through
                  the five elements and the 21 tattvas — not simply as concepts
                  to learn, but as a way to observe, understand and reconnect
                  with the experience of being alive.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* §7 — Experience Flow */}
        <section id="experience-flow" className="w-full bg-bone scroll-mt-24">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-9">
            <div className="flex flex-col gap-4 max-w-[720px]">
              <span className="font-eyebrow text-wood tracking-tracked">
                The Journey
              </span>
              <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
                Understand · Experience · Restore · Reconnect · Sustain
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                {
                  step: "Understand",
                  copy: "Begin by understanding yourself, your health and your needs.",
                },
                {
                  step: "Experience",
                  copy: "Step into a slower rhythm through care, food, movement, nature and learning.",
                },
                {
                  step: "Restore",
                  copy: "Give your body and mind the time and support needed to recover.",
                },
                {
                  step: "Reconnect",
                  copy: "Reconnect with yourself, your surroundings and healthier ways of living.",
                },
                {
                  step: "Sustain",
                  copy: "Take the practices and understanding from the retreat back into everyday life.",
                },
              ].map((item, i) => (
                <article
                  key={i}
                  className="bg-beige flex flex-col gap-3 p-6 md:p-7"
                >
                  <span className="font-serif font-bold text-wood/70 text-3xl md:text-4xl leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif font-bold text-deep-brown text-xl md:text-[22px] leading-snug tracking-tightest">
                    {item.step}
                  </h3>
                  <p className="font-body text-taupe text-[15px]">
                    {item.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* §7b — Brochure download */}
        <BrochureDownload
          href={BROCHURE_HREF}
          fileName="Sahitam-Ayurveda-Retreat-Brochure.pdf"
          eyebrow="Retreat Brochure"
          heading="Take the retreat brochure with you."
          body="Our Ayurveda retreat packages, therapies, stay and everything you need to plan your visit — in one PDF."
          meta="PDF · 11 pages · 9 MB"
        />

        {/* §8 — Stay Connected / Waitlist */}
        <RetreatSection
          eyebrow="Stay Connected"
          heading="Be part of the journey."
          body="The Sahitam Retreat is taking shape with the same care we bring to every health journey. Join the private preview list and we'll let you know when retreat experiences and reservations open."
        />

        {/* §9 — Final CTA */}
        <section className="w-full bg-olive text-bone">
          <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-6 md:gap-9">
            <h2 className="font-serif font-bold text-bone text-3xl md:text-[44px] leading-none tracking-tightest max-w-[583px]">
              Step Away. Slow Down. Reset.
            </h2>
            <p className="font-body text-bone/90 max-w-[644px]">
              Sahitam Retreat — a space to pause, restore and return to life with
              a deeper understanding of your wellbeing.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
