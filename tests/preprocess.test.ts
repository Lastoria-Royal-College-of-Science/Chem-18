import {
  existsSync,
  mkdirSync,
  mkdtempDisposableSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vite-plus/test";
import { preprocess } from "../scripts/preprocess.ts";

const lesson = "Lesson 1";
const translation = "L10n/Chinese/第1课";
const introductions = ["Lesson 0", "L10n/Chinese/第0课"];
const text = { cell_type: "markdown", source: ["Instructions"] };
const code = {
  cell_type: "code",
  source: "answer = 42",
  outputs: [{ output_type: "stream", name: "stdout", text: "42" }],
  execution_count: 1,
  metadata: { tags: ["exercise"] },
};
const notebook = {
  nbformat: 4,
  metadata: { title: "Lesson" },
  cells: [
    { cell_type: "markdown", source: "Warning" },
    text,
    { ...code, id: "one" },
    { ...code, id: "two" },
    { cell_type: "raw", source: "Notes" },
  ],
};
const original = JSON.stringify(notebook);

function fixture(root: string) {
  for (const file of ["myst.yml", "favicon.ico", "logo.svg"]) {
    writeFileSync(join(root, file), file);
  }
  for (const dir of [lesson, translation, ...introductions, "Lesson A2"]) {
    mkdirSync(join(root, dir), { recursive: true });
    writeFileSync(join(root, dir, "sample.ipynb"), original);
  }
  writeFileSync(join(root, "Lesson A2/.unfinished"), "");
  writeFileSync(join(root, translation, "draft.unfinished"), "");
  writeFileSync(join(root, lesson, "helper.py"), "pass");
}

test.each(["site", "release"] as const)(
  "%s stages a separate course tree",
  (target) => {
    using temp = mkdtempDisposableSync(join(tmpdir(), "chem-18-"));
    fixture(temp.path);
    const output = preprocess(temp.path, target)!;
    const read = (dir: string) =>
      readFileSync(join(output, dir, "sample.ipynb"), "utf8");
    for (const dir of introductions) expect(read(dir)).toBe(original);
    expect(readFileSync(join(output, lesson, "helper.py"), "utf8")).toBe(
      "pass",
    );
    expect(readFileSync(join(temp.path, lesson, "sample.ipynb"), "utf8")).toBe(
      original,
    );
  },
);

test("site removes consecutive code cells and keeps draft lessons", () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), "chem-18-"));
  fixture(temp.path);
  const output = preprocess(temp.path, "site")!;
  for (const dir of [lesson, translation, "Lesson A2"]) {
    const path = join(output, dir, "sample.ipynb");
    expect(JSON.parse(readFileSync(path, "utf8"))).toEqual({
      ...notebook,
      cells: [text, notebook.cells.at(-1)],
    });
  }
});

test("site refreshes inputs without deleting MyST caches", () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), "chem-18-"));
  fixture(temp.path);
  const site = preprocess(temp.path, "site")!;
  expect(site).toBe(join(temp.path, "_build/site"));
  for (const dir of ["templates", "cache"]) {
    const cache = join(site, "_build", dir);
    mkdirSync(cache, { recursive: true });
    writeFileSync(join(cache, "marker"), dir);
  }
  rmSync(join(temp.path, "Lesson A2"), { recursive: true });
  rmSync(join(temp.path, translation, "sample.ipynb"));
  writeFileSync(join(temp.path, "myst.yml"), "updated");
  expect(preprocess(temp.path, "site")).toBe(site);
  expect(existsSync(join(site, "Lesson A2"))).toBe(false);
  expect(existsSync(join(site, translation, "sample.ipynb"))).toBe(false);
  expect(readFileSync(join(site, "myst.yml"), "utf8")).toBe("updated");
  for (const dir of ["templates", "cache"]) {
    expect(readFileSync(join(site, "_build", dir, "marker"), "utf8")).toBe(dir);
  }
});

test("release keeps blank exercises and excludes unfinished lessons", () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), "chem-18-"));
  fixture(temp.path);
  const output = preprocess(temp.path, "release")!;
  expect(preprocess(temp.path, "release")).not.toBe(output);
  expect(existsSync(join(output, "myst.yml"))).toBe(false);
  const blank = { ...code, source: "", outputs: [], execution_count: null };
  const path = join(output, lesson, "sample.ipynb");
  expect(JSON.parse(readFileSync(path, "utf8"))).toEqual({
    ...notebook,
    cells: [
      text,
      { ...blank, id: "one" },
      { ...blank, id: "two" },
      notebook.cells.at(-1),
    ],
  });
  for (const dir of [translation, "Lesson A2"]) {
    expect(existsSync(join(output, dir))).toBe(false);
    expect(existsSync(join(temp.path, dir))).toBe(true);
  }
});

test("dry run leaves the source and build directory untouched", () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), "chem-18-"));
  fixture(temp.path);
  expect(preprocess(temp.path, "site", true)).toBeUndefined();
  expect(preprocess(temp.path, "release", true)).toBeUndefined();
  expect(existsSync(join(temp.path, "_build"))).toBe(false);
  expect(readFileSync(join(temp.path, lesson, "sample.ipynb"), "utf8")).toBe(
    original,
  );
});
