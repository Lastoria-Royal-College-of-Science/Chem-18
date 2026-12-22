# Chem 18

Learn to analyze experimental data with Python in a series of self-paced Jupyter notebooks. Start with reaction kinetics, then explore visualization, model fitting, and symbolic mathematics.

## Take the course

1. Download the **Chem 18** ZIP under **Assets** in the [latest release](https://github.com/Lastoria-Royal-College-of-Science/Chem-18/releases/latest) and extract it. This ZIP has blank exercises. GitHub’s source archives include worked examples.
2. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) 0.14.0 or later. Open a terminal in the extracted folder containing `pyproject.toml` and `uv.lock`.
3. Start JupyterLab with the command below, then open `Lesson 0/Introduction.ipynb`.

```sh
uv run jupyter lab
```

The first run sets up the course environment automatically. Use the same command next time. The [setup guide](course/Setup%20Instruction.md) walks you through your first plot. See the [course introduction](course/README.md) for study tips.

中文课程请参阅[安装教程](course/L10n/Chinese/安装教程.md)和[中文课程目录](course/L10n/Chinese/)。在解压后的课程包根目录运行上面的命令，然后打开 `L10n/Chinese/第0课/简介.ipynb`。

## Local development

The [course sources](course/) include solutions and lessons in progress. The [website](site/) builds from generated copies of the notebooks. To work on the repository, install the [development tools](CONTRIBUTING.md#development-setup) and run these commands from the repository root.

```sh
pnpm run setup
pnpm run lab
```

To preview the website, run `pnpm run build` and then `pnpm run preview`. See [Contributing](CONTRIBUTING.md) for translation guidance, notebook cleanup, and tests.

## License

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](LICENSE)
