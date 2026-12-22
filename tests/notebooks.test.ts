import { globSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { expect, test } from "vite-plus/test";

const notebooks = globSync(["Lesson */*.ipynb", "L10n/*/*/*.ipynb"], {
  cwd: "course",
  exclude: ["**/.ipynb_checkpoints/**"],
});

test("both original and translated lessons are included", () => {
  expect(notebooks.some((path) => path.startsWith("Lesson "))).toBe(true);
  expect(notebooks.some((path) => path.startsWith("L10n"))).toBe(true);
});

test.each(notebooks)("%s is a clean Python 3 course source", (path) => {
  const notebook = JSON.parse(readFileSync(join("course", path), "utf8"));
  expect(notebook.nbformat).toBe(4);
  expect(notebook.nbformat_minor).toBeGreaterThanOrEqual(5);
  expect(notebook.metadata.kernelspec).toMatchObject({
    name: "python3",
    language: "python",
    display_name: "Python 3 (ipykernel)",
  });
  expect(notebook.metadata.language_info).toMatchObject({
    name: "python",
    codemirror_mode: { name: "ipython", version: 3 },
    pygments_lexer: "ipython3",
  });
  expect(notebook.metadata.language_info).not.toHaveProperty("version");

  // Publication drops the first cell except in the two introductory lessons.
  const first = notebook.cells[0];
  expect(first.cell_type).toBe("markdown");
  const source = [first.source].flat().join("");
  const introduction = ["Lesson 0", "第0课"].includes(basename(dirname(path)));
  expect(source).toMatch(
    introduction
      ? /^# Chem 18/
      : /Lastoria-Royal-College-of-Science\/Chem-18\/releases/,
  );

  const ids = new Set<string>();
  for (const {
    id,
    metadata,
    cell_type,
    outputs,
    execution_count,
  } of notebook.cells) {
    expect(id).toMatch(/^[a-zA-Z0-9_-]{1,64}$/);
    expect(ids.has(id)).toBe(false);
    ids.add(id);
    for (const key of [
      "ExecuteTime",
      "execution",
      "collapsed",
      "scrolled",
      "jupyter.outputs_hidden",
    ]) {
      expect(metadata).not.toHaveProperty(key);
    }
    if (cell_type !== "code") continue;
    expect(outputs).toEqual([]);
    expect(execution_count).toBeNull();
  }
});
