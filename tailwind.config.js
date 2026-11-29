/** Tailwind CSS 3 setup (Create React App detects this file automatically). */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      // The accent colours are the competition weight-plate colours:
      // red 25 kg, blue 20 kg, yellow 15 kg, green 10 kg. Each training goal owns one.
      colors: {
        concrete: '#e3e5e1', // page background
        chalk: '#f7f8f5', // raised surfaces
        rubber: '#1e2422', // ink, bars, mats
        steel: '#5d6662', // secondary text
        line: '#c6cac4', // dividers and hairlines
        edge: '#878e89', // input borders (3.3:1 on white)
        'plate-red': '#c8322b', // muscle gain
        'plate-blue': '#2456a6', // primary actions
        'plate-yellow': '#e9b824', // fat loss
        'plate-green': '#2a8253', // maintenance
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', '"Arial Narrow"', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
