import { globSync } from "node:fs";
import { dirname } from "node:path";
import { defineConfig } from "vite-plus";

const ignorePatterns = [
  "Lesson */**",
  "L10n/**",
  "**/*.ipynb",
  ".venv/**",
  "_build/**",
  "coverage/**",
];

export default defineConfig({
  appType: "mpa",
  plugins: [
    {
      name: "myst-preview",
      configurePreviewServer(server) {
        // MyST links to /lesson but writes /lesson/index.html.
        const pages = new Set(
          globSync("*/index.html", { cwd: server.config.build.outDir }).map(
            (file) => "/" + dirname(file),
          ),
        );
        server.middlewares.use((req, _res, next) => {
          const url = req.url ?? "";
          const path = url.split("?")[0];
          if (pages.has(path))
            req.url = url.replace(path, path + "/index.html");
          next();
        });
      },
    },
  ],
  fmt: {
    printWidth: 80,
    endOfLine: "lf",
    sortPackageJson: false,
    ignorePatterns: [
      ...ignorePatterns,
      "*.md",
      "myst.yml",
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
