/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',         // Crisp White
        surface: {
          DEFAULT: '#FFFFFF',     // Clean White Card
          subtle: '#FFF5F8',      // Soft Pink Tint
          soft: '#FFF8FA',        // Creamy Blush Tint
          elevated: '#FFFFFF',    // Raised Card
          hover: '#FFF0F5',       // Hover tint
        },
        brand: {
          pink: '#F43F5E',        // Modern Coral Pink
          rose: '#E11D48',        // Vibrant Rose
          berry: '#BE123C',       // Deep Crimson Accent
          blush: '#FB7185',       // Soft Pink
          light: '#FFF0F5',       // Airy Blush
          pale: '#FFF5F8',        // Gentle Tint
          dark: '#0F172A',        // Slate 900 for high-contrast text
          muted: '#64748B',       // Slate 500 for secondary text
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        heading: ['"Space Grotesk"', '"Be Vietnam Pro"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
        agbalumo: ['Agbalumo', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
      },
      backgroundImage: {
        'voxen-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #FFF5F8 50%, #FFFFFF 100%)',
        'pink-white-glow': 'radial-gradient(circle at 50% 0%, rgba(244, 63, 94, 0.08) 0%, rgba(255, 255, 255, 0) 70%)',
        'pink-gradient': 'linear-gradient(135deg, #E11D48 0%, #F43F5E 50%, #FB7185 100%)',
        'pink-pill': 'linear-gradient(135deg, #FF6584 0%, #F43F5E 50%, #E11D48 100%)',
      },
      boxShadow: {
        'clean': '0 4px 20px -2px rgba(225, 29, 72, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'elevated': '0 12px 32px -4px rgba(225, 29, 72, 0.08), 0 4px 10px -2px rgba(0, 0, 0, 0.02)',
        'pink-glow': '0 4px 24px rgba(244, 63, 94, 0.25)',
        'minimal': '0 1px 3px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave-bar': 'waveBar 1.2s ease-in-out infinite',
      },
      keyframes: {
        waveBar: {
          '0%, 100%': { transform: 'scaleY(0.2)' },
          '50%': { transform: 'scaleY(1.0)' },
        }
      }
    },
  },
  plugins: [],
}
