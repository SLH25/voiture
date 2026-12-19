/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Rebuilt around the new brand anchors: navy-950 = Midnight Navy #0A1530,
        // navy-800 = Royal Blue #17377E, gold-500 = Champagne Gold #D5A83D.
        navy: {
          DEFAULT: '#17377E',
          50: '#F1F4FB',
          100: '#E1E8F7',
          200: '#C3D1EF',
          300: '#9BB0E2',
          400: '#6A87D0',
          500: '#3F5FB6',
          600: '#294A9C',
          700: '#1E3C88',
          800: '#17377E',
          900: '#10265C',
          950: '#0A1530',
        },
        gold: {
          DEFAULT: '#D5A83D',
          50: '#FBF7EC',
          100: '#F5EBCF',
          200: '#EBD5A0',
          300: '#E0BE70',
          400: '#D9B055',
          500: '#D5A83D',
          600: '#B58B2D',
          700: '#8E6B22',
          800: '#664C18',
          900: '#40300F',
        },
        // Semantic aliases for the new identity.
        midnight: '#0A1530',
        royal: '#17377E',
        champagne: '#D5A83D',
        ivory: '#F6F5F1',
        carbon: '#181818',
        charcoal: '#181818',
        // Kept as an alias so light surfaces stay coherent during migration.
        mist: '#F6F5F1',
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
        display: [
          'Manrope',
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
        card: '0 1px 2px rgba(10, 21, 48, 0.04), 0 24px 48px -32px rgba(10, 21, 48, 0.25)',
        'card-hover':
          '0 2px 4px rgba(10, 21, 48, 0.05), 0 36px 64px -32px rgba(10, 21, 48, 0.35)',
        nav: '0 10px 30px -16px rgba(10, 21, 48, 0.45)',
        gold: '0 16px 32px -16px rgba(213, 168, 61, 0.5)',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}
