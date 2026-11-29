import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        space: {
          950: "#04060A",
          900: "#06080F", // deep space background
          850: "#0A0E17",
          800: "#0D111A", // frosted glass card surface
          700: "#131926",
          600: "#1E2738",
        },
        cyan: {
          glow: "#22D3EE",
        },
        violet: {
          glow: "#818CF8",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-cyan-violet": "linear-gradient(135deg, #22D3EE 0%, #818CF8 100%)",
        "gradient-violet-cyan": "linear-gradient(135deg, #818CF8 0%, #22D3EE 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "glow-line": "glowLine 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glowLine: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
      },
      boxShadow: {
        "neon-cyan": "0 0 25px -5px rgba(34, 211, 238, 0.35)",
        "neon-violet": "0 0 25px -5px rgba(129, 140, 248, 0.35)",
        "glass-card": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
    },
  },
  plugins: [],
};

export default config;
