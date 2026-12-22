import { defineConfig } from "vite-plus";

const ignorePatterns = [
  "course/**",
  "site/content/**",
  "site/_build/**",
  "site/.cloudflare/**",
  "**/*.ipynb",
  ".venv/**",
  "_build/**",
  "coverage/**",
];

export default defineConfig({
  fmt: {
    printWidth: 80,
    endOfLine: "lf",
    sortPackageJson: false,
    ignorePatterns: [
      ...ignorePatterns,
      "*.md",
      "site/myst.yml",
      "pyproject.toml",
      ".github/workflows/**",
      "pnpm-lock.yaml",
    ],
  },
  lint: {
    plugins: ["eslint", "typescript", "unicorn", "oxc", "vitest"],
    categories: { correctness: "error" },
    env: { node: true },
    ignorePatterns,
  },
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
