import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0908",
          900: "#141210",
          850: "#1a1611",
          800: "#211a10",
          700: "#2b251c",
          600: "#3a2f1e",
        },
        electric: {
          50: "#fbf6ea",
          100: "#f3e7cf",
          200: "#e8d9b8",
          300: "#dcbc7d",
          400: "#c9a45c",
          500: "#c9a45c",
          600: "#b08d45",
          700: "#96762f",
          800: "#7a5f24",
          900: "#5f4a1c",
        },
        ember: {
          300: "#ff8b97",
          400: "#ff6675",
          500: "#ff4458",
          600: "#e92f45",
          700: "#c42236",
        },
        mist: {
          100: "#f5efe4",
          200: "#e8dcc4",
          300: "#c9b896",
          400: "#a08b74",
          500: "#8a7d68",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glass: "0 24px 80px -32px rgba(0, 0, 0, 0.55)",
        "blue-glow": "0 0 40px -8px rgba(201, 164, 92, 0.45)",
        "red-glow": "0 0 40px -12px rgba(201, 164, 92, 0.35)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(201, 164, 92, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(201, 164, 92, 0.05) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.4s ease-out both",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
