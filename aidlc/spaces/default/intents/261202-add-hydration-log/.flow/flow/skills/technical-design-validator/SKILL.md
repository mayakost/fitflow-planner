---
name: technical-design-validator
description: AIDLC lite, Design stage, validator of the technical-design node. Runs in a new agent context, reads only design.md, its template, and the rules, and writes the verdict file.
---

# Validator: Technical design

Validates `inception/design/design.md`. You did not write it. Read only the files in `allowedFiles`.

Moved from `packages/local-factory/skills/aidlc/validators/tech-plan.md`. The check ids T4, T7, T8, T9, T10, and T13 keep their meaning. T1 to T3, T5, T6, T11, and T14 compared the plan with the PRD or the code, which this validator cannot read: the `design-covers-requirements` hook checks the coverage of each Must and Should requirement, and the architect checks the paths and the flows at the sign-off.

First run `rules/document-structure.md` (D1 to D7) with the template `skills/technical-design/templates/design.md`. Then run these checks, with `rules/source-tags.md`. Write the verdict as `rules/verdict.md` says.

## Checks

**T4 — Measurable.** Each OPS row in §12, and each NFR that §11 or §14 restates, has a number or `[TODO: set target]`. Fail for "fast", "scalable", "robust", or "secure" with no number.

**T7 — Failure paths.** §7.3 has at least one diagram of a failure, and §11 has a test for each failure path in §7.3. Fail for each failure path with no test.

**T8 — ADRs give something up.** Each ADR in §10 has Status, Requirements affected, Context, Decision, Alternatives considered (each with why it lost), Consequences with at least one cost, and Reversibility. Fail for each missing part.

**T9 — No code.** The design holds no implementation code. Schemas, signatures, request and response shapes, configuration keys, and diagrams are allowed. Fail for each function body or code block that is implementation.

**T10 — Unit graph.** Use §13.
1. List every unit id, with its dependencies, as edges `X → Y` (X blocks Y).
2. Fail for a repeated id, an id that does not match `<letters>-<number>` (such as `A-1`), or an id whose letters are not its workstream's letter.
3. Fail for a dependency on an id that is not in the list.
4. Find cycles: list the units with no dependencies. Remove them and their edges. Repeat until no unit with no dependencies is left. If units remain, they are in a cycle: fail, and list them with their edges.
5. Fail if no unit has zero dependencies.
6. Each unit has a size S, M, or L, and names a requirement id. Fail for each one that does not.

**T13 — Operations.** §12 starts with a yaml block with exactly the keys `telemetry_standard`, `metrics_backend`, `alarm_target`, `dashboard_target`, `source`, and `confirmed`. Each OPS row is named by a unit in §13. Fail for each break.

**T15 — Walking skeleton and ship.** When §1 says greenfield, or the scope is `mvp` or `enterprise`, unit A-1 is the walking skeleton, and every other unit of workstream A depends on it directly or through another unit. Unless the scope is `bugfix`, the last workstream is Ship with one unit that depends on every other unit, or on units that do. Fail for each break.

**T16 — No protected path in a unit.** No unit in §13 builds or changes `.github/`, `.kiro/`, `.amazonq/`, `.mcp.json`, `mise.toml`, `.mise.toml`, `.mise/`, `.config/`, `pyproject.toml`, `pytest.ini`, `setup.cfg`, or `tox.ini`. Such work is under `### Done by a person`. Fail for each unit that names one (#31).

**T17 — Coverage is complete inside the design.** Each TP id of §2 and each OPS id of §12 is a row of §14 with a design section and a unit, or reads `**UNCOVERED — <why>**`. Each unit that §14 names exists in §13. Fail for each break.

**T18 — Assumptions.** Each TP or OPS row tagged `[assumption]` is listed under `### Assumptions` in §2. Fail for each one not listed.

**T19 — CI (#56).** `### Done by a person` in §13 lists "Add CI that runs the tests on each pull request", or §13 says that the code repository has CI that runs the tests on each pull request, with a source tag. Fail when neither.
