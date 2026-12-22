import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

type Target = "site" | "release";

interface Cell {
  cell_type: "code" | "markdown" | "raw";
  source: string | string[];
  outputs?: unknown[];
  execution_count?: number | null;
}

interface Notebook {
  nbformat: number;
  cells: Cell[];
}

function preprocessNotebook(path: string, target: Target): string {
  const notebook: Notebook = JSON.parse(readFileSync(path, "utf8"));
  if (
    notebook.nbformat !== 4 ||
    !Array.isArray(notebook.cells) ||
    notebook.cells[0]?.cell_type !== "markdown"
  ) {
    throw new Error(`Expected a v4 notebook with a leading warning: ${path}`);
  }

  // The first cell warns students who downloaded the repository sources.
  notebook.cells = notebook.cells.slice(1).flatMap((cell) => {
    if (cell.cell_type !== "code") return [cell];
    if (target === "site") return [];
    return [{ ...cell, source: "", outputs: [], execution_count: null }];
  });
  return JSON.stringify(notebook, null, 1) + "\n";
}

function isCourseDirectory(name: string) {
  return name.startsWith("Lesson ") || name === "L10n";
}

function prepareOutput(root: string, target: Target) {
  const build = join(root, "_build");
  mkdirSync(build, { recursive: true });
  if (target === "release") return mkdtempSync(join(build, "release-"));

  // Refresh only staged inputs. MyST owns the nested _build and its caches.
  const site = join(build, "site");
  mkdirSync(site, { recursive: true });
  for (const name of readdirSync(site)) {
    if (isCourseDirectory(name)) rmSync(join(site, name), { recursive: true });
  }
  for (const file of ["myst.yml", "favicon.ico", "logo.svg"]) {
    copyFileSync(join(root, file), join(site, file));
  }
  return site;
}

export function preprocess(root: string, target: Target, dryRun = false) {
  const output = dryRun ? undefined : prepareOutput(root, target);

  function visit(relative: string) {
    const entries = readdirSync(join(root, relative), { withFileTypes: true });
    if (
      target === "release" &&
      entries.some((e) => e.name.endsWith(".unfinished"))
    ) {
      if (dryRun) console.log(`Skip ${relative}`);
      return;
    }
    const isLesson =
      (/^Lesson [^/]+$/.test(relative) ||
        /^L10n\/Chinese\/[^/]+$/.test(relative)) &&
      relative !== "Lesson 0" &&
      relative !== "L10n/Chinese/第0课";
    if (output) mkdirSync(join(output, relative), { recursive: true });
    for (const entry of entries) {
      const file = relative + "/" + entry.name;
      if (entry.isDirectory()) {
        if (
          ![".ipynb_checkpoints", "__pycache__", "output"].includes(entry.name)
        ) {
          visit(file);
        }
      } else if (entry.isFile()) {
        const source = join(root, file);
        if (isLesson && entry.name.endsWith(".ipynb")) {
          const data = preprocessNotebook(source, target);
          if (output) writeFileSync(join(output, file), data);
          else console.log(`Process ${file}`);
        } else if (output) {
          copyFileSync(source, join(output, file));
        }
      }
    }
  }

  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (entry.isDirectory() && isCourseDirectory(entry.name)) {
      visit(entry.name);
    }
  }
  return output;
}

if (import.meta.main) {
  const [target, option, ...extra] = process.argv.slice(2);
  if (
    (target !== "site" && target !== "release") ||
    (option !== undefined && option !== "--dry-run") ||
    extra.length
  ) {
    throw new Error(
      "Usage: node scripts/preprocess.ts <site|release> [--dry-run]",
    );
  }
  const output = preprocess(process.cwd(), target, option === "--dry-run");
  if (output) console.log(output);
}
