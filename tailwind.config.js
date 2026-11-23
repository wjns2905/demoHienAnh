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
          deep: '#14090F',      // Deepest Midnight Velvet Plum
          dark: '#240E1B',      // Deep Berry Navy
          plum: '#4A1535',      // Elegant Plum
          berry: '#9F1239',     // Rich Berry Crimson
          rose: '#E11D48',      // Vibrant Primary Rose
          pink: '#F43F5E',      // Modern Coral Pink
          blush: '#FB7185',     // Soft Accent Pink
          pastel: '#FCE7F3',    // Light Pink Tint
          soft: '#FFF0F5',      // Airy Blush Tint
          light: '#FFF5F8',     // Creamy Soft Tint
          card: '#FFFFFF',      // Pure Clean White Card
          surface: '#FFFBFD',   // Base Minimalist Surface
        }
      },
      fontFamily: {
        agbalumo: ['Agbalumo', 'cursive'],
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'aurora-mesh': 'linear-gradient(135deg, #160812 0%, #290E20 40%, #4D1236 75%, #8B1E4F 100%)',
        'subtle-mesh': 'radial-gradient(circle at 100% 0%, rgba(244, 63, 94, 0.08) 0%, rgba(255, 255, 255, 0) 50%), radial-gradient(circle at 0% 100%, rgba(225, 29, 72, 0.04) 0%, rgba(255, 255, 255, 0) 50%)',
        'hero-gradient': 'linear-gradient(180deg, #FFF0F5 0%, #FFFFFF 55%, #FFF8FA 100%)',
        'glow-rose': 'linear-gradient(90deg, #E11D48 0%, #F43F5E 50%, #FB7185 100%)',
        'pink-accent': 'linear-gradient(135deg, #FF6584 0%, #F43F5E 50%, #E11D48 100%)',
      },
      boxShadow: {
        'minimal': '0 1px 3px rgba(180, 20, 60, 0.04), 0 1px 2px rgba(180, 20, 60, 0.02)',
        'clean': '0 4px 20px -2px rgba(180, 30, 80, 0.06)',
        'elevated': '0 12px 36px -4px rgba(180, 30, 80, 0.10)',
        'neon-rose': '0 0 25px rgba(244, 63, 94, 0.35)',
        'neon-red': '0 0 20px rgba(239, 68, 68, 0.45)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave-bar': 'waveBar 1.4s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
      keyframes: {
        waveBar: {
          '0%, 100%': { transform: 'scaleY(0.2)' },
          '50%': { transform: 'scaleY(1.0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
