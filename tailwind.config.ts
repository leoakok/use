import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'Helvetica Neue', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: {
          light: '#FAFAFA',
          dark: '#121212',
        },
        text: {
          light: '#333333',
          dark: '#EEEEEE',
        },
        accent: {
          primary: '#2B2B2B',
          secondary: '#404040',
          dark: '#E5E5E5',
          green: '#E7F5E8',
          purple: '#F3E8FF',
          pink: '#FCE7F3',
          yellow: '#FEF3C7',
        },
        dark: {
          100: '#1A1A1A',
          200: '#242424',
          300: '#2E2E2E',
          400: '#383838',
          500: '#424242',
          600: '#4C4C4C',
          700: '#565656',
          800: '#606060',
          900: '#6A6A6A',
        }
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(0, 0, 0, 0.05)',
        'elevated': '0 4px 20px rgba(0, 0, 0, 0.08)',
      },
      gridTemplateColumns: {
        'auto-fill-cards': 'repeat(auto-fill, minmax(280px, 1fr))',
      },
      spacing: {
        'grid': '1.5rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config;
