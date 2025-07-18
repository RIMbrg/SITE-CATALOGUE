/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
 theme: {
  extend: {
  
    animation: {
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        scroll: 'scroll 20s linear infinite',

          glow: 'glow 3s ease-in-out infinite alternate',

          'text-glow': 'textGlow 5s ease-in-out infinite alternate',
      fadeIn: 'fadeIn 0.8s ease-out forwards',
        bounceOnce: 'bounceOnce 1s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        wiggle: 'wiggle 1s ease-in-out infinite',
    },
    keyframes: {
          orbit: {
      '0%': { transform: 'rotate(0deg) translateX(50px) rotate(0deg)' },
      '100%': { transform: 'rotate(360deg) translateX(50px) rotate(-360deg)' },
    },
        pulseGlow: {
    '0%, 100%': { boxShadow: '0 0 5px rgba(0,255,255,0.3)' },
    '50%': { boxShadow: '0 0 20px rgba(0,255,255,0.7)' },
  },
          glow: {
      '0%': { boxShadow: '0 0 10px rgba(0, 191, 255, 0.4)' },
      '100%': { boxShadow: '0 0 30px rgba(0, 191, 255, 0.8)' },
    },
        '0%': { textShadow: '0 0 10px rgba(0,191,255,0.5)' },
      '100%': { textShadow: '0 0 20px rgba(0,191,255,1)' },
      fadeIn: {
        '0%': { opacity: 0, transform: 'translateY(20px) scale(0.95)' },
        '100%': { opacity: 1, transform: 'translateY(0) scale(1)' },
      },
    },
    boxShadow: {
  glow: '0 0 30px rgba(0, 191, 255, 0.3)',
},
     fontSize: {
      'xxs': '0.625rem'
    }
  },
},

  plugins: [],
  
};
