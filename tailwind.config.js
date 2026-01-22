/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'agro-green': '#2D5A27',  // Vert forêt pour l'identité du centre
        'agro-gold': '#F4B400',   // Or pour la réussite/récolte
        'agro-earth': '#5D4037',  // Brun pour le sol/hors-sol
      }
    },
  },
  plugins: [],
}