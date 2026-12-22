# How to Use the Notebooks in This Course

> Excerpt from [Lesson 0: Introduction](Lesson%200/Introduction.ipynb)

To run this notebook, you need an appropriate environment. This section provides a step-by-step guide to installing and running JupyterLab, our recommended editor.

## Setting up the Course with uv

Suppose you want to repeat the five-minute reaction in Example 1. You’ll need the concentrations we measured, of course, but you’ll also need a few tools to plot the data and fit a straight line. We’ve put the data in the course folder. Let’s get the tools ready, too!

We’ll use **JupyterLab** to open and run the notebooks in your browser. [uv](https://docs.astral.sh/uv/) will take care of Python, JupyterLab, and the other packages we’ll use. Even if you already have Python or Anaconda on your computer, you can leave it right where it is.

### Install uv

On **Windows**, open PowerShell and run the following command.

```powershell
winget install --id=astral-sh.uv -e
```

On **macOS or Linux**, open Terminal and run this one instead.

```sh
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Close the terminal, open a new one, and type `uv --version`. Got a version number? Great! You only need to install uv once. If you run into trouble, take a look at the [uv installation guide](https://docs.astral.sh/uv/getting-started/installation/).

### Get the course ready

Download the **Chem 18** ZIP attached to the [latest release](https://github.com/Lastoria-Royal-College-of-Science/Chem-18/releases/latest) and extract the whole thing. Look for the course ZIP under **Assets**. The “Source code” archives contain worked examples that would spoil some of the fun of doing the exercises yourself.

Open a terminal in the folder that contains both `pyproject.toml` and `uv.lock`. On Windows, you can right-click an empty spot in that folder and choose **Open in Terminal**. You can also type `cd` followed by a space, drag the folder into your terminal, and press <kbd>Enter</kbd>.

Whether you’re here for the first time or coming back to finish an exercise, you’ll use the same command in this folder.

```sh
uv run jupyter lab
```

The first time you run it, uv sets up a separate environment for this course in a folder called `.venv`. It installs the package versions listed in `uv.lock` and downloads Python if needed. Give it a moment to get JupyterLab ready. Next time, uv will reuse the same environment.

### Open your first notebook

Leave the terminal open while you work. JupyterLab should open in your browser. If it doesn’t, copy the full link starting with `http://localhost:` from the terminal into your browser.

In the file browser on the left, open `Lesson 0` and double-click `Introduction.ipynb`. Find the first code cell in Example 1 (it starts with `import numpy as np`) and press <kbd>Shift</kbd> + <kbd>Enter</kbd>. Can you see the data points and a dashed line? You’ve just fitted your first set of reaction data!

When you’re done, save your notebook, go back to the terminal, and press <kbd>Ctrl</kbd> + <kbd>C</kbd> to shut down JupyterLab. Confirm if prompted.

If you already manage your own Python environment, the release ZIP also includes `requirements.txt`. You can use `python -m pip install -r requirements.txt` and then `jupyter lab` in that environment. If you followed the uv instructions, you can skip this step.

One small detail for later on. A plotting example in Lesson 3 asks Matplotlib to use an external LaTeX installation. You can get started here without installing LaTeX.

## Using JupyterLab

JupyterLab provides a flexible and intuitive user interface for working with notebooks, which is a little bit like [Visual Studio Code](https://code.visualstudio.com/) (VS Code). You can read the [JupyterLab user guide](https://jupyterlab.readthedocs.io/en/stable/user/interface.html) to learn more about JupyterLab's features. Here let's take a brief look at the interface.

<img src="Lesson 0/assets/jupyterlab_interface.png" alt="Interface of JupyterLab" width="50%" style="display=block; margin:auto"/>

- The **menu bar** at the top of JupyterLab has top-level menus that expose actions available in JupyterLab with their keyboard shortcuts.
- The **left sidebar** contains the file browser, kernel monitor, table of contents, and extension manager.
- The **main area** contains the notebook editor, which allows you to write and run code.
- The **right sidebar** contains the metadata inspector and debugger.
- The **status bar** at the bottom of the screen shows the current notebook, kernel, and other information.

### Components of a Notebook

A notebook consists of a series of cells, which are mainly divided into code cells and Markdown cells. To create a cell, you need to select the cell directly above the location where you want to create it. A blue vertical line will appear on the left side of the selected cell. Then, you can click the "+" button in the toolbar to create a new cell below the selected cell.

<img src="Lesson 0/assets/main_insert_below.png" alt="Create cell" width="50%" style="display=block; margin:auto"/>

Code cells are used to write and execute Python code. As we mentioned in Example 1, you can execute a code cell by pressing <kbd>Shift</kbd> + <kbd>Enter</kbd> (or <kbd>Shift</kbd> + <kbd>Return</kbd> on Mac), or clicking the "Run" button in the toolbar.

<img src="Lesson 0/assets/main_run_cell.png" alt="Run cell" width="50%" style="display=block; margin:auto"/>

A code cell may contain the output of the code, which is displayed below the cell. The output can be text, images, or other media. When you select a code cell with output, the blue line on the left side will break at the boundary between the cell and the output.

<img src="Lesson 0/assets/code_cell.png" alt="Code cell output" width="50%" style="display=block; margin:auto"/>

Markdown cells can render rich styles through simple syntax which we will learn later.

<img src="Lesson 0/assets/markdown_cell.png" alt="Markdown cell" width="50%" style="display=block; margin:auto"/>

To edit a Markdown cell, you can double-click the cell into edit mode. If you finished editing, you can "execute" it (remember the shortcut or button) to render the Markdown text.

<img src="Lesson 0/assets/markdown_edit.png" alt="Edit Markdown cell" width="50%" style="display=block; margin:auto"/>

By the way, for any button you are interested in, hover your cursor over it to see a description and the corresponding shortcut (if any). Furthermore, you can change the cell type (code, markdown, or raw text) using the drop-down menu in the toolbar.

<img src="Lesson 0/assets/toolbar_widgets.png" alt="Toolbar widgets" width="50%" style="display=block; margin:auto"/>

When selecting a cell, its upper right corner appears some small widgets. Each corresponds to a cell operation listed below.

| Widget                                                        | Description                          | Default Shortcut                                 |
|---------------------------------------------------------------|--------------------------------------|--------------------------------------------------|
| ![Duplicated cell](Lesson%200/assets/cell_duplicate.png)      | Duplicate the current cell           | None                                             |
| ![Move cell up](Lesson%200/assets/cell_move_up.png)           | Move the current cell up             | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Up</kbd>   |
| ![Move cell down](Lesson%200/assets/cell_move_down.png)       | Move the current cell down           | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Down</kbd> |
| ![Insert cell above](Lesson%200/assets/cell_insert_above.png) | Insert a cell above the current cell | <kbd>A</kbd>                                     |
| ![Insert cell below](Lesson%200/assets/cell_insert_below.png) | Insert a cell below the current cell | <kbd>B</kbd>                                     |
| ![Delete cell](Lesson%200/assets/cell_delete.png)             | Delete the current cell              | <kbd>D</kbd>, <kbd>D</kbd> (double press)        |

Besides keyboard shortcuts or buttons, you can also drag and drop the left side of a cell to reorder them. Furthermore, click the left side of cells while pressing <kbd>Shift</kbd> to select multiple cells, and then you can move them together.

### Menu Bar

Now let's take a closer look at the menu bar. The menu bar provides full control over the interface and notebooks. Here are some key features you should know before you start using JupyterLab.

The File menu contains actions for opening and saving notebooks, as well as for creating new notebooks. We can even export our notebook to a variety of formats. Here are some important shortcuts and functionalities:
- <kbd>Ctrl</kbd>+<kbd>S</kbd> is used to save your notebook, although you can enable auto-save in settings.
- <kbd>Alt</kbd>+<kbd>W</kbd> is used to close the current notebook, since <kbd>Ctrl</kbd>+<kbd>W</kbd> is already used on browser to close the current tab.
- The submenu "Save and Export Notebook As" allows you to save your notebook in various formats, including HTML, PDF, and Markdown.
- To create a new notebook, expand the "New" submenu and select "Notebook".

<img src="Lesson 0/assets/menu_file.png" alt="File menu" width="50%" style="display=block; margin:auto"/>

The Edit menu contains actions for editing notebooks, including cut, copy, paste, and undo/redo. Here are some important shortcuts and functionalities:
- Like many text editors, <kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> are used to undo and redo actions inside a cell.
- Correspondingly, those shortcuts without <kbd>Ctrl</kbd> are used for cell operations. For example:
    - <kbd>Z</kbd> is used to undo the last cell operation.
    - <kbd>Shift</kbd>+<kbd>Z</kbd> is used to redo the last reverted cell operation.
    - <kbd>X</kbd>, <kbd>C</kbd>, and <kbd>V</kbd> are used to cut, copy, and paste cells.

<img src="Lesson 0/assets/menu_edit.png" alt="Edit menu" width="50%" style="display=block; margin:auto"/>

The Run menu contains actions for running and debugging notebooks, including running all cells, running a cell, and restarting the kernel. In most cases, you only need to remember that <kbd>Shift</kbd>+<kbd>Enter</kbd> is used to run a cell. If you want to render all Markdown cells or run all cells without restarting the kernel, you need to access it in this menu.

<img src="Lesson 0/assets/menu_run.png" alt="Run menu" width="50%" style="display=block; margin:auto"/>

The Kernel menu contains actions for managing kernels, including restarting, changing, and shutting down the kernel. For now, you can consider the kernel as the background process that runs your code and renders your Markdown cells. If you encounter any issues while running your code, you can try to restart the kernel, clear the output, and run the cell again. You can find the corresponding options in this menu.

<img src="Lesson 0/assets/menu_kernel.png" alt="Kernel menu" width="50%" style="display=block; margin:auto"/>

## About Jupyter Notebook

Some of you may hear about Jupyter Notebook, which is also a web-based interactive development environment. Before JupyterLab was released, Jupyter Notebook was the default interface for Jupyter. Now it is no longer recommended to use Jupyter Notebook, since the latest version of Jupyter Notebook is based on JupyterLab, which may eventually be merged into JupyterLab.

<img src="Lesson 0/assets/jupyter_notebook_interface.png" alt="Jupyter Notebook interface" width="50%" style="display=block; margin:auto"/>

## Other IDEs

There are many other IDEs for Python, such as [PyCharm](https://www.jetbrains.com/pycharm/), [Visual Studio Code](https://code.visualstudio.com/), and [Spyder](https://www.spyder-ide.org/). Each of them is designed for different purposes, and you can choose the one that best suits your needs.
