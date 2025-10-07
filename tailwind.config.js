/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    // Keep existing paths for backward compatibility
    "./src/**/*.{html,js}",
    "./dist/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        'gerdin-green': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#c5ffbc',
          300: '#a3f59b',
          400: '#7dd674',
          500: '#5cb85c',
          600: '#4ade80',
          700: '#16a34a',
          800: '#15803d',
          900: '#166534',
          950: '#14532d'
        },
        'gerdin-dark-green': {
          DEFAULT: 'rgb(10, 124, 11)',
          50: '#f0f9f0',
          100: '#dcf2dc',
          200: '#bae6bc',
          300: '#8fd292',
          400: '#5eb762',
          500: '#3a9a3c',
          600: '#2b7c2d',
          700: '#0a7c0b',
          800: '#085e09',
          900: '#074e08'
        },
        'gerdin-yellow': {
          DEFAULT: 'rgb(216, 194, 13)',
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#d8c20d',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12'
        },
        'gerdin-gray': {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712'
        },
        'gerdin-blue': {
          100: '#dbeafe',
          600: '#2563eb',
        }
      },
      fontFamily: {
        'sans': ['Roboto', 'system-ui', 'sans-serif'],
        'heading': ['Roboto', 'system-ui', 'sans-serif']
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem'
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0, 0, 0.2, 1)',
        'fade-in-up': 'fadeInUp 0.7s cubic-bezier(0, 0, 0.2, 1)',
        'fade-in-left': 'fadeInLeft 0.7s cubic-bezier(0, 0, 0.2, 1)',
        'fade-in-right': 'fadeInRight 0.7s cubic-bezier(0, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(2rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(3rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-2rem)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(2rem)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}