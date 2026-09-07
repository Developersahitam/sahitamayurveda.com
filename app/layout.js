import { Cormorant_Garamond, DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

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
  title: "Sahitam Healthcare & Wellness | Heritage Ayurvedic Healing & Consultation",
  description:
    "Experience bespoke Ayurvedic care, traditional Panchakarma treatments, and personalized wellness consultations at Sahitam Healthcare & Wellness LLP.",
  keywords: [
    "Ayurveda",
    "Sahitam Healthcare",
    "Dosha Quiz",
    "Panchakarma",
    "Ayurvedic Consultation",
    "Vata Pitta Kapha",
    "Holistic Wellness",
  ],
  openGraph: {
    title: "Sahitam Healthcare & Wellness",
    description: "Heritage Ayurvedic healthcare, doctor consultations, and personalized Dosha assessments.",
    type: "website",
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
      </body>
    </html>
  );
}
