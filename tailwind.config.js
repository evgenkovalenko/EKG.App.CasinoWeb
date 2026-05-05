/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        skin: {
          bg:        'var(--color-bg)',
          surface:   'var(--color-surface)',
          card:      'var(--color-card)',
          border:    'var(--color-border)',
          primary:   'var(--color-primary)',
          primary2:  'var(--color-primary2)',
          accent:    'var(--color-accent)',
          text:      'var(--color-text)',
          muted:     'var(--color-muted)',
          success:   'var(--color-success)',
          danger:    'var(--color-danger)',
        },
      },
      backgroundImage: {
        'skin-gradient': 'var(--gradient-hero)',
      },
      boxShadow: {
        glow: '0 0 20px var(--color-primary)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
