import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#174479',
        navyDark: '#0C2A50',
        ink: '#22262B',
        muted: '#59616B',
        line: '#D9DEE4',
        pale: '#F1F4F7',
        amber: '#E2A52B',
      },
      fontFamily: { sans: ['"Libre Franklin"', 'Arial', 'sans-serif'] },
    },
  },
  plugins: [],
} satisfies Config;
