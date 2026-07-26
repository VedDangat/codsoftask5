/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#111111',
          50: '#F8F9FA',
        },
        lavender: {
          light: '#E9D8FD',
          DEFAULT: '#D8B4FE',
          dark: '#9333EA',
        },
        peach: {
          light: '#FFD6A5',
          DEFAULT: '#FB923C',
        },
        brand: {
          purple: '#7C3AED',
          'purple-light': '#A78BFA',
          orange: '#FB923C',
          'orange-light': '#FED7AA',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float 3s ease-in-out 1.5s infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'spin-slow': 'spin 8s linear infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #E9D8FD 0%, #FFD6A5 50%, #D8B4FE 100%)',
        'gradient-purple': 'linear-gradient(135deg, #7C3AED 0%, #D8B4FE 100%)',
        'gradient-dark': 'linear-gradient(135deg, #111111 0%, #374151 100%)',
        'gradient-card': 'linear-gradient(135deg, #F8F9FA 0%, #E9D8FD 100%)',
      },
      boxShadow: {
        'card': '0 4px 24px -1px rgba(0,0,0,0.08)',
        'card-hover': '0 20px 60px -10px rgba(0,0,0,0.15)',
        'button': '0 4px 15px rgba(124, 58, 237, 0.3)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.15)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
