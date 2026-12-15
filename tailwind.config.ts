import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // brand = navy, saffron = golden yellow (600+ are dark enough for text on white)
        brand: {
          50: "#f3f7fc",
          100: "#e3ecf7",
          200: "#c3d5ea",
          300: "#94b3d6",
          400: "#5f8abb",
          500: "#3e6b9f",
          600: "#2c5385",
          700: "#1f416f",
          800: "#123460",
          900: "#0b2a55",
          950: "#071c3b",
        },
        saffron: {
          50: "#fffaeb",
          100: "#fff1c6",
          200: "#ffe288",
          300: "#ffd257",
          400: "#fdc534",
          500: "#fbb91e",
          600: "#a66a00",
          700: "#854f07",
          800: "#6c400c",
          900: "#5a350f",
        },
        clay: {
          50: "#faf6f1",
          100: "#f1e8da",
          200: "#e2cfb4",
          300: "#cfae84",
          400: "#bd8e5c",
          500: "#ae7542",
          600: "#956038",
          700: "#784a30",
          800: "#633e2c",
          900: "#523428",
        },
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0,0,0,0.15)",
      },
    },
  },
  plugins: [],
} satisfies Config;
