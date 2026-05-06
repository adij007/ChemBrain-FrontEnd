import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        background: '#0a0a0f',
        surface: '#111118',
        border: '#1e1e2e',
        primary: '#e2e8f0',
        secondary: '#64748b',
        accent: '#3b82f6',
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },
      boxShadow: {
        line: '0 1px 0 #1e1e2e',
      },
      borderColor: {
        DEFAULT: '#1e1e2e',
      },
    },
  },
  plugins: [],
} satisfies Config
