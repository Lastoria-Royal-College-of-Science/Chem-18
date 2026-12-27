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

## How the course is published

Each lesson leads from a question through an experiment to an explanation. The [source notebooks](course/) include worked solutions and lessons in progress. The [translations](course/L10n/) follow the same scientific examples and may progress at a different pace.

The [preprocessor](scripts/preprocess.ts) produces two versions from these sources. The website presents the reading material without exercise code cells. The release ZIP leaves those cells blank for students to fill in. Both versions retain the runnable examples in Lesson 0 so students can check their installation.

The [website project](site/) uses MyST to build the lessons listed in the [syllabus](site/myst.yml). The [tests](tests/) exercise the source notebooks and course tooling. Website navigation, ZIP inclusion, and test coverage are independent.

See [Contributing](CONTRIBUTING.md) for [lesson and translation guidelines](CONTRIBUTING.md#editing-lessons-and-translations), [checks](CONTRIBUTING.md#checks-before-submitting), and [publication](CONTRIBUTING.md#publication-and-acceptance).

## License

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](LICENSE)
