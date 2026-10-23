const doctors = [
  {
    id: "doc-1",
    name: "Dr. Poorna Hebbar",
    designation: "Founder & Ayurveda Physician, Sahitam Ayurveda",
    qualification:
      "BAMS (RGUHS) · Yoga Instructor Course (RYS 200) · BLS · Motivational Interviewing (NIMHANS) · KAUPB Reg. No. 55518 A",
    focus:
      "Rejuvenative & Geriatric Care · Women & Children's Wellness · Preventive Wellness · Medical Astrology · Joint & Spine Care · Yoga · Diet & Nutrition",
    bio: "She is passionate about making Ayurveda practical, relevant and meaningful for modern life. Her work focuses on preventive wellness, women's and children's health, rejuvenation and healthy ageing, with an emphasis on food, lifestyle, yoga and conscious living. She believes true healthcare begins long before illness — with how we eat, live, move and care for ourselves every day.",
    image: "/images/doctor-2.jpg",
    // Her hair starts almost at the top edge of the source photo, so a
    // pure "top" crop leaves virtually no headroom on the fixed-height
    // mobile card — nudge down slightly to avoid feeling clipped.
    mobileObjectPositionClass: "object-[center_12%]",
  },
  {
    id: "doc-2",
    name: "Dr. Jishnu Sujit",
    designation: "Founder & Consulting Physician, Sahitam Ayurveda",
    qualification:
      "BAMS (RGUHS) · PG Diploma in Clinical Psychology · Motivational Interviewing (NIMHANS) · KAUPB Reg. No. 56291 A",
    focus: "Gut Health · Mental Health · Pain Management · Marma · Holistic Performance",
    bio: "He focuses on gut health, mental wellness, pain management, Marma therapy and holistic human performance. His approach centres on engineering health through conscious awareness, helping individuals understand the signals of their body and mind, and consciously shape their habits, decisions, environment and daily choices towards greater health and performance.",
    image: "/images/doctor-1.jpg",
    // More headroom above his head in the source photo — a straight
    // top crop keeps the full head in frame with no adjustment needed.
    mobileObjectPositionClass: "object-top",
  },
];

// Renders one "Label : value" line. Any value still marked "TBD" is shown
// italic and muted so it reads as an open placeholder, never as a confirmed
// credential.
function DoctorDetail({ label, value }) {
  const pending = value.includes("TBD");
  return (
    <p
      className={`font-body text-[15px] ${
        pending ? "italic text-taupe/60" : "text-taupe"
      }`}
    >
      <span className={`font-bold ${pending ? "not-italic" : ""}`}>{label}</span> :{" "}
      {value}
    </p>
  );
}

export default function DoctorsSection() {
  return (
    <section id="doctors" className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-9">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-16">
          <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl lg:text-[64px] leading-none tracking-tightest lg:max-w-[586px]">
            Guided by Experienced Ayurvedic Physicians
          </h2>
          {/* Hidden on mobile — heading only there */}
          <a
            href="/#contact"
            className="hidden md:inline-flex items-center justify-center bg-forest text-white font-manrope font-bold text-sm md:text-base uppercase tracking-button px-10 py-4 rounded-[6px] hover:bg-forest/90 focus-ring transition-transform active:scale-[0.98] lg:flex-1"
          >
            Book Consultation
          </a>
        </div>

        <p className="hidden md:block font-body text-taupe max-w-[978px]">
          Our consultations are conducted by dedicated practitioners who honor
          classical diagnosis with unhurried, personalized attention.
        </p>

        {/* Profile cards */}
        <div className="flex flex-col gap-9">
          {doctors.map((doc) => (
            <article
              key={doc.id}
              className="bg-beige flex flex-col sm:flex-row gap-6 md:gap-10 p-4"
            >
              <img
                src={doc.image}
                alt={`Portrait of ${doc.name}`}
                className={`w-full sm:w-[300px] lg:w-[348px] h-[300px] sm:h-auto sm:self-stretch object-cover ${doc.mobileObjectPositionClass} sm:object-center shrink-0`}
              />
              <div className="flex flex-col justify-center gap-2.5 py-2">
                <h3 className="font-serif font-bold text-wood text-[26px] md:text-[28px] leading-tight">
                  {doc.name}
                </h3>
                <p className="font-serif font-bold text-wood text-lg md:text-[20px] leading-tight">
                  {doc.designation}
                </p>
                <DoctorDetail label="Qualification" value={doc.qualification} />
                <DoctorDetail label="Focus" value={doc.focus} />
                {doc.bio && (
                  <p className="font-body text-[15px] text-taupe pt-1">{doc.bio}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
