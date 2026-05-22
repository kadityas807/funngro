export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 12px 40px rgba(0, 0, 0, 0.25)'
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(34, 197, 94, 0.22), transparent 35%), radial-gradient(circle at bottom, rgba(14, 165, 233, 0.18), transparent 28%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
