/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0E1116", // Primary Background
        secondary: "#161B22", // Secondary Surface
        tertiary: "#1F2630", // Tertiary Surface
        text: {
          primary: "#E6EDF3",
          secondary: "#9AA4B2",
          meta: "#6B7280",
        },
        status: {
          draft: "#E3B341", // AI-Generated / Draft Indicator (Amber)
          pending: "#D29922", // Verification / Pending Review Accent
        },
        border: {
          neutral: "#2A3441",
        }
      }
    },
  },
  plugins: [],
};

export default config;
