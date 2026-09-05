export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
        {/* Editorial row — image left, copy right. Figma gap ~149px */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-24 xl:gap-[149px] items-start">
          {/* Mobile-only heading — sits above the image on small screens */}
          <h2 className="lg:hidden font-serif font-bold text-deep-brown text-4xl leading-none tracking-tightest">
            Authentic Ayurveda for Contemporary Life
          </h2>

          <div className="w-full max-w-[401px] shrink-0">
            <img
              src="/images/about.png"
              alt="Traditional Ayurvedic preparation of herbal formulations"
              className="w-full h-[360px] md:h-[501px] object-cover rounded-[2px]"
            />
          </div>

          <div className="flex-1 flex flex-col gap-4 md:gap-[18px]">
            <h2 className="hidden lg:block font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
              Authentic Ayurveda for Contemporary Life
            </h2>

            <div className="flex flex-col gap-4 font-body text-taupe">
              <p>
                <span className="text-deep-brown">At </span>
                <span className="font-extrabold text-deep-brown">
                  Sahitam Healthcare &amp; Wellness
                </span>
                <span className="text-deep-brown">
                  , we practice Ayurveda not merely as ancient treatments, but as
                  a living clinical discipline. Our center was founded on the
                  conviction that true healing emerges when individual
                  constitution (Prakriti), seasonal rhythms, and targeted
                  botanical formulations are brought into harmony.
                </span>
              </p>
              <p className="text-deep-brown">
                Every protocol is supervised by qualified Vaidyas with decades of
                hereditary and clinical expertise. We prioritize deep diagnostic
                precision through Nadi Pariksha (pulse analysis) and tailored
                dietary guidance before administering classical Panchakarma
                therapies.
              </p>
              <p className="text-deep-brown">
                Whether you seek profound rejuvenation, chronic symptom
                management, or stress restoration, Sahitam provides an unhurried,
                grounding sanctuary built on genuine heritage and unwavering
                trust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
