/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          deep: '#121B16',
          forest: '#18271F',
          card: '#213329',
          border: '#2E4337',
        },
        cream: {
          base: '#F4EFE6',
          light: '#FAF7F1',
          sand: '#EAE2D4',
          border: '#DCD1BE',
        },
        terracotta: {
          DEFAULT: '#C46036',
          hover: '#A84D28',
          soft: '#E58A5E',
          glow: '#D97246',
          onair: '#E14B32',
        },
        ink: {
          dark: '#1F2421',
          muted: '#5C5852',
          light: '#F4EFE6',
          lightMuted: '#C5BEAF',
        },
        note: {
          yellow: '#F3DFA8',
          pink: '#F0C7C0',
          sage: '#CBE0CD',
          cream: '#F8F3EA',
        }
      },
      fontFamily: {
        modern: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        minimal: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        // Preserved fonts for Hero section
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        heading: ['"Space Grotesk"', '"Be Vietnam Pro"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 10px 30px -6px rgba(18, 27, 22, 0.12), 0 4px 10px -2px rgba(18, 27, 22, 0.05)',
        'polaroid': '0 18px 38px -8px rgba(18, 27, 22, 0.22)',
        'note': '0 8px 20px -4px rgba(18, 27, 22, 0.12)',
        'terracotta': '0 8px 24px -4px rgba(196, 96, 54, 0.42)',
        'studio-glow': '0 16px 40px -8px rgba(0, 0, 0, 0.45)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.35s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'onair': 'onairPulse 1.8s ease-in-out infinite',
        'letterDrop': 'letterDrop 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        onairPulse: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px rgba(225, 75, 50, 0.85)' },
          '50%': { opacity: '0.55', boxShadow: '0 0 4px rgba(225, 75, 50, 0.35)' },
        },
        letterDrop: {
          '0%': { opacity: '0', transform: 'translateY(-36px) scale(0.9) rotate(-6deg)' },
          '55%': { opacity: '1', transform: 'translateY(6px) scale(1.03) rotate(2deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1) rotate(0deg)' },
        }
      }
    },
  },
  plugins: [],
};
