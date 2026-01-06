/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F2EEE5',
          100: '#e9e3d7',
          200: '#d6d2c3',
          300: '#c3c0af',
          400: '#aeb79a',
          500: '#99B080',
          600: '#8aa371',
          700: '#7c9463',
          800: '#6c8454',
          900: '#5c7546',
          950: '#455c36',
        },
        
        canvas: '#F2EEE5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(153, 176, 128, 0.15)',
        'glow-accent': '0 0 20px rgba(254, 190, 140, 0.2)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
};
