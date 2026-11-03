# Sahitam website — Handover, decisions & roadmap

> **For any developer or AI assistant picking up this project: read this file first.**
> It records what exists, why it was built this way, what the client has asked
> for next, and the integration points ("hooks") already prepared for those
> plans. Keep it updated whenever a decision or plan changes — add to
> "Decision log" and "Roadmap" rather than deleting history.

Last updated: 27 Oct 2026 (blog + clinic dashboard)

---

## 1. What this is

Website for **Sahitam (SaHitam) Ayurveda & Wellness Hospital** — Sahitam
Healthcare & Wellness LLP, Bengaluru. Ayurvedic clinic + corporate wellness
programmes + a retreat (with Banana County Resort, Yellapur).

- Live: https://sahitamayurveda.com
- Repo: github.com/Developersahitam/sahitamayurveda.com
- Hosting: Vercel (deploys from `main`)
- Database: Firebase Firestore (+ Admin SDK on the server)
- Email notifications: Resend
- Stack: Next.js 14 (App Router), React 18, Tailwind CSS 3

**Audience priority: mobile first.** Most visitors (patients and HR teams) come
from phones — every feature must be checked at ~390px width before desktop.

### Accounts (all owned by the client — never move these to personal accounts)
| Service | Login |
|---|---|
| GitHub, Vercel, (Supabase — unused) | dev@sahitamayurveda.com |
| Firebase (Firestore, Admin keys) | admin.sahitam@gmail.com |

Secrets live only in `.env.local` (local) and Vercel → Project → Environment
Variables. See `.env.local.example` for the full list. Never commit `.env.local`.

---

## 2. Site map

| Route | Purpose | Main files |
|---|---|---|
| `/` | Home: hero, about (Food · Health · Education pillars), doctors, treatments, testimonials, Dosha CTA, contact | `app/page.js`, `components/*Section.js` |
| `/quiz` | 16-question Dosha assessment → result → "Consult a Vaidya" on WhatsApp | `components/DoshaQuizSection.js` |
| `/treatments` | Treatment menu | `app/treatments/page.js` |
| `/clinic` | Clinic page | `app/clinic/page.js` |
| `/corporate` | Corporate wellness — works like a brochure for HR (see §4) | `app/corporate/page.js` |
| `/retreat` | Retreat (coming soon) + waitlist | `app/retreat/page.js` |
| `/blog`, `/blog/[slug]` | The Sahitam Journal — self-help articles (Self-care · Recipes · Gut health), filterable by body type | `app/blog/*`, `components/blog/*`, `lib/blog.js` |
| `/dashboard` | **Internal** clinic dashboard (password-protected, not indexed): Assessments · Blog · Writing guide | `components/dashboard/*` |
| `/doctor-lookup` | Old URL — redirects to `/dashboard#assessments` | `app/doctor-lookup/page.js` |

Firestore collections: `leads` (Dosha quiz + callbacks), `contactMessages`,
`corporateEnquiries`, `retreatWaitlist`, `posts` (blog), `settings/blogStyleGuide`
(the AI writing guide). Blog cover images go to Firebase Storage under `blog/`. Client-side rules are create-only;
anything that reads data goes through the Admin SDK in `app/api/*`.

---

## 3. Clinic dashboard (`/dashboard`)

One place for doctors/staff, mobile-friendly (sidebar on desktop, bottom tabs
on phones). Tabs: **Assessments**, **Blog**, **Writing guide**.

### 3a. Patients (formerly /doctor-lookup) — also the reception desk
- **Add walk-in**: reception registers patients who come in without the online
  assessment (name required; phone, age, gender, visit type, doctor, notes
  optional). Visit type is a dropdown (New consultation · Follow-up · Therapy
  session · Swarna Bindu Prashana (children) · Enquiry) — no free-text reason
  at the desk, so patients aren't asked to say personal health details aloud.
  "Visit is for a child" adds the parent/guardian name; the phone is theirs.
- **Regular patients / Upcoming**: any patient can be put on a Regular plan
  (Swarna Bindu Prashana (monthly) · Monthly therapy plan · Regular follow-up)
  with a Next visit date. The "Upcoming" tab lists them by date with
  Overdue / Today / In N days badges and **Call** / **WhatsApp** buttons
  (wa.me link with a ready reminder) so doctors book personally. No automatic
  messages are sent. Fields `plan`, `nextVisit` (YYYY-MM-DD); query uses
  `where("plan", ">", "")`. Later option: WhatsApp Business API for automatic
  reminders (paid, needs patient opt-in and Meta-approved templates). Saved to `leads` with `source: "walk_in"` and a reference
  like `SH-2026-11-03-W01` (W-number per day) — `POST /api/walk-in`.
- Walk-ins and online assessments share one list, search, share/print and
  edit flow (record shape + editable fields: `lib/patientRecords.js`).
- Local demo: with no Firebase keys and not a production build, one sample
  patient (search "31") is served from `lib/demoAssessments.js`; walk-ins
  added locally are kept in memory only. Never used on the live site.
- Shared password (`DOCTOR_LOOKUP_PASSWORD`) → 8-hour httpOnly session cookie (`lib/doctorLookupAuth.js`).
- Opens on the **most recent assessments**. Search by the **last 2–4 digits of
  the reference ID** (e.g. `31` → `SH-2026-10-26-0031`), the end of a phone
  number, or part of a name → pick from the list.
- Doctors can **add/correct patient details** (name, phone, assigned doctor,
  notes) — many patients tap "Consult a Vaidya" without entering a name.
  Saved via `POST /api/update-assessment`; quiz answers are never editable.
- **Share report**: Share (phone share sheet) · Copy text · Print/PDF · Download JSON.

**Why it's built this way:** patient footfall is low, so search scans the latest
500 leads in memory (`app/api/lookup-assessment/route.js`) — no Firestore
composite indexes needed. *If volume grows:* store a `refSuffix` field on write
in `app/api/submit-dosha-result/route.js` and query it with an index.

**Known gaps / next steps**
- Single shared password → move to per-doctor logins (Firebase Auth) before
  adding more sensitive features.
- Quiz result screen has two separate actions ("Save your assessment" and
  "Consult a Vaidya") which can create two unlinked records. Planned: one
  "Your details" step (name required, phone optional) before Consult, and put
  the patient's name in the WhatsApp message.
- Lookup requires the Firebase Admin env vars locally; without them it shows
  "Lookup is not configured".

### 3b. Blog (Sahitam Journal)
- List with Drafts / Scheduled / Live. Editor has **Write with ChatGPT**:
  doctor types an idea → **Copy prompt** (writing guide + idea) → paste into
  free ChatGPT/Gemini → paste the reply back → **Fill the article** parses it
  (`parsePastedPost()` in `lib/blogFormat.js`) → Preview (identical to the
  public page) → **Publish now** or **Schedule**.
- Publishing requires ticking "A doctor has reviewed this article".
- Scheduled = `status: "published"` with a future `publishAt`; the public blog
  renders per request, so it appears automatically at that time.
- Cover photo: upload (Firebase Storage, `FIREBASE_ADMIN_STORAGE_BUCKET` or
  `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`) or pick an existing site photo.
- Each post has **body-type tags** (Vata/Pitta/Kapha). `/blog?dosha=vata`
  already filters by them — this is the hook for "after the quiz, suggest
  posts for your body type" (roadmap).
- Post format = small safe Markdown subset (`##`, lists, `**bold**`, links);
  a "## Try this at home" section renders as a highlighted box. No raw HTML.
- Storage logic: `lib/postsStore.js`. Without Firebase Admin keys (local dev)
  it runs in **preview mode** with sample posts from `lib/blogSeed.js`;
  nothing is saved permanently and the dashboard shows a banner.

### 3c. Writing guide
- The AI instructions (`lib/blogStyleGuide.js` = default) are editable in the
  dashboard and stored in Firestore `settings/blogStyleGuide`. Keep the
  SAFETY RULES and OUTPUT FORMAT blocks — the editor parses that format.

---

## 4. Integrations (hooks already in place)

### 4a. Clinic's patient-management tool
The clinic already uses a separate patient-management tool (paid per patient).
This site does **not** replace it. Integration contract:

- **`lib/assessmentReport.js`** is the single integration point.
  - `buildReportText()` → plain text for pasting into that tool's notes.
  - `buildReportJson()` → structured export, schema `sahitam.dosha-assessment`
    v`1.0` (patient, results, clinic notes, full Q&A). Bump
    `REPORT_SCHEMA_VERSION` if the shape changes.
- **Now:** doctor exports manually from `/doctor-lookup` and attaches it.
- **Later (option A):** if the tool has an API/webhook, add a server route that
  POSTs `buildReportJson()` there when a doctor clicks "Send to patient record".
- **Later (option B):** if the client builds its own dashboard, import the JSON
  exports / read `leads` directly; the lookup page is designed to grow into that
  dashboard (same auth, same APIs).

### 4b. WhatsApp
`lib/contact.js` → `whatsappHref(message)` is the only place that builds wa.me
links (number from `NEXT_PUBLIC_WHATSAPP_NUMBER`). Used by the quiz, contact
section and the floating button.

### 4c. Email
`app/api/send-notification` + `lib/emailTemplates.js` (Resend). Failures are
logged and never block a form submission.

---

## 5. Corporate page (`/corporate`) — client requirements

- Works **like a brochure for HR teams**.
- **Focus areas** (`components/CorporateFocusAreas.js`): Sleep & Mental
  Wellbeing · Spine, Joint & Muscle Care · Yoga, Diet & Lifestyle. Each card has
  **"See more"** that expands what we address, how we help, and services.
  Content lives in the `areas` array at the top of the file.
- **Floating WhatsApp button** (`components/FloatingWhatsApp.js`), bottom-right,
  appears only after the hero is scrolled past, hides near the enquiry form.
  Mobile is the priority.
- **Brochure**: "View Brochure" opens the PDF in a new tab (people read before
  saving); a small "or download PDF" link saves it. Component:
  `components/BrochureDownload.js`.

## 6. Brochures (PDFs)

Files in `public/files/`:
- `sahitam-corporate-wellness-brochure.pdf` — **no prices** (client decision:
  the web version must be common for every company; pricing is discussed on
  contact). Page 7 still has a "25% off room tariffs" resort voucher badge —
  confirm with client before keeping long-term.
- `sahitam-ayurveda-retreat-brochure.pdf` — retreat packages at Banana County Resort.

To update a brochure: replace the file **with the same file name** — no code
change needed. Keep them under ~10 MB (mobile data).

---

## 7. Roadmap (agreed ideas, not built yet)

1. **Personalised reading after the quiz** (client approved): on the Dosha
   result screen, show 3 posts tagged with the patient's dominant dosha
   (`getPublishedPosts({ dosha })` in `lib/blog.js`) and a link to
   `/blog?dosha=<dosha>`. Doctors can also share posts with patients on WhatsApp.
2. **Blog content**: problem-first self-help posts people actually search for
   (sleep, acidity, back pain from sitting, stress, sugar, BP, hair fall), plus
   recipes and gut-health explainers. Built — needs real articles.
   Optional later: a "Generate draft" button calling an AI API with a key
   **created on the client's own account** (same writing guide).
3. **Per-doctor logins** for the dashboard (Firebase Auth).
4. **Quiz "Your details" step** (see §3).
5. **Retreat hero**: currently using the cottage photo
   (`public/images/retreat-hero-room.jpg`) "for now" — replace with a proper
   wide shot when available.

---

## 8. Decision log

| Date | Decision |
|---|---|
| Oct 2026 | Doctor qualifications shown on site; KAUPB registration numbers removed from the website. |
| Oct 2026 | Homepage hero slideshow removed (broke layout); static hero kept. |
| Oct 2026 | Corporate brochure on the website has no prices. |
| Oct 2026 | Brochures open in browser first; download is secondary. |
| Oct 2026 | Doctor lookup: search by last digits + list; doctors can add patient details; reports exportable for the external patient tool. |
| Nov 2026 | Regular patients: plan + next-visit date, Upcoming list with Call/WhatsApp (manual booking, no auto-messaging for now). |
| Nov 2026 | Dashboard doubles as reception tool: "Add walk-in" patients alongside online assessments (Patients tab). |
| Oct 2026 | Blog launched at /blog (Self-care · Recipes · Gut health, body-type tags). Doctor lookup merged into /dashboard with Blog + Writing guide; ChatGPT copy-prompt flow (no paid API). |
| Oct 2026 | Brand written as "SaHitam" on printed materials (doctor badges); site still uses "Sa-Hitam" in places — confirm with client before changing site-wide. |

---

## 9. Working on this repo

- `npm install` → copy `.env.local.example` to `.env.local` → `npm run dev`.
- Branch for every change; never push straight to `main` (it auto-deploys).
- Before merging: `npm run build` passes, check on a 390px-wide screen, no console errors.
- Clinic contact: +91 72592 64719 · enquiry@sahitamayurveda.com
