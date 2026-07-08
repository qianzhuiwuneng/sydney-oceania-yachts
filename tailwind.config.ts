import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FDFCFA',
          100: '#FAF8F4',
          200: '#F3EFE8',
        },
        navy: {
          700: '#1E3A5F',
          800: '#152D4A',
          900: '#0F2744',
          950: '#0A1C30',
        },
        gold: {
          400: '#D4B978',
          500: '#C9A962',
          600: '#B8924A',
        },
        mist: {
          100: '#EEF3F8',
          200: '#E2EBF3',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          light: '#4A5568',
          muted: '#718096',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
