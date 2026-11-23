/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#114B67',
          teal: '#1497A0',
          light: '#E6F4F6',
          pale: '#F0F9FA',
          deep: '#0B2533',
          accent: '#FF7A59',
          yellow: '#F59E0B',
          softGreen: '#10B981',
        }
      },
      fontFamily: {
        agbalumo: ['Agbalumo', 'cursive'],
        sans: ['Be Vietnam Pro', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1.2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { height: '8px' },
          '50%': { height: '32px' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
