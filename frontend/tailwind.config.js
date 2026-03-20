/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': '#FF4500', // Swiggy/Zomato inspired deep orange gradient
        'dark-bg': '#0B0B0F',
        'card-bg': '#16161D',
        'accent': '#10B981', // Success green
      }
    },
  },
  plugins: [],
}
