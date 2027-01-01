import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F2F4F0',
        paperSoft: '#E6EBE4',
        card: '#FBFCFA',
        ink: '#15241D',
        muted: '#52625A',
        accent: '#1E5B42',
        accentSoft: '#A9CDB6',
        line: '#D2DAD1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: { soft: '0 18px 50px rgba(21, 36, 29, 0.10)' },
    },
  },
  plugins: [],
} satisfies Config;
