import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B2A4A", // Deep Indigo - Primary
        marigold: "#E8A33D", // Signature Accent (রিকশা/বিয়ের ফুলের রং)
        teal: "#0E6E55", // Secondary - Vendor/Success
        canvas: "#FAF7F2", // Warm Off-white Background
        charcoal: "#232323",
        line: "#E4DCCB",
        danger: "#C53D3D",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
export default config;
