import type { Config } from "tailwindcss";

// Every colour traces to BRAND.md, sampled from real Riad Jennat El Mossafir
// photography: the riad's own painted peacock-teal wall logo and tadelakt,
// whitewashed plaster patios, green fretwork screens, thuya wood and golden
// door frames, saffron rooftop cushions. Calm, sunlit, light-mode-only
// hospitality brand. ONE interactive accent = teal (CTA/links); saffron is a
// tiny warm highlight in imagery-adjacent details, never a second CTA colour.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "rgb(var(--cream) / <alpha-value>)",
        oat: "rgb(var(--oat) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
        teal: "rgb(var(--teal) / <alpha-value>)",
        "teal-deep": "rgb(var(--teal-deep) / <alpha-value>)",
        pine: "rgb(var(--pine) / <alpha-value>)",
        "pine-deep": "rgb(var(--pine-deep) / <alpha-value>)",
        azure: "rgb(var(--azure) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        saffron: "rgb(var(--saffron) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        taupe: "rgb(var(--taupe) / <alpha-value>)",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-garamond)", "Georgia", "serif"],
        sans: ["var(--font-karla)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.32em",
        wordmark: "0.28em",
      },
      maxWidth: {
        container: "1240px",
        prose: "62ch",
      },
      boxShadow: {
        lift: "0 30px 60px -34px rgba(11,53,50,0.40)",
        "lift-lg": "0 54px 110px -50px rgba(11,53,50,0.48)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
