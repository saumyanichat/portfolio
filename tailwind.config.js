/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          dark: "#030014",
          card: "rgba(10, 10, 20, 0.6)",
          indigo: "#6366f1",
          purple: "#a855f7",
          pink: "#ec4899",
          cyan: "#06b6d4",
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
