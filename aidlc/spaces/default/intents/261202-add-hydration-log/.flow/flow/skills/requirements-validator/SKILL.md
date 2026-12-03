---
name: requirements-validator
description: AIDLC lite, Understand stage, validator of the requirements node. Runs in a new agent context, reads only requirements.md, its template, and the rules, and writes the verdict file.
---

# Validator: Requirements

Validates `inception/understand/requirements.md`. You did not write it. Read only the files in `allowedFiles`.

Ported from `packages/local-factory/skills/aidlc/validators/prd.md` (P1, P5, P6, P7, P9), `validators/tech-plan.md` (T4), and the `aidlc-method` checks M3 to M5 (commit `2eee9a5`). The `requirement-sources` hook already checked the form of each tag; these checks judge the content.

First run `rules/document-structure.md` (D1 to D7) with the template `skills/requirements/templates/requirements.md`. Then run these checks, with `rules/source-tags.md`. Write the verdict as `rules/verdict.md` says.

## Checks

**R1 — One north star.** `## Scope And Context` has one `**North star:**` sentence that names one customer and one benefit or problem. Fail for more than one customer, or none.

**R2 — Scope and workspace.** `**Scope:**` is one of bugfix, feature, mvp, enterprise. `**Workspace:**` is greenfield or brownfield. A brownfield document has `### Existing System` with at least one `[workspace:<path>]` fact. When the instruction's `codeRepositories` lists a checkout that has code, the workspace is brownfield, and each `[workspace:<path>]` names a file or folder of the checkout (relative to the repository's root): open it to confirm. Fail for each break.

**R3 — Ids and priorities.** The FR ids are FR-1, FR-2, ... with no gap and no repeat, and the NFR ids the same. Each row has exactly one priority: Must, Should, or Could. Fail for each break.

**R4 — Testable.** Each functional requirement states one behaviour that a test can show: an input and an observable result, a state, a message, or a number. Fail for a requirement such as "works well", "is easy", or "supports X" with no behaviour, and name it.

**R5 — Measurable.** Each NFR gives a number or `[TODO: set target]`. Fail for "fast", "scalable", "robust", or "secure" with no number.

**R6 — No vague quantifiers.** Search the document for "a lot", "many", "most", "significant", "several", "huge", "often", "some customers". Fail for each one that is not replaced by a number or a placeholder.

**R7 — Assumptions are listed and honest.** Each row tagged `[assumption]` is listed by its id under `### Assumptions`. No Must row has `[assumption]` as its only tag. Fail for each break; a Must row on an assumption only has fixer `human`.

**R8 — Problem space.** No requirement names a framework, a database, a cloud service, or an architecture, unless its source tag is an answer or a constraint that fixes it. Fail for each one, with its row.

**R9 — No stories here.** The document has no user stories (`US-`). Fail if it does.

**R10 — Risks.** `## Risk Assessment` has at least one risk, and each risk has a likelihood, an impact (H, M, or L), and a mitigation. Fail for each break.
