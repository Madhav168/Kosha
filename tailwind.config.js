/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        'border-spin': {
            '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        flagGradientMove: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        flagGradientZoom: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        saffronPulse: {
            '0%, 100%': { backgroundColor: 'rgba(255, 159, 0, 0.2)' },
            '50%': { backgroundColor: 'rgba(255, 140, 0, 0.4)' },
        },
        greenPulse: {
            '0%, 100%': { backgroundColor: 'rgba(34, 139, 34, 0.2)' },
            '50%': { backgroundColor: 'rgba(60, 179, 113, 0.4)' },
        },
        whitePulse: {
            '0%, 100%': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
            '50%': { backgroundColor: 'rgba(255, 255, 255, 0.4)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        mapPing: {
          '75%, 100%': {
            transform: 'scale(2.5)',
            opacity: '0',
          },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'border-spin': 'border-spin 4s linear infinite',
        float: 'float 3s ease-in-out infinite',
        flagGradientMove: 'flagGradientMove 15s ease-in-out infinite alternate',
        flagGradientZoom: 'flagGradientZoom 20s ease-in-out infinite alternate',
        saffronPulse: 'saffronPulse 6s ease-in-out infinite alternate',
        greenPulse: 'greenPulse 6s ease-in-out infinite alternate',
        whitePulse: 'whitePulse 6s ease-in-out infinite alternate',
        scroll: 'scroll 60s linear infinite',
        'map-ping': 'mapPing 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        wave: 'wave 15s linear infinite',
      },
    },
  },
  plugins: [
    // The essential plugin for styling form elements
    require('@tailwindcss/forms'),
  ],
};