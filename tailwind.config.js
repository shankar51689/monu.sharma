/** @type {import('tailwindcss').Config} */

// Colors are CSS variables (RGB channels) so light and dark themes share one palette.
// Values live in src/app/globals.css under :root (light) and .dark (dark).
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware: page, cards, text and borders swap in dark mode
        paper: v('paper'),
        surface: v('surface'),
        ink: {
          DEFAULT: v('ink'),
          soft: v('ink-soft'),
          muted: v('ink-muted'),
        },
        line: v('line'),
        marigold: {
          DEFAULT: v('marigold'),
          soft: v('marigold-soft'),
          deep: v('marigold-deep'),
        },
        // Always-dark panels (contact, footer, UX4G header) and their light text
        night: {
          DEFAULT: v('night'),
          raised: v('night-raised'),
          line: v('night-line'),
          text: v('night-text'),
        },
        snow: v('snow'),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1180px',
      },
      boxShadow: {
        phone: '0 30px 60px -20px rgba(20, 32, 51, 0.35), 0 12px 24px -12px rgba(20, 32, 51, 0.25)',
        lift: 'var(--shadow-lift)',
      },
    },
  },
  plugins: [],
}
