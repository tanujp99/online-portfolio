/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Landscape phones and other short, wide screens: the hero goes compact there (see Hero.tsx)
      screens: {
        'short-wide': { raw: '(orientation: landscape) and (max-height: 500px)' },
      },
      // Shape scale: one radius per element role, Material 3 style.
      // shell = the main content panel, card = any raised surface, box = flat box inside a card,
      // inset = small things inside a box (tooltips, thumbnails). Chips and buttons are rounded-full.
      borderRadius: {
        shell: '1.75rem',
        card: '1rem',
        box: '0.75rem',
        inset: '0.5rem',
      },
      fontFamily: {
        'bricolage': ['Bricolage Grotesque', 'sans-serif'],
      },
      colors: {
        // Only the accent lives here. The other theme colours are CSS variables in globals.css.
        'light-accent': '#C30B4E',
        'dark-accent': '#FF90E8',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
} 