/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* shadcn/ui semantic tokens — driven by the CSS variables in
           globals.css, themed to the Heritage Warm palette. */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        /* Heritage Warm palette */
        bone: "#E4DBCA",           /* Primary background — Warm Bone */
        "deep-brown": "#190E09",   /* Primary dark — headings, nav, footer */
        olive: "#344B33",          /* Brand green — CTAs, active states */
        wood: "#52341D",           /* Earth brown — borders, dividers, secondary headings */
        terracotta: "#AC4F24",     /* Clay accent — small highlights only */
        taupe: "#614D3B",          /* Muted earth — secondary text, descriptions */
        gold: "#B8936B",           /* Antique gold — decorative lines, premium highlights */
        beige: "#D0BFA3",          /* Soft surface — cards, alternating sections */
        lotus: "#D59FB4",          /* Dusty pink — subtle wellness accents */
        forest: "#012A24",         /* Deep teal-green — primary buttons / hero CTAs */
        bark: "#292C18",           /* Near-black olive — Know Your Dosha feature band */

        /* Dosha Quiz palette — a deliberately distinct editorial palette used
           only by the quiz flow, separate from the Heritage Warm palette above.
           "quiz-" prefix on slate/indigo only, since those two names would
           otherwise shadow Tailwind's built-in slate and indigo shade ramps. */
        ivory: "#FFFFE3",
        charcoal: "#111111",
        "quiz-slate": "#4A4A68",
        "quiz-indigo": "#0E0E2C",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.02em",
        tracked: "0.03em",
        button: "0.04em",
      },
      borderRadius: {
        brand: "8px",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(25, 14, 9, 0.05)",
        "card-hover": "0 8px 30px -4px rgba(25, 14, 9, 0.08)",
      },
      maxWidth: {
        editorial: "1280px",   /* 12-column editorial grid max content width */
      },
      spacing: {
        /* Section spacing tokens for consistency */
        "section-x": "64px",
        "section-y": "96px",
        "section-x-mobile": "20px",
        "section-y-mobile": "64px",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.25s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
