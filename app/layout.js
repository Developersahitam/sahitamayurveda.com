import { Cormorant_Garamond, DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  // `default` is used by any route without its own title; `template` wraps the
  // short titles the sub-pages set (e.g. "The Clinic" -> "The Clinic | Sa-Hitam Ayurveda").
  title: {
    default: "Sa-Hitam Ayurveda | Ayurvedic Healthcare & Wellness Clinic",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Sa-Hitam Ayurveda is a hereditary Ayurvedic clinic offering classical diagnosis through Nadi Pariksha, physician-guided Panchakarma, bespoke therapies, and personalised Dosha-based wellness consultations.",
  applicationName: SITE_NAME,
  authors: [{ name: "Sahitam Healthcare & Wellness LLP" }],
  keywords: [
    "Sa-Hitam Ayurveda",
    "Ayurveda",
    "Ayurvedic clinic",
    "Ayurvedic Consultation",
    "Panchakarma",
    "Nadi Pariksha",
    "Dosha Quiz",
    "Vata Pitta Kapha",
    "Holistic Wellness",
  ],
  alternates: { canonical: "/" },
  // Favicon set lives in public/ and is referenced by absolute path. Only the
  // sizes actually shipped are listed here (16/48/192 PNGs were not provided).
  // public/favicon.ico is also served at /favicon.ico for legacy auto-discovery.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon-180.png",
    other: [
      { rel: "icon", url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "LdTSR8rQNb0LdYpMFiaGtJy1VW4qPdCLgb5iLLLKH4U",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: SITE_URL,
    title: "Sa-Hitam Ayurveda | Ayurvedic Healthcare & Wellness Clinic",
    description:
      "Hereditary Ayurvedic care — classical diagnosis, physician-guided Panchakarma, and personalised Dosha-based wellness consultations.",
    images: [
      { url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sa-Hitam Ayurveda | Ayurvedic Healthcare & Wellness",
    description:
      "Hereditary Ayurvedic care — classical diagnosis, Panchakarma, and personalised wellness consultations.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="bg-bone text-deep-brown font-sans antialiased selection:bg-lotus selection:text-deep-brown min-h-screen">
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
