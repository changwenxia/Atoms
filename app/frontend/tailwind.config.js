/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef1ff',
          100: '#dfe5ff',
          200: '#b9c6ff',
          500: '#4267ff',
          600: '#6b88ff',
          700: '#93a7ff',
        },
        /** Dark theme: ink is the foreground scale, canvas/surface/paper are background layers. */
        ink: {
          900: '#f4f4f1',
          700: '#cfcfca',
          500: '#9b9b95',
          300: '#6e6e68',
        },
        canvas: '#0a0a0b',
        surface: '#121214',
        paper: '#18181b',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"PingFang SC"', '"Microsoft YaHei"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        tick: {
          from: { transform: 'translateY(-30%)', opacity: '0.4' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
      },
    },
  },
  plugins: [],
};
