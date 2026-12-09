/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#140A06',
        'orange-primary': '#F2480F',
        'orange-light': '#FF7A1A',
        cream: '#FFF8EA',
        muted: '#C9B8AD',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tight: ['Inter Tight', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        'card': '24px',
        'card-lg': '32px',
      },
    },
  },
  plugins: [],
}
