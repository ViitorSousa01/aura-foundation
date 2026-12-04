/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./scripts/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0f172a",
          dark: "#070b14",
        },
        secondary: {
          DEFAULT: "#0891b2",
          dark: "#164e63",
        },
        accent: {
          DEFAULT: "#a5f3fc",
          violet: "#c4b5fd",
        },
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 48px rgba(34, 211, 238, 0.16)",
      },
    },
  },
  plugins: [],
};
