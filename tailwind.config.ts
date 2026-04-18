import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Heaven's Choice brand palette — sky/cloud/navy/gold
        sky: {
          50: "#F3FAFF",
          100: "#E6F4FE",
          200: "#CDE8FC",
          300: "#A8D6F7",
          400: "#7EC1F0",
          500: "#55A9E6",
          600: "#3C8FCE",
          700: "#2E6FA4",
          800: "#24547C",
          900: "#1C3F5C",
        },
        navy: {
          DEFAULT: "#0F2A47",
          50: "#E8EEF5",
          100: "#C9D5E4",
          200: "#93ACC8",
          300: "#5C83AC",
          400: "#305F8C",
          500: "#1E4673",
          600: "#153659",
          700: "#10294B",
          800: "#0C1F3A",
          900: "#08162A",
        },
        gold: {
          DEFAULT: "#D9B463",
          50: "#FDF8EC",
          100: "#FAEFCE",
          200: "#F3DE9D",
          300: "#ECCD6C",
          400: "#D9B463",
          500: "#C29A44",
          600: "#A07A30",
          700: "#785B24",
          800: "#513D18",
          900: "#2B210D",
        },
        cloud: {
          DEFAULT: "#FBFCFE",
          50: "#FFFFFF",
          100: "#FBFCFE",
          200: "#F3F7FB",
          300: "#E9EFF6",
          400: "#DCE4EE",
        },
        // shadcn compatibility
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        halo: "0 0 60px -10px rgba(217, 180, 99, 0.45)",
        soft: "0 10px 40px -15px rgba(15, 42, 71, 0.18)",
        card: "0 4px 24px -8px rgba(15, 42, 71, 0.12)",
      },
      backgroundImage: {
        "sky-gradient":
          "linear-gradient(180deg, #E6F4FE 0%, #FBFCFE 55%, #FFFFFF 100%)",
        "sky-deep":
          "linear-gradient(180deg, #A8D6F7 0%, #CDE8FC 45%, #E6F4FE 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
