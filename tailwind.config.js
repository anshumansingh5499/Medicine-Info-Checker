/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBFBFA',
        surface: '#FFFFFF',
        ink: '#12181F',
        // dark mode surfaces
        night: '#0B0F14',
        nightSurface: '#12181F',
        // primary: deep clinical navy-teal
        brand: {
          50: '#EEF5F5',
          100: '#D6E9E8',
          200: '#AED4D1',
          300: '#7CB8B4',
          400: '#4C9C97',
          500: '#1F7A75',
          600: '#166059',
          700: '#124C47',
          800: '#0F3B37',
          900: '#0A2624',
        },
        // accent: soft mint for CTAs / highlights
        mint: {
          100: '#DEFBF3',
          300: '#8FEBD1',
          400: '#4FDBB4',
          500: '#22C79A',
          600: '#17A47D',
        },
        alert: {
          50: '#FDEEEC',
          100: '#FBDAD5',
          400: '#DB5B49',
          500: '#C6483A',
          600: '#A6392D',
        },
        amber: {
          50: '#FCF3E1',
          200: '#F0D090',
          400: '#DFA83B',
          500: '#C08A1E',
          600: '#996C15',
        },
        line: '#E4E3DD',
        lineDark: '#232B34',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,25,30,0.04), 0 8px 28px -10px rgba(15,25,30,0.12)',
        glow: '0 0 0 4px rgba(31,122,117,0.10)',
        popover: '0 12px 32px -8px rgba(15,25,30,0.18)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.2s linear infinite',
        pulseGlow: 'pulseGlow 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
