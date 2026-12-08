import type { Config } from "tailwindcss";

const channel = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    ...(process.env.OWNER_TOOL ? ["./tools/**/*.{ts,tsx,html}"] : []),
  ],
  theme: {
    extend: {
      colors: {
        bg: channel("bg"),
        alt: channel("alt"),
        surface: channel("surface"),
        surface2: channel("surface2"),
        ink: channel("ink"),
        muted: channel("muted"),
        line: channel("line"),
        accent: channel("accent"),
        onaccent: channel("onaccent"),
        navy: "#071827",
        navy2: "#0c2437",
        navy3: "#12324a",
        sky: "#a9d8fa",
        mist: "#b7c9d6",
      },
      fontFamily: {
        display: ['"Iowan Old Style"', '"Palatino Linotype"', "Palatino", "Georgia", "serif"],
        sans: ['"Segoe UI Variable Text"', '"Segoe UI"', "system-ui", "-apple-system", "Roboto", "Helvetica", "Arial", "sans-serif"],
        mono: ['"Cascadia Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
