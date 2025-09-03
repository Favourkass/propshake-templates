// tailwind.config.js
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        satoshi: {
          regular: "Satoshi-Regular",
          medium: "Satoshi-Medium",
          bold: "Satoshi-Bold",
          light: "Satoshi-Light",
        },
      },
    },
  },
};
