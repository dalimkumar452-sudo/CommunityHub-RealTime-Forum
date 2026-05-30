/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0d0e15', 
        surface: '#16192b',    
        primary: '#b854f5',    
        secondary: '#5c67ff',  
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'premium-glow': 'linear-gradient(135deg, rgba(184, 84, 245, 0.2) 0%, rgba(92, 103, 255, 0.2) 100%)',
      }
    },
  },
  plugins: [],
}