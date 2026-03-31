import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#0f0705',
          50: '#1a0f0a',
          100: '#140b07',
          900: '#0f0705',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light: '#e4c86e',
          dark: '#9d7c2c',
          muted: '#a88d42',
        },
        cream: {
          DEFAULT: '#f8f3ec',
          dark: '#ede5d8',
          darker: '#e0d5c5',
        },
        burgundy: {
          DEFAULT: '#6b1f2a',
          light: '#8b2f3d',
          dark: '#4a1520',
        },
        charcoal: {
          DEFAULT: '#2a2520',
          light: '#3d3830',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.25em',
        wide: '0.15em',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'line-expand': 'lineExpand 0.8s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        lineExpand: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
} satisfies Config
