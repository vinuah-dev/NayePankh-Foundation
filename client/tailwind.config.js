/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        plume: { 50:"#ecfdf5",100:"#d1fae5",200:"#a7f3d0",300:"#6ee7b7",400:"#34d399",500:"#10b981",600:"#0f9d6b",700:"#0c7a55",800:"#0a5e43",900:"#083f2e" },
        marigold: { 400:"#fbbf24",500:"#f5a524",600:"#d98a12" },
        ink: { DEFAULT:"#0b1f1a", soft:"#14201c", mute:"#3b4a44" },
        paper: "#f7f5ef",
      },
      fontFamily: { display:["Sora","system-ui","sans-serif"], body:["Inter","system-ui","sans-serif"] },
      boxShadow: { lift:"0 18px 40px -16px rgba(15, 157, 107, 0.35)" },
      keyframes: {
        rise: { "0%":{opacity:"0",transform:"translateY(16px)"}, "100%":{opacity:"1",transform:"translateY(0)"} },
        floaty: { "0%,100%":{transform:"translateY(0)"}, "50%":{transform:"translateY(-10px)"} },
      },
      animation: { rise:"rise 0.6s ease-out both", floaty:"floaty 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
