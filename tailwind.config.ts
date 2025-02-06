import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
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
          blue: '#E6F3FF',
          green: '#E7F5E8',
          purple: '#F3E8FF',
          pink: '#FCE7F3',
          yellow: '#FEF3C7',
        },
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
  plugins: [],
}

export default config;
