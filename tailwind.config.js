/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Les couleurs exactes de ton image
        'agro-green': '#0e8345',
        'agro-green-light': '#ecf7f0',
        'agro-navy': '#0f172a', // Slate 900
        'agro-gray': '#64748b', // Slate 500
        'agro-gold': '#d4af37',
      },
      fontFamily: {
        // 'Inter' est la police standard de dashboard la plus proche de ton image
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
      },
      fontWeight: {
        black: '900',
        extraBold: '800',
      }
    },
  },
  plugins: [],
}