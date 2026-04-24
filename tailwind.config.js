/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'ap-red':         '#F03F35',
        'ap-yellow':      '#FFC528',
        'ap-yellow-hov':  '#F2B400',
        'ap-yellow-soft': '#FFE9A3',
        'ap-orange':      '#E86A2C',
        'ap-bg':          '#FFFFFF',
        'ap-warm':        '#FFF8E7',
        'ap-cream':       '#FFF3D1',
        'ap-ink':         '#0F1115',
        'ap-ink2':        '#3A3D44',
        'ap-muted':       '#8A8E96',
        'ap-success':     '#1F8A4C',
        'ap-danger':      '#D13A2B',
      },
      fontFamily: {
        serif:      ['Fraunces', 'serif'],
        sans:       ['Inter', 'sans-serif'],
        mono:       ['"JetBrains Mono"', 'monospace'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%':   { transform: 'scale(0.85)' },
          '100%': { transform: 'scale(1)' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        slideDown: {
          '0%':   { transform: 'translateY(-12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',      opacity: '1' },
        },
        pulseOpacity: {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '1' },
        },
        pulseYellow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,197,40,0.4)' },
          '50%':      { boxShadow: '0 0 0 8px rgba(255,197,40,0)' },
        },
        spinSlow: {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        shimmer:      'shimmer 1.6s linear infinite',
        fadeIn:       'fadeIn 0.4s ease forwards',
        pop:          'pop 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards',
        slideUp:      'slideUp 0.5s ease forwards',
        slideDown:    'slideDown 0.3s ease forwards',
        pulseOpacity: 'pulseOpacity 1.4s ease-in-out infinite',
        pulseYellow:  'pulseYellow 1.8s ease-in-out infinite',
        spinSlow:     'spinSlow 0.9s linear infinite',
      },
    },
  },
  plugins: [],
}
