# Contributing to Chem 18

Follow the [LRCS contribution guidelines](https://github.com/Lastoria-Royal-College-of-Science/.github/blob/main/CONTRIBUTING.md) and the course-specific instructions below for lessons, translations, exercises, and tooling.

When [reporting a problem](https://github.com/Lastoria-Royal-College-of-Science/Chem-18/issues/new), include the lesson, language, and section or cell ID. For execution errors, include the command, traceback, and whether you used a release ZIP or a checkout. Remove Jupyter access tokens from logs, URLs, and screenshots before sharing them.

## Development setup

Run commands from the repository root. For the full toolchain, install the following tools.

- [uv](https://docs.astral.sh/uv/getting-started/installation/) 0.14.0 or later, as required by [`pyproject.toml`](pyproject.toml). uv can download the Python version in [`.python-version`](.python-version).
- [Node.js](https://nodejs.org/en/download) 26 or later and [pnpm](https://pnpm.io/installation) at the version pinned in [`package.json`](package.json).

```sh
pnpm run setup
```

This installs workspace dependencies and the Python `dev` group from the committed lockfiles. Repeat it after switching branches or pulling dependency updates. For Python tools alone, run `uv sync --locked --group dev`. A plain `uv sync` restores the student environment and removes development-only tools.

Run `pnpm run lab` to open JupyterLab in [`course/`](course/), or select the root `.venv` as your IDE’s notebook kernel. If you only need JupyterLab, `uv run jupyter lab course` works with uv alone.

## Editing lessons and translations

Preserve the progression from question to experiment to explanation. Keep worked solutions in the source. Read the surrounding text before changing a blank cell, a repeated example, or a deliberate error. If an update changes an expected exception, investigate the cause before editing the test. Never broaden an allowance just to make a test pass.

Keep each language’s conversational voice. Check scientific corrections in the counterpart lesson while respecting differences in pacing and translation progress. Students should use the same command for the first and every subsequent launch without needing development tools.

- Edit the English notebooks in [`course/`](course/) and their translations in [`course/L10n/`](course/L10n/). Compare the corresponding examples, units, and exercises. Check relative paths from the translated notebook’s directory, including files under `assets/`. Write generated results to `output/`.
- When changing the setup section of Lesson 0, update the matching [English](course/Setup%20Instruction.md) or [Chinese](course/L10n/Chinese/安装教程.md) setup guide. Check image paths from each guide’s location.
- Preserve cell IDs, attachments, and tags. For a deliberate error example, register the notebook path relative to [`course/`](course/), cell ID, and exception type in [`tests/test_courses.py`](tests/test_courses.py). The test also fails if the example disappears or starts succeeding.

### Cleaning notebooks

Run `pnpm run check:course` to find saved outputs and transient metadata. To clean all course notebooks in place, run `pnpm run clean:course`. Review the changes before staging.

To keep outputs in your working copy while cleaning the version staged by Git, optionally run `pnpm run filter:install` once per checkout. This registers a local filter for `*.ipynb`. Git must be able to find uv. Run `pnpm run filter:uninstall` to remove the filter. To refresh the command stored in Git, uninstall and reinstall the filter.

Check the staged notebook with `git diff --cached`. Local checks read the working copy, so they can still flag outputs you kept there. Save any results you need before cleaning the files on disk.

## Previewing the course

```sh
pnpm run build
pnpm run preview
```

Rebuild after editing a notebook. Check equations, links, and figures in the preview. The [preprocessor](scripts/preprocess.ts) replaces `site/content/` on each build. MyST keeps its caches in `site/_build/`. For deployment configuration changes, run `pnpm run deploy --dry-run` after building.

Trace rendering and packaging problems to the source lesson or transformation. Fix the cause and inspect the affected output. Leave cache management to MyST.

## Publication and acceptance

See the [course overview](README.md#how-the-course-is-published) for the two outputs. Keep the leading source-download warning in its own Markdown cell in regular lessons. Both transformations remove that cell.

- **Website.** Edit [`site/myst.yml`](site/myst.yml) deliberately. Commented entries reserve syllabus positions. Preserve them and their order during cleanup and avoid regenerating the contents from the directory tree. Check navigation and rendered lessons in the preview.
- **Exercises.** Run `pnpm run preprocess:release` and inspect the temporary tree under `_build/`. A `.unfinished` marker excludes its directory from the ZIP only. Keep navigation and regression coverage independent of that marker. Check for blank exercise cells and intact assets.
- **Release package.** The [release workflow](.github/workflows/release.yml) prepares an artifact on pushes to `main` and on tag pushes. It adds the course README, setup guide, license, Python environment files, and pip requirements. Only tag pushes create a GitHub Release with the ZIP. For packaging changes, check the complete package in a fresh folder. Follow the student instructions in both languages and run each Lesson 0 through the first plot and to completion.

The [CI workflow](.github/workflows/ci-cd.yml) tests and builds on pushes and pull requests. The site build packages `site/_build/html/` as Cloudflare Build Output. Only a push to `main` publishes that output from the same runner. After publication, check the affected pages, links, figures, and equations on the public site.

## Checks before submitting

For documentation alone, review Markdown formatting, links, and commands manually. The [formatter configuration](vite.config.ts) excludes Markdown. For lesson, tooling, or configuration changes, run the following checks and inspect the affected outputs as described above.

```sh
pnpm run verify
pnpm run test:course
pnpm run build
```

Reuse existing pnpm and uv commands before adding standalone scripts. Write Node.js tools in TypeScript. Extend the Vitest suites for preprocessing and packaging checks. Use Python's `unittest` for notebook execution and scientific behavior.

`verify` runs formatting, lint, type checking, notebook cleanup checks, and the fast tests in order. Run `pnpm run test:watch` for feedback while editing.

`test:course` executes trusted notebooks in fresh kernels using temporary copies under `_build/`. This isolates lesson exports but does not sandbox code. Lesson 3 needs a working LaTeX installation with `type1cm.sty` and `type1ec.sty`. On Ubuntu, CI uses `texlive-latex-extra` and `cm-super-minimal`.

## Dependencies

Manage Python dependencies with uv at the repository root. Commit [`uv.lock`](uv.lock) with changes to [`pyproject.toml`](pyproject.toml). Use `uv add --dev` for contributor tools. The release workflow exports only course dependencies and their transitive requirements to `requirements.txt` for pip users.

Keep shared tooling in [`package.json`](package.json) and website dependencies in [`site/package.json`](site/package.json). Use `pnpm --filter @chem-18/site add -D <package>` for site tools. Keep the [workspace catalog](pnpm-workspace.yaml) and [pnpm lockfile](pnpm-lock.yaml) in sync.

## Commit messages

Write commit messages in English and follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

## Pull requests

Describe what students or course authors will notice. For visual changes, include a screenshot of the affected page or plot.
