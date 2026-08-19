import type { Config } from 'tailwindcss';

// Color tokens = the "Foundation" palette the client approved.
// Change these five values to re-theme the whole site.
const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F1ECE2',        // warm stone background
        surface: '#FFFFFF',
        line: '#DCD3C2',      // borders/dividers
        ink: '#26241F',       // primary text
        muted: '#6E6656',     // secondary text
        green: {
          DEFAULT: '#1F3D2C', // primary brand color
          dark: '#16301F',
          light: '#2A4E39',
        },
        gold: '#B08D3D',      // accent
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-source-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
