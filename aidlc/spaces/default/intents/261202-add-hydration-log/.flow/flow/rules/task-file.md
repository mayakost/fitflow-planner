# Rule: The task file and its Task Record

Each task file `inception/design/tasks/<key>.md` has a `## Task Record` with one fenced `json` block. The Build stage reads the block into `CheckedTask` (`packages/common/tracker/src/aidlc_factory_tracker/types/task_types.py`) and files it as a Codebot ticket. A block that passes these checks loads as a `CheckedTask`.

Moved from `packages/local-factory/skills/aidlc/validators/task.md`. The `codebot.ticket/v1` snapshot is gone: the tracker library makes the ticket from `CheckedTask` (`CodebotTicketAdapter`), so the task carries the fields of the task model. The check ids K and S keep their place; S checks now test `CheckedTask`.

Run `rules/document-structure.md` D1 to D6 first on each task file, with `skills/task-breakdown/templates/task.md`. (A task file has no practices line, so D7 does not apply; pass it with that evidence.)

## Task checks

**K1 — Key and file.** The file name is `<key>.md`, and the `# ` title starts with `<key>: `. The key matches `^[A-Z]{1,3}-[1-9][0-9]{0,2}$`. Fail for each break.

**K2 — Paths are canonical and allowed.** For each row of `## Files Affected`: the path is relative (no leading `/`), with no `.` or `..` part, no `.git` part, no backslash, no `//`, and no trailing `/`. The change is `create` or `modify`. No path is, or is under, `.github`, `.kiro`, `.amazonq`, `.mcp.json`, `mise.toml`, `.mise.toml`, `.mise`, `.config`, `pyproject.toml`, `pytest.ini`, `setup.cfg`, or `tox.ini` (#31), and no path ends in a file named `conftest.py`, `pytest.ini`, `pyproject.toml`, `mise.toml`, or `.mise.toml`, in any folder (#47). Fail for each break; a protected path has fixer `human`.

**K3 — Tests are listed.** Each test file named in `## Acceptance Criteria` is in `## Files Affected`. Fail for each one missing.

**K4 — Not a placeholder.** No `[TODO: verify]` in `## Files Affected` or in the Task Record. Fail for each one.

## Task Record checks

Read the fenced `json` block under `## Task Record`.

**S1 — JSON.** There is exactly one fenced `json` block, and it is valid JSON: matching braces and brackets, double-quoted keys and strings, no trailing commas, no comments. Fail with the first error and its line.

**S2 — Keys.** The object has exactly the keys `key`, `epic`, `title`, `story`, `points`, `workstream`, `blocked_by`, `repository`, `context`, `plan_section_heading`, `implements`, `steps`, `files_affected`, `acceptance_criteria`, `verifier`, `constraints`, and `out_of_scope`. Each `files_affected` item has exactly `path`, `change`, `notes`. Each criterion has exactly `criterion_id`, `requirement`, `expected_outcome`, `tests`. Each test has exactly `test_file`, `test_class`, `test_name`, `behaviour_verified`, `defect_caught`. Fail for each extra, missing, or wrong-type key.

**S3 — Values.** Fail for each value outside its limit:
- `key` matches `^[A-Z]{1,3}-[1-9][0-9]{0,2}$`, and `epic` is its letters (`^[A-Z]{1,3}$`).
- `points` is 1, 2, 3, 5, or 8 (a number, not a string).
- `title` and `plan_section_heading`: 1 to 200 characters. `story`, `workstream`, `test_name`, and `test_class`: 1 to 80 characters (`test_class` may be `null`). `context`: 1 to 2,000 characters. Each step, note, constraint, out-of-scope item, `behaviour_verified`, and `defect_caught`: 1 to 1,000 characters. `requirement` and `expected_outcome`: 1 to 4,000 characters.
- `blocked_by`: task keys, no repeat, not the task's own key.
- `repository`: `owner/name`, `bitbucket:workspace/repo_slug`, or `gitlab:namespace/project` (the namespace may be nested groups), or `null`.
- `implements`: at most 30 ids, each matching `^[A-Z]{1,5}-[0-9]{1,3}$` (no ranges).
- `steps`: 1 to 30. `files_affected`: 1 to 100. `acceptance_criteria`: 1 to 30, each `criterion_id` matching `^AC-[1-9][0-9]?$`, each with 1 to 100 tests. `constraints`: at least 1, and `constraints` with `out_of_scope` at most 30 items together.
- `verifier` matches `^[a-z0-9]+(-[a-z0-9]+)*$`.

**S4 — No placeholders.** No string is blank, or only `todo`, `tbd`, `changeme`, `<fill in>`, or `...` (in any case), and no string holds `<...>` text copied from the template. Fail for each one, with its key.

**S5 — Record matches the task.**
- `key` is the file's key. `title` is the title after `<key>: `.
- The paths of `files_affected` are exactly the paths of `## Files Affected`, with the same change.
- Each criterion's `criterion_id`, `requirement`, and `expected_outcome` match the criterion with the same id in `## Acceptance Criteria`, and no criterion is in one and not the other.
- Each test is one that `## Acceptance Criteria` names.
- `constraints` and `out_of_scope` hold the items of `## Constraints` and `## Out Of Scope`.
Fail for each mismatch.

**S6 — Codebot can build it.** Pass with the evidence "Codebot builds it" when `verifier` is `python-unit-tests` and `repository` is not `null`. Otherwise pass with the evidence "needs a human: <verifier or no repository>". This check never fails; the Build stage labels such a ticket `needs-human`.
