/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      width: {
        "416w": "416px",
        "626w": "626px",
        "352w": "352px",
      },
      height: {
        "744h": "744px",
        "500h": "500px",
        "283h": "293px",
        "344h": "344px",
      },
      translate: {
        "-50%": "-50%",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        serif: ["serif"],
      },
      colors: {
        more: "#D9D9D9",
      },
      size: {
        "88w": "88px",
      },
    },
  },
  plugins: [],
};
