/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'enva-bg': '#F9F6F0', // Warm golden off-white / champagne cream
        'enva-card': '#EFE8DC', // Subtle gold-tinted card background
        'enva-gold': '#C5A880', // Elegant accent gold
        'enva-text': '#1A1A1A', // Rich dark text
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
