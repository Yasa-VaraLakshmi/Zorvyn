/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      },
      colors: {
        midnight: '#0f172a',
        ocean: '#0ea5e9',
        mint: '#10b981',
        ember: '#f97316'
      }
    }
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        mintwave: {
          primary: '#0ea5e9',
          secondary: '#10b981',
          accent: '#f97316',
          neutral: '#0f172a',
          'base-100': '#0b1224',
          'base-200': '#0f172a',
          'base-300': '#111827',
          info: '#38bdf8',
          success: '#22c55e',
          warning: '#f59e0b',
          error: '#ef4444'
        }
      }
    ]
  }
};
