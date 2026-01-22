/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Professional Agricultural Green Palette
        agro: {
          DEFAULT: '#16A34A', // vibrant green
          50: '#ECFDF5',      // very light mint
          100: '#D1FAE5',     // light mint
          200: '#A7F3D0',     // pale green
          300: '#6EE7B7',     // soft green
          400: '#34D399',     // medium green
          500: '#16A34A',     // primary green
          600: '#059669',     // deep green
          700: '#047857',     // forest green
          800: '#065F46',     // dark forest
          900: '#064E3B',     // deepest green
          lime: '#A3E635',    // accent lime
        },
        primary: {
          DEFAULT: '#16A34A',
          50: '#F1F8E9',
          100: '#A5D6A7',
          200: '#81C784',
          300: '#66BB6A',
          400: '#388E3C',
          500: '#16A34A',
          600: '#059669',
          700: '#065F46',
        },
        secondary: {
          DEFAULT: '#A3E635',
          50: '#F1F8E9',
          100: '#FFB74D',
          200: '#FFD54F',
          300: '#FFECB3',
          400: '#FFF8E1',
        },
        accent: {
          DEFAULT: '#A3E635',
          gold: '#FFB74D',
        },
        background: {
          DEFAULT: '#ECFDF5',
        },
        severity: {
          healthy: '#16A34A',
          moderate: '#FFB74D',
          severe: '#E53935',
          critical: '#C41E3A',
        },
        gradientStart: '#16A34A',
        gradientMid: '#A3E635',
        gradientEnd: '#ECFDF5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'pulse-glow': 'pulseGlow 1.2s infinite',
        'bounce-slow': 'bounce 1.5s infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 3s linear infinite',
        'leaf-float': 'leafFloat 3s ease-in-out infinite',
        'leaf-grow': 'leafGrow 1.5s ease-in-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'tilt': 'tilt 10s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(22, 163, 74, 0.4)' },
          '50%': { boxShadow: '0 0 20px 8px rgba(22, 163, 74, 0.4)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        leafFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        leafGrow: {
          '0%': { transform: 'scale(0) rotate(-180deg)', opacity: '0' },
          '50%': { transform: 'scale(1.1) rotate(-90deg)', opacity: '0.8' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        tilt: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(1deg)' },
          '75%': { transform: 'rotate(-1deg)' },
        },
      },
    },
  },
  plugins: [],
}
