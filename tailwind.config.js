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
          subtle: '#F0F9FF',      // Soft Sky Tint (Sky 50)
          soft: '#F8FAFC',        // Slate/Sky Soft Tint
          elevated: '#FFFFFF',    // Raised Card
          hover: '#E0F2FE',       // Sky 100 Hover tint
        },
        brand: {
          sky: '#0EA5E9',         // Vibrant Pastel Sky Blue
          blue: '#0284C7',        // Ocean / Deep Sky Blue
          navy: '#0369A1',        // Navy Accent
          cyan: '#38BDF8',        // Soft Baby Blue
          light: '#F0F9FF',       // Airy Pastel Blue
          pale: '#E0F2FE',        // Gentle Pastel Sky
          dark: '#0F172A',        // Slate 900 for high-contrast text
          muted: '#64748B',       // Slate 500 for secondary text
          // Compatibility aliases pointing to blue pastel palette
          pink: '#0EA5E9',
          rose: '#0284C7',
          berry: '#0369A1',
          blush: '#38BDF8',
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
        'voxen-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F0F9FF 50%, #FFFFFF 100%)',
        'sky-white-glow': 'radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
        'pink-white-glow': 'radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
        'sky-gradient': 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 50%, #38BDF8 100%)',
        'pink-gradient': 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 50%, #38BDF8 100%)',
        'sky-pill': 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 50%, #0284C7 100%)',
        'pink-pill': 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 50%, #0284C7 100%)',
      },
      boxShadow: {
        'clean': '0 4px 20px -2px rgba(2, 132, 199, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'elevated': '0 12px 32px -4px rgba(2, 132, 199, 0.10), 0 4px 10px -2px rgba(0, 0, 0, 0.02)',
        'sky-glow': '0 4px 24px rgba(14, 165, 233, 0.28)',
        'pink-glow': '0 4px 24px rgba(14, 165, 233, 0.28)',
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
