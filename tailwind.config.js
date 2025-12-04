/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Mapping the requested specific colors to semantic names if we want, 
        // but they are standard Tailwind colors.
        // We can define a "brand" or "accent" color.
        industrial: {
          bg: '#f8fafc', // slate-50
          border: '#e2e8f0', // slate-200
          accent: '#0ea5e9', // sky-500
          primary: '#2563eb', // blue-600
        }
      }
    },
  },
  plugins: [],
}
