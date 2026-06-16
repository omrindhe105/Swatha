module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        calm: {
          mint: '#B8E1C1',
          sage: '#6FAF8F',
          teal: '#2A9D8F',
          deep: '#154734',
          sky: '#A6E3E9',
          lavender: '#D1C4E9',
          cream: '#FFF5E1'
        }
      },
      boxShadow: {
        soft: '0 18px 55px rgba(27, 67, 50, 0.12)'
      }
    }
  },
  plugins: []
};
