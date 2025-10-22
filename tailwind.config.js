module.exports = {
  content: [
    /* your paths */
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("tailwind-scrollbar-hide"),
    require("@tailwindcss/typography"), // 👈 Add this line
  ],
};
