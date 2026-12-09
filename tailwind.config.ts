import type { Config } from "tailwindcss";

// Brand tokens are declared as CSS variables in src/app/globals.css and surfaced
// to Tailwind here, so the palette matches the client portal
// (symbolicvisuals-projects) token-for-token. If the two apps ever merge, this
// config and that one are interchangeable.
//
// Each colour goes through color-mix so opacity modifiers work on the CSS
// variables (bg-espresso/40, text-background/80, from-espresso/70 ...).
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "color-mix(in srgb, var(--background) calc(<alpha-value> * 100%), transparent)",
        foreground: "color-mix(in srgb, var(--foreground) calc(<alpha-value> * 100%), transparent)",
        surface: "color-mix(in srgb, var(--surface) calc(<alpha-value> * 100%), transparent)",
        muted: "color-mix(in srgb, var(--muted) calc(<alpha-value> * 100%), transparent)",
        border: "color-mix(in srgb, var(--border) calc(<alpha-value> * 100%), transparent)",
        accent: "color-mix(in srgb, var(--accent) calc(<alpha-value> * 100%), transparent)",
        "accent-soft": "color-mix(in srgb, var(--accent-soft) calc(<alpha-value> * 100%), transparent)",
        ink: "color-mix(in srgb, var(--ink) calc(<alpha-value> * 100%), transparent)",
        sienna: "color-mix(in srgb, var(--sienna) calc(<alpha-value> * 100%), transparent)",
        moss: "color-mix(in srgb, var(--moss) calc(<alpha-value> * 100%), transparent)",
        sage: "color-mix(in srgb, var(--sage) calc(<alpha-value> * 100%), transparent)",
        sand: "color-mix(in srgb, var(--sand) calc(<alpha-value> * 100%), transparent)",
        espresso: "color-mix(in srgb, var(--espresso) calc(<alpha-value> * 100%), transparent)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
