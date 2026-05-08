/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          900: '#0b0f19',
          800: '#111827',
          700: '#1f2937',
        },
        accent: {
          blue: '#3b82f6',
          purple: '#8b5cf6',
          neon: '#0ea5e9'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
