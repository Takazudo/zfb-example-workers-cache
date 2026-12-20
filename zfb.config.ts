import { defineConfig } from "zfb/config";

export default defineConfig({
  wind: {
    spec: 1,
    reset: "minimal-v1",
    strict: true,
    tokens: {
      spacingUnit: "0.25rem",
      colors: {
        paper: "#f8faf9",
        ink: "#17211c",
        muted: "#45524b",
        line: "#d8e2dc",
        brand: "#16734d",
        "brand-ink": "#0f5d3d",
        "brand-soft": "#e5f5ed",
        panel: "#ffffff",
        green: "#eefaf3",
        "green-line": "#9ed7b7",
        blue: "#eef4ff",
        "blue-line": "#acc7f7",
        amber: "#fff8e8",
        "amber-line": "#e8c482",
        rose: "#fff1f4",
        "rose-line": "#f2b8c5",
        note: "#223453",
        code: "#18392b",
        "code-bg": "#f4f7f5",
      },
      fontSizes: {
        eyebrow: { size: "0.78rem" },
        nav: { size: "0.88rem" },
        body: { size: "1rem", lineHeight: "1.7" },
        metric: { size: "1.35rem", lineHeight: "1.2" },
        title: { size: "2.4rem", lineHeight: "1.05" },
        "title-sm": { size: "2rem", lineHeight: "1.05" },
      },
      fontWeights: {
        strong: "700",
        heavy: "800",
      },
      radii: {
        card: "0.5rem",
      },
    },
    breakpoints: {
      md: { minWidthPx: 761 },
    },
  },
  adapter: "@takazudo/zfb-adapter-cloudflare",
});
