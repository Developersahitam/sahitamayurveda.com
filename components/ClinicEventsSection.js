import PlaceholderImage from "@/components/PlaceholderImage";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/contact";

// Placeholder deep-link message — mirrors the pattern used in ContactSection.
const WHATSAPP_PREFILL = "Hi, I would like to know about the weekly events at Sahitam.";

/**
 * Clinic page — "Weekly Events at Sahitam" section. Follows the EditorialSplit
 * layout (image column beside an editorial copy stack) so it sits consistently
 * with the rest of the Clinic page. Pass `image={null}` to fall back to the
 * shared PlaceholderImage. The CTA reuses the WhatsApp button styling + wa.me
 * link pattern established in ContactSection.
 */
export default function ClinicEventsSection({
  image = "/images/weekly-events.jpg",
  imageAlt = "A weekly wellness session at the Sahitam clinic",
}) {
  return (
    <section className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
        <div className="flex flex-col gap-10 lg:gap-24 xl:gap-[120px] items-start lg:flex-row">
          <div className="w-full lg:max-w-[401px] shrink-0">
            {image ? (
              <img
                src={image}
                alt={imageAlt}
                className="w-full aspect-[4/3] object-cover rounded-brand"
              />
            ) : (
              <PlaceholderImage
                aspectRatio="4:3"
                label="Weekly events photo to come"
                textureTheme="sanctuary"
              />
            )}
          </div>

          <div className="flex-1 flex flex-col gap-4 md:gap-[18px]">
            <span className="font-eyebrow text-wood tracking-tracked">
              At the Clinic
            </span>
            <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
              Weekly Events at Sahitam
            </h2>
            <div className="flex flex-col gap-4 font-body text-taupe">
              <p>
                Join us for weekly wellness sessions and community events at the
                clinic. The clinic hosts regular weekly events and sessions —
                more details to follow soon.
              </p>
            </div>

            <a
              href={whatsappHref(WHATSAPP_PREFILL)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 self-start bg-olive text-bone font-manrope font-bold text-sm uppercase tracking-button px-5 py-4 rounded-[6px] hover:bg-olive/90 focus-ring transition-transform active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
