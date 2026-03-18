/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f8f7',
          100: '#dcece8',
          500: '#2f7a68',
          600: '#256454',
          700: '#1f5244',
        },
      },
      boxShadow: {
        card: '0 6px 18px rgba(17, 24, 39, 0.08)',
      },
    },
  },
  plugins: [],
}
