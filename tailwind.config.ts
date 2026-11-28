/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fbf8f0",
          100: "#f4efdf",
          200: "#e5dece",
          300: "#d4c8ae",
          400: "#b1a386",
          500: "#7e8d7f",
          600: "#546b5b",
          700: "#355444",
          800: "#1e3c2d",
          900: "#122c20",
        },
        accent: {
          50: "#fbf4e3",
          100: "#f4e6bf",
          200: "#ecd28f",
          300: "#e5bd68",
          400: "#d7a748",
          500: "#c88f38",
          600: "#ae7131",
          700: "#92572c",
          800: "#78472a",
          900: "#613b27",
        },
        secondary: {
          50: "#edf5ef",
          100: "#d6e8da",
          200: "#b1d3ba",
          300: "#7fb28e",
          400: "#4b9168",
          500: "#267a50",
          600: "#0b6242",
          700: "#095237",
          800: "#103d2a",
          900: "#0d3022",
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "fade-in-down": "fadeInDown 0.6s ease-out",
        "scale-in": "scaleIn 0.5s ease-out",
        "slide-in-right": "slideInRight 0.6s ease-out",
        "slide-in-left": "slideInLeft 0.6s ease-out",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2s infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      boxShadow: {
        "soft": "0 2px 8px rgba(0, 0, 0, 0.08)",
        "medium": "0 4px 16px rgba(0, 0, 0, 0.1)",
        "lg-custom": "0 20px 40px rgba(0, 0, 0, 0.1)",
        "inner-soft": "inset 0 1px 2px rgba(0, 0, 0, 0.05)",
      },
      spacing: {
        "128": "32rem",
        "144": "36rem",
      },
      transitionDuration: {
        "250": "250ms",
        "350": "350ms",
        "400": "400ms",
      },
    },
  },
};
