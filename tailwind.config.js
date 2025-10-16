/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-pink': '#F54784',
        'blush-peach': '#FFD6C0',
        'cream-white': '#FFF9F5',
        'warm-coral': '#FF7B6E',
        'soft-gray': '#5B5B5B',
        'rose-gold': '#C98B7B',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'soft': '24px',
      },
      boxShadow: {
        'soft-glow': '0px 8px 24px rgba(245, 71, 132, 0.08)',
      },
    },
  },
  plugins: [],
};
