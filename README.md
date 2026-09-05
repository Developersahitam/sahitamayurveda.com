# Sahitam Healthcare & Wellness LLP

A single-page, scroll-driven marketing website for **Sahitam Healthcare & Wellness LLP**, blending heritage luxury with contemporary Ayurvedic medicine.

---

## 🌿 Highlights

- **Heritage Luxury Aesthetic**: Custom color palette (Olive `#344B33`, Wood `#52341D`, Ivory `#FFFFE3`, Lotus Pink `#D59FB4`, Indigo `#0E0E2C`).
- **Typography System**: Cormorant Garamond (Heritage / Display), DM Sans (Content / Trust), Manrope (Digital UI / Actions).
- **"Know Your Dosha" Self-Assessment**: Full-width editorial quiz with dash progress indicators, tally/tie-breaker scoring logic, and dual consultation pathways:
  1. Direct WhatsApp consultation with dynamic message formatting & doctor preference notes.
  2. Scheduled callback lead capture with Firebase Firestore integration.
- **Retreat Waitlist**: "Coming Soon" private preview registration with Firestore collection `retreatWaitlist`.
- **Responsive & Accessible**: Mobile-first architecture tested from 375px to 1440px+, keyboard focus states, WCAG contrast compliance, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router) + React 18
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom design tokens
- **Icons & UI**: Lucide React + custom inline SVGs
- **Database**: [Firebase Firestore](https://firebase.google.com/) (`leads`, `retreatWaitlist`)
- **Fonts**: Google Fonts (`Cormorant Garamond`, `DM Sans`, `Manrope`) via `next/font/google`

---

## 📁 Directory Structure

```
├── app/
│   ├── globals.css         # Color tokens, typography utility classes, scrollbar styling
│   ├── layout.js          # Google Fonts setup & SEO meta tags
│   └── page.js            # Main scroll-driven landing page
├── components/
│   ├── AboutSection.js     # Brand heritage story & philosophy
│   ├── DoctorsSection.js   # Side-by-side equal-weight Vaidya profiles
│   ├── DoshaQuizSection.js # Interactive Dosha quiz, WhatsApp routing & callback form
│   ├── Footer.js           # Solid Wood closing block with directions & contacts
│   ├── HeroSection.js      # Cormorant Garamond display header & CTA
│   ├── Navbar.js           # Sticky nav with logo placeholder & mobile drawer
│   ├── OrganicDivider.js   # Organic hand-drawn SVG divider
│   ├── PlaceholderImage.js # Labeled textural photography placeholder component
│   ├── RetreatSection.js   # Coming Soon retreat & waitlist form (.bg-retreat hook)
│   └── TreatmentsSection.js# Curated therapies with inline expand/collapse
├── lib/
│   └── firebase.js         # Firestore initialization, lead submission & retreat waitlist
├── .env.local.example      # Environment variables template
├── package.json
└── tailwind.config.js
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```

Fill in your Firebase credentials and WhatsApp contact number:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
NEXT_PUBLIC_CONTACT_EMAIL=enquiry@example.com
RESEND_API_KEY=your_resend_api_key
NOTIFICATION_FROM_EMAIL=enquiry@example.com
NOTIFICATION_RECIPIENT_EMAIL=enquiry@example.com
```

> **Note**: If Firebase environment variables are not set, `lib/firebase.js` operates in mock mode for zero-friction local testing without throwing errors.

> **Note**: Form submissions (contact, consultation callback, retreat waitlist) also send an email notification via [Resend](https://resend.com) through `/api/send-notification`, in addition to the Firestore write. `RESEND_API_KEY` is a server-only variable (no `NEXT_PUBLIC_` prefix) — get one from your Resend dashboard. If it's missing or sending fails, the error is logged server-side and swallowed; the form submission itself still succeeds since the Firestore write already completed.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Firestore Schema

### `leads` Collection
```json
{
  "name": "Smt. Radhika Iyer",
  "phone": "+91 98765 43210",
  "email": "radhika@example.com",
  "doshaResult": "Vata",
  "preferFemaleDoctor": true,
  "source": "callback_form",
  "createdAt": "Timestamp"
}
```

### `retreatWaitlist` Collection
```json
{
  "email": "guest@example.com",
  "createdAt": "Timestamp"
}
```
