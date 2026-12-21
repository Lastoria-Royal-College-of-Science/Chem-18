import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  renameSync,
  rmSync,
  statSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { preprocess } from "./preprocess.ts";

const root = process.cwd();
const stage = preprocess(root, "site")!;
const output = join(root, "_build", "html");
const previous = join(stage, "previous-html");

try {
  for (const file of ["myst.yml", "favicon.ico", "logo.svg"]) {
    copyFileSync(join(root, file), join(stage, file));
  }

  const cli = fileURLToPath(import.meta.resolve("mystmd/dist/myst.cjs"));
  execFileSync(process.execPath, [cli, "build", "--html"], {
    cwd: stage,
    stdio: "inherit",
  });

  const html = join(stage, "_build", "html");
  if (
    !statSync(join(html, "index.html"), { throwIfNoEntry: false })?.isFile()
  ) {
    throw new Error("MyST did not generate an HTML homepage");
  }

  // Replace the complete tree so pages removed from the TOC cannot linger.
  if (existsSync(output)) renameSync(output, previous);
  try {
    renameSync(html, output);
  } catch (error) {
    if (existsSync(previous)) renameSync(previous, output);
    throw error;
  }
  console.log(`Built ${output}`);
} finally {
  if (!existsSync(previous) || existsSync(output)) {
    rmSync(stage, { recursive: true, force: true });
  }
}
