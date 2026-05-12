import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'adidas-black': '#000000',
        'adidas-white': '#FFFFFF',
        'adidas-gray-100': '#F7F7F8',
        'adidas-gray-200': '#EBEEF0',
        'adidas-gray-300': '#D3D7DA',
        'adidas-gray-400': '#767677',
        'adidas-gray-500': '#282C31',
        'adidas-gray-600': '#1A1C1F',
      },
      fontFamily: {
        adidas: ['Oswald', 'sans-serif'],
      },
    },
  },
  plugins: [animate],
}
export default config
