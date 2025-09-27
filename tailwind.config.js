// tailwind.config.js
// Tailwind CSS configuration file for custom theme (optional)
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        primary: '#1a1a2e',
        accent: '#e94560',
        secondary: '#0f3460',
        background: '#f5f6fa',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
