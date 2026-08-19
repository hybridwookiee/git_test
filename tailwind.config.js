/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1020",
        navy: "#12182B",
        panel: "#1A2238",
        line: "#2A3554",
        amber: "#F0B429",
        live: "#FF3B30",
        mist: "#C9D2E3",
        paper: "#F4EDE0",
        sage: "#7DCEA0",
      },
      fontFamily: {
        display: ["Teko", "Impact", "sans-serif"],
        sans: ["Outfit", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(240, 180, 41, 0.25)",
        live: "0 0 28px rgba(255, 59, 48, 0.45)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(ellipse at top, rgba(240,180,41,0.08), transparent 55%), radial-gradient(ellipse at bottom, rgba(255,59,48,0.06), transparent 50%)",
      },
    },
  },
  plugins: [],
};
