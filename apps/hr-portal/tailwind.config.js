/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        slateDark: '#0f172a',
        accentBlue: '#2563eb',
      },
    },
  },
  plugins: [],
};
