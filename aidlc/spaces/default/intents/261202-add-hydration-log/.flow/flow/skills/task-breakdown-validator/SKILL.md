---
name: task-breakdown-validator
description: AIDLC lite, Design stage, validator of the task-breakdown node. Runs in a new agent context, reads only the task index, the task files, their templates, and the rules, and writes the verdict file.
---

# Validator: Task breakdown

Validates `inception/design/tasks/README.md` and each task file `inception/design/tasks/<key>.md`. You did not write them. Read only the files in `allowedFiles`.

Moved from `packages/local-factory/skills/aidlc/validators/tasks.md`. B1 and B2 compared the tasks with the tech plan, which this validator cannot read: the `requirements-have-tasks` and `stories-have-tasks` hooks check the trace, and the engineering lead checks the graph against the design at the sign-off.

First run `rules/document-structure.md` (D1 to D7) on `tasks/README.md`, with the template `skills/task-breakdown/templates/tasks-readme.md`. Then run `rules/task-file.md` on each task file, and report each task's checks with the key in the id (`A-1:S3`). Then run these checks. Write the verdict as `rules/verdict.md` says.

## Checks

**B3 — Blockers exist.** Each key in a task's `blocked_by` is the key of a task file. Fail for each unknown key.

**B4 — No cycles.** List the edges `X → Y` for each `X` in `Y.blocked_by`. Make a list of the tasks with no blockers. Remove them and their edges. Repeat until no task with no blockers is left. If tasks remain, they are in a cycle: fail, and list them with their edges. Fail if no task is ready to start.

**B5 — Index matches the files.** The Status table has one row for each task file and no other row, and each row's key, title, epic, blockers, points, and verifier are the same as the task's Task Record. Fail for each difference, and say that the file is right.

**B6 — Ready To Start.** It lists exactly the tasks with an empty `blocked_by`. Fail for a task missing or extra.

**B7 — Epics.** `## Epics` has one fenced `json` array. Each item has exactly `key` (`^[A-Z]{1,3}$`), `title` (1 to 80 characters), and `goal` (1 to 1,000 characters). Each task's `epic` is an epic key, and each epic has at least one task. There are at most 26 epics and at most 60 tasks. Fail for each break.

**B8 — No review or QA tasks.** No task is only "review", "QA", or "write tests". Fail for each one.

**B9 — One repository.** Each task with a repository names the same one, unless `## Needs A Human` or the Context of the task says why not. Fail for each mismatch.

**B10 — Walking skeleton.** When a task is titled `... walking skeleton ...`, its key is A-1, and every other task of epic A is blocked by A-1, directly or through another task. Fail for each break.

**B11 — Ship task.** When an epic is titled Ship, it has one task, titled `[Ship] ...`, and every task that is not in it blocks it, directly or through another task. Its steps never deploy, release, merge, or change CI. Fail for each break.

**B12 — Needs a human.** `## Needs A Human` has `### Setup Steps` and `### Tasks For A Person`, each a list or "None.". Each task whose `verifier` is not `python-unit-tests`, or whose `repository` is `null`, is listed under `### Tasks For A Person`. `### Setup Steps` lists "Add CI that runs the tests on each pull request", or the index says that the design states the code repository has CI (#56). Fail for each break.

**B13 — Examples are valid inputs (#49).** For each example input that a task gives for an operation (a route's example body, a sample call, a test input), the task states the operation's domain, and the example is inside it: `acosh` with `{"a": 0.5}` fails, because `acosh` needs `a >= 1`. When any task has a test that sends every route's example (a route-wide test), each task that adds a route names that test in its `## Constraints`. Fail for each example with no domain, outside its domain, or each route task with no such constraint.

**B14 — Each task stands alone (#52).** A task's steps, acceptance criteria, constraints, and Task Record hold the values Codebot needs (names, numbers and units, formulas, messages, queries), not a pointer to the design, the requirements, the tech plan, or another task ("design §9", "see the design", "as described above in the PRD"). The `self-contained-tasks` hook catches the usual phrases; fail for any other pointer it missed. `## Design References` may name the design.
