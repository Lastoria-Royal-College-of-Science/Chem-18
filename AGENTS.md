# AGENTS.md

## Scope

These instructions apply throughout Chem-18. See `CONTRIBUTING.md` for setup, editing procedures, and checks.

## Teaching intent

- Preserve the progression from a question to an experiment to its explanation. A worked solution in `course/` belongs in the source even when students receive an empty cell. Never clear source code to fix an exercise ZIP.
- Treat blank cells, repeated examples, and deliberate errors as potential teaching devices. Read the surrounding explanation before changing them. If a dependency update changes an example’s behavior, investigate the mismatch before changing the expected exception. Never broaden an exception allowance just to pass a test.
- Keep the conversational voice of each language. Check the counterpart when correcting a scientific example, but leave differences in pacing, wording, and translation progress alone unless the task calls for aligning them.
- Keep routine student instructions as simple as the first launch. Students should be able to start and return to the course with the same command, without learning the repository’s development or CI tooling.

## Publication decisions

- Treat website inclusion, release readiness, and regression coverage as independent decisions. A `.unfinished` marker withholds a lesson from the exercise ZIP. It is no reason to drop the lesson from tests or change website navigation.
- Preserve the comments in `site/myst.yml`. Commented lesson entries reserve their intended place in the syllabus. Do not remove, enable, or reorder them during cleanup or regenerate the table of contents from the directory tree.
- Keep Lesson 0 runnable end to end in both languages. Students use the first plot to check their installation before attempting any exercises. When changing publication logic, verify that this example still runs from the extracted course folder.
- For a rendering or packaging defect, trace it to the lesson or the relevant transformation. Fix it there and check the affected output. Keep MyST in charge of its build cache.

## Maintaining these instructions

Record a convention here only when it changes a future decision and the existing documentation, configuration, or tests leave the intent unclear.
