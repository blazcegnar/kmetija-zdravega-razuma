/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7F5F0",
        sage: {
          DEFAULT: "#5C6B4A",
          light: "#8B9A6B",
        },
        forest: "#3D4A32",
        earth: "#2C2A26",
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: [
          "Segoe UI",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(61, 74, 50, 0.08)",
      },
    },
  },
  plugins: [],
};
