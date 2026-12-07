/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        serifDisplay: ['"Playfair Display"', 'Georgia', 'serif'],
        boldDisplay: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        monoTech: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
