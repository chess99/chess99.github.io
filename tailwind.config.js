/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F1E8',
        'paper-card': '#FCFAF4',
        ink: '#1C1B19',
        muted: '#6B665D',
        vermilion: '#AB4229',
      },
      fontFamily: {
        serif: [
          'Cormorant Garamond',
          'EB Garamond',
          'Garamond',
          'Georgia',
          'serif',
        ],
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'sans-serif',
        ],
      },
      boxShadow: {
        subtle: '0 14px 40px rgba(28, 27, 25, 0.08)',
      },
      transitionTimingFunction: {
        ios: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
