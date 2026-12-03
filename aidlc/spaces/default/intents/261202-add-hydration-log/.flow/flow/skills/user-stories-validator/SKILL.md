---
name: user-stories-validator
description: AIDLC lite, Understand stage, validator of the user-stories node. Runs in a new agent context, reads only user-stories.md, its template, and the rules, and writes the verdict file.
---

# Validator: User stories

Validates `inception/understand/user-stories.md`. You did not write it. Read only the files in `allowedFiles`.

Ported from `packages/local-factory/skills/aidlc/validators/prd.md` (P4, P5, P6, P10) and AIDLC 2.5 `core/templates/user-stories.md` ("Coverage Check"). The `requirements-have-stories` hook already checked that each Must and Should FR is named in this document.

First run `rules/document-structure.md` (D1 to D7) with the template `skills/user-stories/templates/user-stories.md`. Then run these checks. Write the verdict as `rules/verdict.md` says.

## Checks

**U1 — Story parts.** Count the `### US-N:` stories. For each story, it has an `**As a**`, `**I want to**`, and `**So that**` line, an `**Acceptance criteria:**` checklist with at least one item, a `**Traces to:**` line with at least one FR or NFR id, and a `**Priority:**` of Must, Should, or Could. Fail for each missing part, and name the story.

**U2 — Ids.** The story ids are US-1, US-2, ... with no gap and no repeat, in order. Fail for each break.

**U3 — Index matches the stories.** `## Story Index` has one row for each story, with the same id, title, priority, and requirements. Fail for each difference.

**U4 — Testable acceptance criteria.** Each criterion is a condition that someone can observe and check: a state, a number, a message, a time. Fail for criteria such as "works well", "is fast", or "is easy", and name them.

**U5 — No vague quantifiers.** Search for "a lot", "many", "most", "significant", "several", "huge", "often". Fail for each one that is not replaced by a number or a placeholder.

**U6 — Coverage is honest.** Each FR id in `## Coverage Check` is in at least one story's `**Traces to:**` line, or reads `**UNCOVERED — <why>**`. Each FR that a story traces to is in the coverage table when its priority is Must or Should. Fail for each mismatch.

**U7 — Count.** There are 1 to 25 stories. Fail outside this range. Report the count and the scope that the stories give.
