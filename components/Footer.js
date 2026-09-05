import { telHref, whatsappHref, mailtoHref, CONTACT_EMAIL } from "@/lib/contact";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Retreat", href: "#retreat" },
];

const contactItems = [
  { label: "Phone", href: telHref },
  { label: CONTACT_EMAIL, href: mailtoHref },
  { label: "WhatsApp", href: whatsappHref() },
];

function ColumnHeading({ children }) {
  return (
    <p className="font-manrope font-bold text-[11px] uppercase tracking-button text-gold">
      {children}
    </p>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-olive text-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-10 md:gap-9">
        <h2 className="font-serif font-bold text-bone text-3xl md:text-[44px] leading-none tracking-tightest max-w-[583px]">
          Begin your journey with Sahitam.
        </h2>

        <div className="flex flex-col sm:flex-row flex-wrap gap-10 md:gap-20">
          <div className="flex flex-col gap-2.5 w-[260px] max-w-full">
            <ColumnHeading>Brand</ColumnHeading>
            <p className="font-sans font-medium text-[15px] leading-normal text-bone">
              <span className="block">SA-HITAM AYURVEDA</span>
              <span className="block">Sutra for Health</span>
            </p>
          </div>

          <div className="flex flex-col gap-2.5 w-[260px] max-w-full">
            <ColumnHeading>Navigation</ColumnHeading>
            <ul className="font-sans font-medium text-[15px] leading-normal text-bone space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:underline focus-ring rounded">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 w-[260px] max-w-full">
            <ColumnHeading>Contact</ColumnHeading>
            <ul className="font-sans font-medium text-[15px] leading-normal text-bone space-y-1">
              {contactItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:underline focus-ring rounded"
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="font-sans text-xs text-bone/60 pt-4 border-t border-bone/15">
          &copy; {new Date().getFullYear()} Sahitam Healthcare &amp; Wellness LLP.
          Ayurvedic advice and therapies offered are complementary traditional
          practices and do not replace emergency medical care.
        </p>
      </div>
    </footer>
  );
}
