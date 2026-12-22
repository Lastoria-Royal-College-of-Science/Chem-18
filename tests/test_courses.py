"""Run the course sources with fresh kernels and isolated lesson files."""

import shutil
import tempfile
import unittest
from pathlib import Path

import nbformat
import numpy as np
from nbclient import NotebookClient

ROOT = Path(__file__).resolve().parents[1]
COURSE = ROOT / "course"

# The English and Chinese examples share IDs but have different cell positions.
ERROR_LESSONS = {
    "Lesson 1-extra 1/More about Python Programming.ipynb",
    "L10n/Chinese/第1课-额外内容/Python编程进阶.ipynb",
}
EXAMPLES = {
    "739a088789345b00": "ZeroDivisionError",
    "e22a53cdb9d2a05d": "IndexError",
    "7cb0416414117a15": "TypeError",
    "763f1ba90cc254d7": "ValueError",
    "9c6d47a372d71876": "NameError",
    "f05863986827e5c6": "AttributeError",
    "bf8b6f17fafc5e8d": "ModuleNotFoundError",
    "da4edb0fb356e381": "FileNotFoundError",
    "b649db4a6772e676": "SyntaxError",
}


def check_execution(path, cells):
    expected = EXAMPLES.copy() if path in ERROR_LESSONS else {}
    failures = []
    for index, cell in enumerate(cells, 1):
        if cell.cell_type != "code" or not cell.source.strip():
            continue
        label = f"cell {index} ({cell.id})"
        if cell.execution_count is None:
            failures.append(f"{label}: not executed")
        wanted = expected.pop(cell.id, None)
        errors = [o for o in cell.outputs if o.output_type == "error"]
        if [e.ename for e in errors] != ([wanted] if wanted else []):
            actual = "; ".join(f"{e.ename}: {e.evalue}" for e in errors)
            failures.append(
                f"{label}: expected {wanted or 'success'}, got {actual or 'success'}"
            )
        for output in cell.outputs:
            if output.get("name") == "stderr" and "SyntaxWarning:" in output.text:
                failures.append(f"{label}: {output.text}")
    for cell_id, name in expected.items():
        failures.append(f"missing example {cell_id} ({name})")
    if failures:
        raise AssertionError(path + "\n" + "\n".join(failures))


class ExceptionPolicyTests(unittest.TestCase):
    def setUp(self):
        self.path = sorted(ERROR_LESSONS)[0]
        self.examples = [
            nbformat.v4.new_code_cell(
                "example", id=cell_id, execution_count=i,
                outputs=[nbformat.v4.new_output("error", ename=name, evalue="test")],
            )
            for i, (cell_id, name) in enumerate(EXAMPLES.items(), 1)
        ]

    def test_wrong_lesson_or_cell(self):
        with self.assertRaisesRegex(AssertionError, "expected success"):
            check_execution("another.ipynb", self.examples)
        self.examples[0].id = "another-cell"
        with self.assertRaisesRegex(AssertionError, "expected success"):
            check_execution(self.path, self.examples)

    def test_wrong_or_missing_error(self):
        self.examples[0].outputs[0].ename = "RuntimeError"
        with self.assertRaisesRegex(AssertionError, "got RuntimeError"):
            check_execution(self.path, self.examples)
        self.examples[0].outputs.clear()
        with self.assertRaisesRegex(AssertionError, "got success"):
            check_execution(self.path, self.examples)
        with self.assertRaisesRegex(AssertionError, "missing example"):
            check_execution(self.path, self.examples[1:])


class CourseTests(unittest.TestCase):
    def test_notebooks(self):
        paths = sorted([*COURSE.glob("Lesson */*.ipynb"), *COURSE.glob("L10n/*/*/*.ipynb")])
        names = {p.relative_to(COURSE).as_posix() for p in paths}
        self.assertEqual(ERROR_LESSONS - names, set())
        build = ROOT / "_build"
        build.mkdir(exist_ok=True)
        executed = total = 0
        for path in paths:
            name = path.relative_to(COURSE).as_posix()
            with self.subTest(notebook=name):
                notebook = nbformat.read(path, as_version=nbformat.NO_CONVERT)
                nbformat.validate(notebook)
                code = [
                    c for c in notebook.cells
                    if c.cell_type == "code" and c.source.strip()
                ]
                if not code:
                    self.assertNotIn(name, ERROR_LESSONS)
                    continue
                executed += 1
                total += len(code)
                print(f"{name}: {len(code)} cells", flush=True)
                with tempfile.TemporaryDirectory(dir=build) as tmp:
                    lesson = Path(tmp) / "lesson"
                    shutil.copytree(
                        path.parent,
                        lesson,
                        ignore=shutil.ignore_patterns(
                            "output", ".ipynb_checkpoints", "__pycache__",
                        ),
                    )
                    for cell in code:
                        cell.outputs = []
                        cell.execution_count = None
                    # Collect errors so the remaining examples still run. Check every
                    # result below, including examples that unexpectedly succeed.
                    NotebookClient(
                        notebook, kernel_name="python3", timeout=120, allow_errors=True,
                    ).execute(cwd=str(lesson))
                    check_execution(name, notebook.cells)
                    self.check_outputs(path.parent.name, lesson, code)
        print(f"{len(paths)} notebooks, {executed} with code, {total} cells")

    def check_outputs(self, lesson, directory, code):
        mime_types = {
            mime for cell in code for output in cell.outputs
            for mime in output.get("data", {})
        }
        if lesson in {"Lesson 0", "第0课", "Lesson 4", "第4课", "Lesson A1"}:
            self.assertIn("application/vnd.jupyter.widget-view+json", mime_types)
        if lesson in {"Lesson 0", "第0课", "Lesson 3", "第3课", "Lesson 4", "第4课"}:
            self.assertIn("image/png", mime_types)
        if lesson in {"Lesson 3", "第3课"}:
            files = [
                "Naïve.png", "Naïve2.pdf", "arrhenius_semilog_and_linearized.png",
                "arrhenius_semilog_and_linearized.pdf",
            ]
        elif lesson in {"Lesson 4", "第4课"}:
            files = ["first_ionization_energy.pdf", "mass_spectrum.pdf"]
            expected = np.genfromtxt(
                directory / "assets" / "electron_affinity.csv",
                delimiter=",", skip_header=1, filling_values=0,
            )
            csv = directory / "output" / "electron_affinity_modified.csv"
            np.testing.assert_array_equal(np.loadtxt(csv, delimiter=","), expected)
        else:
            return
        for filename in files:
            path = directory / "output" / filename
            signature = b"%PDF-" if path.suffix == ".pdf" else b"\x89PNG\r\n\x1a\n"
            self.assertTrue(path.read_bytes().startswith(signature), filename)
