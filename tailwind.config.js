/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        neon: {
          cyan:   '#00f5ff',
          purple: '#b441ff',
          pink:   '#ff2d78',
          green:  '#39ff14',
          gold:   '#ffd700',
        },
        dark: {
          bg:      '#050510',
          card:    '#0a0a1f',
          surface: '#0f0f2e',
        },
      },
      animation: {
        'float':        'float 3s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 2s ease-in-out infinite',
        'spin-slow':    'spin 8s linear infinite',
        'fade-in':      'fadeIn 0.4s ease forwards',
        'slide-up':     'slideUp 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards',
        'blink':        'blink 0.7s infinite',
        'ripple':       'ripple 0.6s ease forwards',
      },
      keyframes: {
        float:     { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-10px)' } },
        pulseGlow: { '0%,100%':{ opacity:'0.7' }, '50%':{ opacity:'1' } },
        fadeIn:    { from:{ opacity:'0' }, to:{ opacity:'1' } },
        slideUp:   { from:{ opacity:'0', transform:'translateY(30px) scale(0.95)' }, to:{ opacity:'1', transform:'translateY(0) scale(1)' } },
        blink:     { '0%,100%':{ opacity:'1' }, '50%':{ opacity:'0' } },
        ripple:    { from:{ transform:'scale(0)', opacity:'0.8' }, to:{ transform:'scale(3)', opacity:'0' } },
      },
    },
  },
  plugins: [],
}
