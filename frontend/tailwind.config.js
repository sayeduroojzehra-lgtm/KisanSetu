/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2faf3',
          100: '#e0f4e3',
          200: '#c2e9ca',
          300: '#93d5a2',
          400: '#5cba70',
          500: '#359d4d',
          600: '#257f3c',
          700: '#1f6533',
          800: '#1c512c',
          900: '#184327',
          950: '#0a2514',
        },
        harvest: {
          50: '#fffaeb',
          100: '#fdf0c8',
          200: '#fbe08c',
          300: '#f9cb50',
          400: '#f7b624',
          500: '#f1930a',
          600: '#d46e04',
          700: '#b04d07',
          800: '#8f3c0d',
          900: '#76320e',
          950: '#451805',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 81, 44, 0.06), 0 8px 24px -12px rgba(28, 81, 44, 0.18)',
        lift: '0 2px 4px rgba(28, 81, 44, 0.08), 0 16px 40px -12px rgba(28, 81, 44, 0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
