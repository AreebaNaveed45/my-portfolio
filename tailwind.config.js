/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#1F242D',
          surface: '#232832',
          card: '#282E39',
          border: '#3A4150',
        },
        accent: {
          cyan: '#00EEFF',
          dim: '#323946',
        },
        ink: {
          DEFAULT: '#FFFFFF',
          muted: '#B7BEC9',
          faint: '#7C8494',
        },
      },
      fontFamily: {
        display: ['"Montserrat"', 'sans-serif'],
        body: ['"Montserrat"', 'sans-serif'],
        mono: ['"Montserrat"', 'sans-serif'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #00EEFF 0%, #00C4D6 100%)',
        'grad-radial-fade': 'radial-gradient(circle at 50% 0%, rgba(0,238,255,0.12), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(0,238,255,0.4)',
        card: '0 8px 30px -12px rgba(0,0,0,0.5)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.4 },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
        pulseDot: 'pulseDot 2s ease-in-out infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
