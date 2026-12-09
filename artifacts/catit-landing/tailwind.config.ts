const GOLDEN = 1.618;

const goldenStep = (base: number, steps: number) => {
  let value = base;
  const values: Record<string, string> = {};
  for (let i = 1; i <= steps; i += 1) {
    values[String(i)] = `${value.toFixed(3)}rem`;
    value *= GOLDEN;
  }
  return values;
};

const config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        primary: "#35e0d0",
        secondary: "#8cf6f8",
        text: "var(--color-text)",
        muted: "var(--color-text-secondary)",
        border: "var(--color-border)",
        accent: "#ff7059",
        "catit-primary": "#35e0d0",
        "catit-primary-light": "#8cf6f8",
        "catit-muted": "#6f858e",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      // Golden-ratio spacing: use as p-golden-3, gap-golden-2, py-golden-4, etc.
      spacing: {
        golden: goldenStep(0.5, 8),
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        lg: "1rem",
        // Single canonical rounding for the whole site
        xl: "1.25rem",
        "2xl": "1.25rem",
        "3xl": "1.25rem",
        card: "var(--radius-card)",
      },
      backgroundImage: {
        "golden-grid": "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
      },
      keyframes: {
        "mascot-breathe": {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-8px) scale(1.03)" },
        },
        "tooltip-in": {
          from: { opacity: "0", transform: "translateY(6px) scale(0.96)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "mascot-breathe": "mascot-breathe 4s ease-in-out infinite",
        "tooltip-in": "tooltip-in 250ms ease-out both",
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
      },
    },
  },
  plugins: [],
};

export default config;
