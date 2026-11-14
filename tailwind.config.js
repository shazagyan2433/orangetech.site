/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./script.js", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#09090b",
          950: "#070709",
          900: "#09090b",
          850: "#0d111c",
          800: "#111827",
        },
        deep: "#09090b",
        neon: "#f97316",
        neonOrange: "#f97316",
        neonAmber: "#fb923c",
        neonGlow: "#ea580c",
        cyan: "#00D4FF",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Vazirmatn", "sans-serif"],
        kurdish: ["Vazirmatn", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out 3s infinite",
        "glow-line": "glowLine 3s ease-in-out infinite",
        "spotlight": "spotlight 2s ease .75s 1 forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glowLine: {
          "0%, 100%": { opacity: 0.3 },
          "50%": { opacity: 0.9 },
        },
      },
      boxShadow: {
        "neon": "0 0 25px rgba(249, 115, 22, 0.35)",
        "neon-lg": "0 0 45px rgba(249, 115, 22, 0.5)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
    },
  },
  plugins: [],
};

