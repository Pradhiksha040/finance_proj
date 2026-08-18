/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A2540',
          dark: '#051829',
          light: '#1e3a5f',
        },
        accent: {
          DEFAULT: '#D4AF37',
          hover: '#c09d30',
          light: '#f5e8c4',
        },
        steel: '#4A607A',
        slateBg: '#F8FAFC',
        charcoal: '#1F2937',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.02em',
      },
    },
  },
  plugins: [],
}
