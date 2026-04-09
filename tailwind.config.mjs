/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#F5F0E8',
        'brand-black': '#1a1a18',
        'brand-gold': '#C9A84C',
        'brand-cream': '#F5F0E8',
        'brand-offwhite': '#FAF8F5',
        'brand-brown': '#8B7355',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        barlow: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      lineHeight: {
        'tight-none': '0.9',
      },
      letterSpacing: {
        widest: '0.2em',
      },
    },
  },
  plugins: [],
}
