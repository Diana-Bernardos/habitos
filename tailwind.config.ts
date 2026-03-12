import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        lavender: "#D6D7F1",
        navy: "#03192F",
        pinkAccent: "#C90F5D"
      },
      backgroundImage: {
        "habit-gradient":
          "radial-gradient(circle at top left, #D6D7F1 0, #ffffff 35%, #f5f5f9 70%, #03192F 100%)",
        "habit-gradient-dark":
          "radial-gradient(circle at top left, #03192F 0, #020617 40%, #020617 100%)"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(3, 25, 47, 0.18)",
        "soft-inner": "inset 0 0 0 1px rgba(255,255,255,0.08)"
      },
      borderRadius: {
        card: "24px"
      }
    }
  },
  plugins: []
};

export default config;

