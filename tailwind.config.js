/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        surface: {
          1: 'var(--surface-1)',
          2: 'var(--surface-2)',
          3: 'var(--surface-3)',
        },
        card: {
          DEFAULT: 'var(--surface-1)',
          foreground: 'var(--foreground)',
        },
        popover: {
          DEFAULT: 'var(--surface-1)',
          foreground: 'var(--foreground)',
        },
        border: 'var(--border)',
        input: 'var(--border)',
        ring: 'var(--ring)',
        'muted-foreground': 'var(--muted-foreground)',
        'prose-foreground': 'var(--prose-foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--surface-2)',
          foreground: 'var(--foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#ffffff',
        },
        lime: {
          DEFAULT: '#A7F432',
          400: '#A7F432',
          500: '#8bd917',
          600: '#6bae0e',
        },
        brand: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
          50: '#181C20',
          100: '#20252B',
          400: '#A7F432',
          500: '#A7F432',
          600: '#A7F432',
          700: '#8bd917',
          900: '#0F1F16',
          950: '#0B0D0E',
        },
        dark: {
          bg: '#0B0D0E',
          surface: '#181C20',
          card: '#121518',
          border: '#262B32',
          muted: '#9BA3AE',
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Fira Code', 'Consolas', 'Courier New', 'monospace'],
      },
      borderRadius: {
        lg: '0.625rem',
        md: '0.5rem',
        sm: '0.375rem',
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        elevated: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
      },
      transitionTimingFunction: {
        'enter': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'exit': 'cubic-bezier(0.4, 0, 1, 1)',
        'move': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'snappy': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
      transitionDuration: {
        'press': '80ms',
        'dropdown': '200ms',
        'popover': '220ms',
      },
      keyframes: {
        'popover-in': {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(-4px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'popover-out': {
          '0%': { opacity: '1', transform: 'scale(1) translateY(0)' },
          '100%': { opacity: '0', transform: 'scale(0.96) translateY(-4px)' },
        },
        'pulse-success': {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(167, 244, 50, 0)' },
          '50%': { transform: 'scale(1.04)', boxShadow: '0 0 16px 2px rgba(167, 244, 50, 0.35)' },
        },
      },
      animation: {
        'popover-in': 'popover-in 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'popover-out': 'popover-out 180ms cubic-bezier(0.4, 0, 1, 1) forwards',
        'pulse-success': 'pulse-success 300ms cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
