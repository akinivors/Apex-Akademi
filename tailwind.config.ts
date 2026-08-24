import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A", // Deep Navy / Authority
        accent: "#DC2626", // Racing Red / Action
        dark: "#111827", // Asphalt
        light: "#F9FAFB",
      },
      fontFamily: {
        heading: ["var(--font-montserrat)"],
        body: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
};

export default config;
