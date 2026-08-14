/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14171F",
          soft: "#4B5160",
          faint: "#8A8F9C",
        },
        paper: {
          DEFAULT: "#FAFAF8",
          alt: "#F2F0EA",
          deep: "#EDEAE2",
        },
        line: {
          DEFAULT: "#E3E0D8",
          soft: "#ECE9E1",
        },
        momentum: {
          50: "#EEEDFC",
          100: "#DAD8FA",
          200: "#B6B1F4",
          300: "#8C84EC",
          400: "#5F55E3",
          500: "#372FD9",
          600: "#2A24B0",
          700: "#211C85",
          900: "#161055",
        },
        readiness: {
          50: "#E7F8F0",
          100: "#C9EFDC",
          400: "#22B583",
          500: "#0EA06F",
          600: "#0B8259",
        },
        signal: {
          50: "#FDF2E0",
          400: "#F5B24A",
          500: "#EFA22C",
          600: "#CC8618",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,23,31,0.04), 0 12px 24px -12px rgba(20,23,31,0.12)",
        lift: "0 8px 16px -6px rgba(55,47,217,0.18), 0 2px 6px rgba(20,23,31,0.06)",
        panel: "0 24px 64px -24px rgba(20,23,31,0.22)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      maxWidth: {
        content: "1240px",
      },
    },
  },
  plugins: [],
};
