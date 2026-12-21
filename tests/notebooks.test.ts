import { globSync, readFileSync } from "node:fs";
import { expect, test } from "vite-plus/test";

const notebooks = globSync(["Lesson */*.ipynb", "L10n/*/*/*.ipynb"], {
  exclude: ["**/.ipynb_checkpoints/**"],
});

test("both original and translated lessons are included", () => {
  expect(notebooks.some((path) => path.startsWith("Lesson "))).toBe(true);
  expect(notebooks.some((path) => path.startsWith("L10n"))).toBe(true);
});

test.each(notebooks)("%s has valid, unique cell IDs", (path) => {
  const notebook = JSON.parse(readFileSync(path, "utf8"));
  const ids = new Set<string>();
  for (const { id } of notebook.cells) {
    expect(id).toMatch(/^[a-zA-Z0-9_-]{1,64}$/);
    expect(ids.has(id)).toBe(false);
    ids.add(id);
  }
});
