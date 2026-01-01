/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#e6f6f2',
          100: '#ccece5',
          200: '#99d9cb',
          300: '#66c6b2',
          400: '#33b399',
          500: '#139a81',
          600: '#0f7a66',
          700: '#0a5b4c',
          800: '#053d32',
          900: '#021f19',
        },
        ink: {
          50: '#f5f8f9',
          100: '#e8eff1',
          200: '#d1dee2',
          300: '#b8c9ce',
          400: '#8aa4ad',
          500: '#5f7a84',
          600: '#4a6068',
          700: '#37474e',
          800: '#253136',
          900: '#11181c',
        },
      },
      boxShadow: {
        soft: '0 12px 40px rgba(0,0,0,0.08)',
        card: '0 8px 30px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        xl: '20px',
      },
    },
  },
  plugins: [],
}
