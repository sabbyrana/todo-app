import type { Config } from "tailwindcss";

const config: Config = {
  // `content` tells Tailwind which files to scan for class names.
  // If a file isn't listed here, its classes won't be generated.
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
