---
name: clarify-validator
description: AIDLC lite, Understand stage, validator of the clarify node. Runs in a new agent context, reads only clarifications.md, its template, and the rules, and writes the verdict file.
---

# Validator: Clarifications

Validates `inception/understand/clarifications.md`. You did not write it. Read only the files in `allowedFiles`.

Ported from the `aidlc-clarification` skill (commit `2eee9a5`) and `packages/local-factory/skills/aidlc/validators/prd.md` (P11 and P12, "a record, not a rewrite").

First run `rules/document-structure.md` (D1 to D7) with the template `skills/clarify/templates/clarifications.md`. Then run these checks. Write the verdict as `rules/verdict.md` says.

## Checks

**C1 — Each question is a record.** Each row of the questions table has a question id (`q-1`), the question, an answer, and who answered it. Fail for a row with no answer or no person. An answer that is a polished restatement and not the person's words fails.

**C2 — Questions are needed.** No question asks for something that the same document says a file answered. Fail for each duplicate, and name it.

**C3 — Contradictions are settled.** Each contradiction quotes two statements with their sources and names the answer that settled it. Fail for a contradiction with no answer.

**C4 — Defaults are concrete and confirmed.** Each default under `## Defaults Confirmed` gives a number or an exact behaviour, and names the answer that confirmed it. Fail for a default such as "fast" with no number, or a default with no answer.

**C5 — Assumptions are labelled.** Each assumption has an id (`AS-1`) and a reason. Fail for each one with no reason.

**C6 — Nothing open is hidden.** Each item under `## Open Items` has a decision. Fail for an open item with no decision. If `## Questions And Answers` says that no question was needed, it says why; fail if it does not.

**C7 — No requirements yet.** The document has no requirement ids (`FR-`, `NFR-`) and no user stories. Fail if it does.
