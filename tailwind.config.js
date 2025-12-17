/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#DA291C',        // McDonald's Red
        secondary: '#FFC72C',      // McDonald's Yellow
        'background-light': '#F7F7F7',
        'background-dark': '#121212',
        'surface-light': '#FFFFFF',
        'surface-dark': '#1E1E1E',
        'text-light': '#292929',
        'text-dark': '#E0E0E0',
      },
      fontFamily: {
        display: ['Speedee', 'Roboto', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      },
      spacing: {
        // Touch-optimized minimum sizes
        'touch': '48px',
        'touch-lg': '64px',
      },
      borderRadius: {
        DEFAULT: '12px',
        'xl': '20px',
        '2xl': '32px',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'glow': '0 0 15px rgba(218, 41, 28, 0.3)',
        'glow-yellow': '0 0 15px rgba(255, 199, 44, 0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-shadow': 'pulse-shadow 2s infinite',
        'fade-in': 'fadeIn 0.3s ease-in',
        'fade-in-down': 'fadeInDown 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-subtle': 'bounceSubtle 2s infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
          '100%': { transform: 'translateY(0px) rotate(0deg)' },
        },
        'pulse-shadow': {
          '0%': { boxShadow: '0 0 0 0 rgba(218, 41, 28, 0.7)' },
          '70%': { boxShadow: '0 0 0 15px rgba(218, 41, 28, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(218, 41, 28, 0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}
