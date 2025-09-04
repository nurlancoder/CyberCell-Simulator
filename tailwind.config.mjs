export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    "bg-cyber-dark",
    "bg-cyber-darker",
    "text-cyber-blue",
    "text-cyber-green",
    "text-cyber-red",
    "text-cyber-gold",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: "#0D1117",
          darker: "#161B22",
          blue: "#00D4FF",
          green: "#39FF14",
          red: "#FF073A",
          gold: "#FFD700",
        },
      },
    },
  },
  plugins: [],
};
