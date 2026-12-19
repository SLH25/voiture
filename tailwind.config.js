/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102B78',
          50: '#EEF2FB',
          100: '#D9E2F6',
          200: '#B4C4EC',
          300: '#8AA0DD',
          400: '#5E7BCB',
          500: '#3A5AB2',
          600: '#254395',
          700: '#17337F',
          800: '#102B78',
          900: '#0B1F58',
          950: '#061438',
        },
        gold: {
          DEFAULT: '#F5B900',
          50: '#FFFBEB',
          100: '#FEF4C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#F9C724',
          500: '#F5B900',
          600: '#D19C00',
          700: '#A67B00',
          800: '#7A5A00',
          900: '#4F3A00',
        },
        charcoal: '#111827',
        mist: '#F3F5F9',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.05), 0 12px 32px -14px rgba(16, 24, 40, 0.22)',
        'card-hover':
          '0 2px 4px rgba(16, 24, 40, 0.06), 0 26px 48px -18px rgba(16, 24, 40, 0.32)',
        nav: '0 10px 30px -14px rgba(6, 20, 56, 0.28)',
        gold: '0 14px 30px -12px rgba(245, 185, 0, 0.55)',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}
