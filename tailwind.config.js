/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF8F4',
          muted: '#F2EFE8',
          card: '#FFFFFF',
          warm: '#EFECE3',
        },
        ink: {
          DEFAULT: '#12151C',
          soft: '#3D4454',
          muted: '#666E80',
          night: '#0D1321',
          panel: '#141C2F',
        },
        civic: {
          cobalt: '#16429B',
          sapphire: '#1D4ED8',
          sky: '#EAF0FC',
          saffron: '#D95A15',
          marigold: '#E87424',
          emerald: '#0F7B53',
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        display: ['"Bricolage Grotesque"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        hairline: '0 1px 2px rgba(18, 21, 28, 0.04), 0 0 0 1px rgba(18, 21, 28, 0.08)',
        card: '0 12px 32px -12px rgba(18, 21, 28, 0.08), 0 0 0 1px rgba(18, 21, 28, 0.08)',
        elevated: '0 24px 48px -16px rgba(18, 21, 28, 0.14), 0 0 0 1px rgba(18, 21, 28, 0.08)',
      },
    },
  },
  plugins: [],
};
