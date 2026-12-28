/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cobalt: "#2338E0",
        floor: "#1A2AB8",
        navy: "#141A66",
        ink: "#0C1040",
        coin: "#FFCE2E",
        tomato: "#FF4D3D",
        brick: "#C42A2E",
        bubble: "#FF9EC7",
        mist: "#C9D2F2",
        success: "#0B6140",
        danger: "#B3202A",
      },
      fontFamily: {
        sans: ["Figtree", "system-ui", "sans-serif"],
        display: ['"Jersey 10"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        press: "0 6px 0 #0C1040",
        cabinet: "0 10px 0 #C42A2E",
      },
      maxWidth: { page: "1440px" },
      keyframes: {
        toastIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        toastOut: {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(6px)" },
        },
        loadCell: {
          "0%, 39%": { backgroundColor: "#FFCE2E" },
          "40%, 100%": { backgroundColor: "#2338E0" },
        },
      },
      animation: {
        "toast-in": "toastIn 0.25s ease-out both",
        "toast-out": "toastOut 0.2s ease-in both",
        "load-cell": "loadCell 2.2s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
