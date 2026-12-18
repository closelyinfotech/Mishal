/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#111111',
        'charcoal-dark': '#0A0A0A',
        'charcoal-surface': '#1B1B1B',
        butter: '#FFAD5B',
        'butter-pale': '#FFE3C7',
        cream: '#FFFFFF',
        muted: '#D4D0C8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
        editorial: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      borderRadius: {
        'card': '24px',
        'card-lg': '32px',
      },
    },
  },
  plugins: [],
}
