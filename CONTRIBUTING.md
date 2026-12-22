# Contributing to Chem 18

We welcome corrections, translations, new exercises, and improvements to the course tools. When [reporting a problem](https://github.com/Lastoria-Royal-College-of-Science/Chem-18/issues/new), include the lesson, language, section or cell ID, and what you expected to see. For execution errors, include the command, traceback, and whether you used a release ZIP or a checkout.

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

- Edit the English notebooks in [`course/`](course/) and their translations in [`course/L10n/`](course/L10n/). Compare the corresponding examples, units, and exercises. Check relative paths from the translated notebook’s directory, including files under `assets/`. Write generated results to `output/`.
- When changing the setup section of Lesson 0, update the matching [English](course/Setup%20Instruction.md) or [Chinese](course/L10n/Chinese/安装教程.md) setup guide. Check image paths from each guide’s location.
- Preserve cell IDs, attachments, and tags. For a deliberate error example, register the notebook path relative to [`course/`](course/), cell ID, and exception type in [`tests/test_courses.py`](tests/test_courses.py). The test also fails if the example disappears or starts succeeding.

### Cleaning notebooks

Run `pnpm run check:course` to find saved outputs and transient metadata. To clean all course notebooks in place, run `pnpm run clean:course`. Review the changes before staging.

To keep outputs in your working copy while cleaning the version staged by Git, optionally run `pnpm run filter:install` once per checkout. This registers a local filter for `*.ipynb`. Git must be able to find uv. Run `pnpm run filter:uninstall` to remove it. If your filter predates the explicit `dev` group, uninstall and reinstall it to refresh the command stored in Git.

Check the staged notebook with `git diff --cached`. Local checks read the working copy, so they can still flag outputs you kept there. Save any results you need before cleaning the files on disk.

## Previewing the course

```sh
pnpm run build
pnpm run preview
```

Rebuild after editing a notebook. Check equations, links, and figures in the preview. The [preprocessor](scripts/preprocess.ts) replaces `site/content/` on each build. MyST keeps its caches in `site/_build/`. For deployment configuration changes, run `pnpm run deploy --dry-run` after building.

The website and the exercise ZIP have different publication rules.

- [`site/myst.yml`](site/myst.yml) lists the website lessons. The site omits code cells from regular lessons.
- `pnpm run preprocess:release` creates a temporary course tree under `_build/`. It keeps blank exercise cells and skips directories marked with `.unfinished`. Check this tree when changing which lessons ship.
- Both targets keep the English and Chinese Lesson 0 notebooks intact. In other lessons the first Markdown cell warns readers who downloaded the sources. Keep that warning separate from lesson content because both targets remove it.

## Checks before submitting

```sh
pnpm run verify
pnpm run test:course
pnpm run build
```

`verify` runs formatting, lint, type checking, notebook cleanup checks, and the fast tests in order. Run `pnpm run test:watch` for feedback while editing.

`test:course` executes trusted notebooks in fresh kernels using temporary copies under `_build/`. This isolates lesson exports but does not sandbox code. Lesson 3 needs a working LaTeX installation with `type1cm.sty` and `type1ec.sty`. On Ubuntu, the [CI workflow](.github/workflows/ci-cd.yml) uses `texlive-latex-extra` and `cm-super-minimal`.

## Dependencies

Manage Python dependencies with uv at the repository root. Commit [`uv.lock`](uv.lock) with changes to [`pyproject.toml`](pyproject.toml). Use `uv add --dev` for contributor tools. The [release workflow](.github/workflows/release.yml) exports only course dependencies and their transitive requirements to `requirements.txt` for pip users.

Keep shared tooling in [`package.json`](package.json) and website dependencies in [`site/package.json`](site/package.json). Use `pnpm --filter @chem-18/site add -D <package>` for site tools. Keep the [workspace catalog](pnpm-workspace.yaml) and [pnpm lockfile](pnpm-lock.yaml) in sync.

## Pull requests

Target `main` and keep each pull request focused. Use [Conventional Commits](https://www.conventionalcommits.org/) for commit subjects. Describe what students or contributors will notice, list the checks you ran, and mention any checks you skipped. For visual changes, include a screenshot of the affected page or plot.

Keep reviews constructive. [Conventional Comments](https://conventionalcomments.org/) can help distinguish questions and suggestions from required changes. Report security concerns privately to the maintainers and keep credentials and Jupyter access tokens out of issues and screenshots.
