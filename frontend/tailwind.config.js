/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'royal-blue': '#0C2C85',
        'golden-yellow': '#F4C542',
        'dark-navy': '#051B4A',
        'light-gold': '#F9E19A',
        'soft-beige': '#FFEEBA',
        'white': '#FFFFFF'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'annie': ['"Annie Use Your Telescope"', 'cursive'],
        'inria': ['"Inria Sans"', 'sans-serif'],
        'indie': ['"Indie Flower"', 'cursive'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}