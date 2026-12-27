/** @type {import('tailwindcss').Config} */
const rgb = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        page: rgb("--color-page"),
        surface: {
          DEFAULT: rgb("--color-surface"),
          muted: rgb("--color-surface-muted"),
        },
        fg: {
          DEFAULT: rgb("--color-fg"),
          secondary: rgb("--color-fg-secondary"),
        },
        line: rgb("--color-line"),
        control: rgb("--color-control"),
        overlay: rgb("--color-overlay"),
        accent: {
          DEFAULT: rgb("--color-accent"),
          hover: rgb("--color-accent-hover"),
          wash: rgb("--color-accent-wash"),
        },
        "on-accent": rgb("--color-on-accent"),
        "library-hover": rgb("--color-library-hover"),
        focus: rgb("--color-focus"),
        danger: rgb("--color-danger"),
        skill: {
          frontend: rgb("--color-skill-frontend"),
          backend: rgb("--color-skill-backend"),
          database: rgb("--color-skill-database"),
          devops: rgb("--color-skill-devops"),
          ml: rgb("--color-skill-ml"),
          other: rgb("--color-skill-other"),
        },
      },
      fontFamily: {
        sans: ["var(--font-site)"],
        display: ["var(--font-site)"],
      },
      fontSize: {
        brand: ["1.4rem", { lineHeight: "1.75rem" }],
        hero: ["var(--type-hero)", { lineHeight: "var(--leading-title)", letterSpacing: "var(--tracking-title)" }],
        section: ["var(--type-section)", { lineHeight: "var(--leading-title)", letterSpacing: "var(--tracking-title)" }],
        prose: ["var(--type-prose)", { lineHeight: "var(--leading-prose)" }],
      },
      spacing: {
        gutter: "var(--layout-gutter)",
        section: "var(--layout-section-gap)",
        target: "var(--layout-target)",
      },
      maxWidth: {
        site: "100rem",
        measure: "var(--layout-measure)",
      },
      borderRadius: {
        card: "1.6rem",
      },
    },
  },
  plugins: [],
};
