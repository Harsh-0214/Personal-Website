/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg:      'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        line:    'rgb(var(--c-line) / <alpha-value>)',
        ink:     'rgb(var(--c-ink) / <alpha-value>)',
        mid:     'rgb(var(--c-mid) / <alpha-value>)',
        hot:     'rgb(var(--c-hot) / <alpha-value>)',
        sky:    'rgb(var(--c-sky) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        belt: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: { belt: 'belt 60s linear infinite' },
    },
  },
  plugins: [],
}
