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
          DEFAULT: '#0f172a', // dark navy
          dark: '#020617',
          light: '#1e293b',
        },
        accent: {
          DEFAULT: '#d4a373', // gold
          dark: '#b8865a',
          light: '#e5c4a1',
        },
        light: {
          DEFAULT: '#f1f5f9',
          dark: '#e2e8f0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
