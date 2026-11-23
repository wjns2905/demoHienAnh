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
          deep: '#06131C',      // Deepest Obsidian Blue
          dark: '#0B2332',      // Elegant Dark Navy Teal
          navy: '#114B67',      // Primary Brand Teal (from PPTX)
          teal: '#1497A0',      // Vibrant Brand Teal (from PPTX)
          cyan: '#06B6D4',      // Accent Electric Cyan
          light: '#E6F4F6',     // Soft Tint
          pale: '#F4FAFB',      // Neutral Surface
          card: '#FFFFFF',      // Pure Clean Card
          surface: '#F8FAFC',   // Base Background
        }
      },
      fontFamily: {
        agbalumo: ['Agbalumo', 'cursive'],
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'aurora-mesh': 'linear-gradient(135deg, #071722 0%, #0B2332 40%, #114B67 75%, #1497A0 100%)',
        'subtle-mesh': 'radial-gradient(circle at 100% 0%, rgba(20, 151, 160, 0.08) 0%, rgba(255, 255, 255, 0) 50%), radial-gradient(circle at 0% 100%, rgba(17, 75, 103, 0.05) 0%, rgba(255, 255, 255, 0) 50%)',
        'hero-gradient': 'linear-gradient(180deg, #F0F9FA 0%, #FFFFFF 60%, #F8FBFC 100%)',
        'glow-teal': 'linear-gradient(90deg, #114B67 0%, #1497A0 50%, #06B6D4 100%)',
      },
      boxShadow: {
        'minimal': '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)',
        'clean': '0 4px 20px -2px rgba(11, 35, 50, 0.06)',
        'elevated': '0 12px 36px -4px rgba(11, 35, 50, 0.09)',
        'neon-teal': '0 0 25px rgba(20, 151, 160, 0.35)',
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
