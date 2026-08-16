import {
  ITailWindColorThemeClasses,
  TailWindColorThemeClasses,
} from "./src/constants/ColorTheme";
import type { Config } from "tailwindcss";

const reduceClasses = (obj: ITailWindColorThemeClasses) => {
  return Object.values(obj).reduce((acc: string[], curr: string) => {
    acc.push(...curr.split(" "));
    return acc;
  }, []);
};

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        cream: "#F5FBE6",
        mist: "#EDF5DD",
        sage: "#C5D7B8",
        "sage-muted": "#A8BEA1",
        mint: "#8FB6A0",
        forest: "#215E61",
        "forest-soft": "#477B76",
        "forest-deep": "#1B5053",
        navy: "#233D4D",
        night: "#08151D",
        "night-panel": "#061219",
        "night-raised": "#102A33",
        "night-surface": "#123039",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      boxShadow: {
        sm: "0 1px 2px rgba(35, 61, 77, 0.08)",
        md: "0 8px 24px -14px rgba(35, 61, 77, 0.28)",
        lg: "0 24px 70px -34px rgba(35, 61, 77, 0.45)",
      },
    },
  },
  safelist: [...reduceClasses(TailWindColorThemeClasses)],
  plugins: [],
  darkMode: "selector",
};
export default config;
