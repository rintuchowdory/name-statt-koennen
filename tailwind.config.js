/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        display: ['"Fraunces"', 'serif'],
      },
      colors: {
        ink: '#0D0D0D',
        paper: '#F5F2ED',
        muted: '#8A8680',
        border: '#E0DDD8',
        success: { bg: '#E8F5EF', text: '#1A6640', border: '#A8D5BC' },
        danger:  { bg: '#FBE9E7', text: '#7A2015', border: '#F0B3AB' },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'slide-in-left': 'slideInLeft 0.5s ease forwards',
        'slide-in-right': 'slideInRight 0.5s ease forwards',
        'reveal': 'reveal 0.8s ease forwards',
      },
      keyframes: {
        fadeUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideInLeft: { from: { opacity: 0, transform: 'translateX(-24px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        slideInRight: { from: { opacity: 0, transform: 'translateX(24px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        reveal: { from: { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, to: { opacity: 1, clipPath: 'inset(0 0% 0 0)' } },
      }
    },
  },
  plugins: [],
}
