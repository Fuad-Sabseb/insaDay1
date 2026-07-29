/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#060910",
        elevated: "#0c1220",
        surface: "#10182b",
        surface2: "#141d33",
        primary: "#22d3ee",
        secondary: "#3b82f6",
        accent: "#a78bfa",
        ink: "#eef2f7",
        muted: "#8b98ad",
        edge: "rgba(148,197,253,0.14)",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 25px rgba(34,211,238,0.35)",
        "glow-soft": "0 0 45px rgba(34,211,238,0.15)",
        "glow-violet": "0 0 30px rgba(167,139,250,0.3)",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(60% 50% at 15% 10%, rgba(34,211,238,0.14), transparent 60%), radial-gradient(50% 45% at 90% 15%, rgba(167,139,250,0.14), transparent 60%), radial-gradient(60% 60% at 50% 100%, rgba(59,130,246,0.12), transparent 60%)",
        grid:
          "linear-gradient(rgba(148,197,253,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,197,253,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
