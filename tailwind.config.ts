import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  // Touch screens fire :hover while scrolling, so only apply it where a pointer can hover.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.md",
  ],
  theme: {
    extend: {
      colors: {
        backdrop: token("backdrop"),
        window: token("window"),
        bar: token("bar"),
        ink: token("ink"),
        dim: token("dim"),
        line: token("line"),
        accent: token("accent"),
      },
      fontFamily: {
        mono: ["var(--font-nerd)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [typography],
} satisfies Config;
