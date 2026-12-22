# Chem 18: Introductory Data Science for Modern Chemists

Learn to analyze experimental data with Python in a series of self-paced Jupyter notebooks. The lessons cover NumPy, visualization, fitting models to measurements, and symbolic mathematics.

## Take the course

1. Download the **Chem 18** ZIP attached to the [latest release](https://github.com/Lastoria-Royal-College-of-Science/Chem-18/releases/latest) and extract it. Choose the course ZIP instead of GitHub’s source archive so you get the blank exercises.
2. Follow the [setup instructions](course/Setup%20Instruction.md) or run the following command in the extracted folder with [uv](https://docs.astral.sh/uv/) installed.
3. Open `Lesson 0/Introduction.ipynb` in JupyterLab.

```sh
uv run jupyter lab
```

The first run sets up the course environment automatically. Use the same command to start JupyterLab next time.

Read the [course introduction](course/README.md) for study tips and the lesson list in Chinese.

中文课程请参阅[安装教程](course/L10n/Chinese/安装教程.md)和[中文课程目录](course/L10n/Chinese/)。

## Work on the repository

The [course sources](course/) include worked examples and unfinished lessons. Run `uv sync` at the repository root and select the resulting `.venv` as your notebook kernel. To run JupyterLab with the lessons as its starting directory, use `uv run jupyter lab course`.

The [MyST website](site/) uses Node.js 26 or later and the pnpm version pinned in [`package.json`](package.json). Run these commands at the repository root to preview it locally.

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm run preview
```

Edit notebooks in [`course/`](course/). The [preprocessor](scripts/preprocess.ts) generates website copies in `site/content/` and prepares separate exercise notebooks for releases. See the [contributing guide](CONTRIBUTING.md) for tests and submission guidelines.

## License

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](LICENSE)
