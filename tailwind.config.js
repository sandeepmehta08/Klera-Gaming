/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        monument: ["Monument Extended", "sans-serif"],
        digital: ["\"Share Tech Mono\"", "ui-monospace", "monospace"],
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-3px)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        toastIn: {
          "0%": { opacity: "0", transform: "translateY(10px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        toastOut: {
          "0%": { opacity: "1", transform: "translateY(0) scale(1)" },
          "100%": { opacity: "0", transform: "translateY(6px) scale(0.96)" },
        },
      },
      animation: {
        "glow-pulse": "glowPulse 2.2s ease-in-out infinite",
        float: "floatY 2.6s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.5s ease-out both",
        "toast-in": "toastIn 0.25s ease-out both",
        "toast-out": "toastOut 0.2s ease-in both",
      },
    },
  },
  plugins: [],
}
