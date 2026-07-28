import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#08040f",
        midnight: "#150a28",
        plum: "#2a0f4a",
        orchid: "#a855f7",
        rose: "#ff4d94",
        blush: "#ffb8d9",
        champagne: "#f6e7d8",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        script: ["var(--font-script)"],
      },
      backgroundImage: {
        "aurora-gradient":
          "radial-gradient(circle at 20% 20%, rgba(168,85,247,0.35), transparent 45%), radial-gradient(circle at 80% 30%, rgba(255,77,148,0.28), transparent 50%), radial-gradient(circle at 50% 90%, rgba(42,15,74,0.6), transparent 60%), #08040f",
      },
      boxShadow: {
        glow: "0 0 40px rgba(255,77,148,0.35)",
        "glow-lg": "0 0 80px rgba(168,85,247,0.4)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-24px) translateX(8px)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,77,148,0.3)" },
          "50%": { boxShadow: "0 0 50px rgba(255,77,148,0.6)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        sparkle: "sparkle 2.4s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
