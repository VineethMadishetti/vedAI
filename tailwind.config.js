/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // tailwind.config.js

theme: {
    extend: {
      colors: {
        'background': '#f8fafc',    
        'surface': '#ffffff',      
        'primary-text': '#0f172a',  
        'secondary-text': '#64748b',
        'accent-blue': '#2563eb',   
        'accent-hover': '#1d4ed8',   
        'border-light': '#e2e8f0', 
        // NEW: Colors for glowing effects
        'glow-start': 'rgba(0, 119, 255, 0.5)',
        'glow-end': 'rgba(0, 199, 255, 0.0)',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'subtle-gradient': 'subtleGradient 15s ease infinite',
        'aurora': 'aurora 60s infinite linear', // New aurora animation
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        subtleGradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        // NEW: Keyframes for the aurora background effect
        aurora: {
          '0%': { transform: 'translateX(0%) translateY(0%)' },
          '25%': { transform: 'translateX(20%) translateY(-20%)' },
          '50%': { transform: 'translateX(-20%) translateY(20%)' },
          '75%': { transform: 'translateX(10%) translateY(-10%)' },
          '100%': { transform: 'translateX(0%) translateY(0%)' },
        },
      },
    },
},
}