/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0B0C0E',         // VOXEN deep matte black
        surface: {
          DEFAULT: '#131417',     // VOXEN primary card surface
          elevated: '#1A1B20',    // Raised card surface
          subtle: '#101114',      // Deep card indent
          hover: '#22232A',       // Hover surface
        },
        brand: {
          pink: '#F43F5E',        // Vibrant Coral Pink
          rose: '#E11D48',        // Rich Rose Accent
          blush: '#FB7185',       // Soft Glow Pink
          light: '#FFE4E6',       // Pure Pale Pink Tint
          white: '#FFFFFF',       // Crisp White
          muted: '#94A3B8',       // Muted typography
          dark: '#0B0C0E',        // Dark canvas
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', '"Be Vietnam Pro"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
        agbalumo: ['Agbalumo', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
      },
      backgroundImage: {
        'voxen-gradient': 'linear-gradient(180deg, #0B0C0E 0%, #101114 50%, #0B0C0E 100%)',
        'pink-white-glow': 'linear-gradient(135deg, #FFFFFF 0%, #FECDD3 50%, #F43F5E 100%)',
        'pink-white-text': 'linear-gradient(180deg, #FFFFFF 20%, #FDA4AF 100%)',
        'pink-accent': 'linear-gradient(135deg, #FF6584 0%, #F43F5E 50%, #BE123C 100%)',
        'card-glow': 'radial-gradient(circle at 50% 0%, rgba(244, 63, 94, 0.12) 0%, rgba(255, 255, 255, 0.02) 60%, transparent 100%)',
      },
      boxShadow: {
        'voxen': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'voxen-hover': '0 25px 50px -12px rgba(244, 63, 94, 0.25)',
        'pink-glow': '0 0 30px rgba(244, 63, 94, 0.35)',
        'subtle-glow': '0 0 20px rgba(255, 255, 255, 0.10)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave-bar': 'waveBar 1.2s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        waveBar: {
          '0%, 100%': { transform: 'scaleY(0.2)' },
          '50%': { transform: 'scaleY(1.0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
