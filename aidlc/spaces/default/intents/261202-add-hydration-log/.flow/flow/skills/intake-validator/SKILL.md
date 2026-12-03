---
name: intake-validator
description: AIDLC lite, Understand stage, validator of the intake node. Runs in a new agent context, reads only intake.md, its template, and the rules, and writes the verdict file.
---

# Validator: Intake

Validates `inception/understand/intake.md`. You did not write it. Read only the files in `allowedFiles`.

Ported from `packages/local-factory/skills/aidlc/validators/idea.md` (I1 to I6). The source document is not in `allowedFiles`, so I1 and I4 check the document against itself; the clarify node and the product owner's sign-off check it against the BRD.

First run `rules/document-structure.md` (D1 to D7) with the template `skills/intake/templates/intake.md`. Then run these checks. Write the verdict as `rules/verdict.md` says.

## Checks

**I1 — The team's words.** `## Source` names the kind (BRD or idea) and a path under `inception/understand/`. It is one to three sentences. Fail if it holds a requirement table, a user story, or a design.

**I2 — Validation covers the basics.** `## Validation` is a checklist of 1 to 12 items, with an item for each of: the customer, the problem and its cost, the evidence, a success metric, and the scope. Fail for each one missing.

**I3 — Every open item says what is missing.** Each `- [ ]` item names what the clarify node must find. Fail for an open item with no text after it.

**I4 — Solid means sourced.** Each `- [x]` item has a source tag (`[brd:<section>]`, `[doc:<path>]`, `[knowledge:<path>]`). Each `[brd:<section>]` names a heading that `## Sections Of The Source` lists. Fail for each item with no tag or with an unknown section.

**I5 — Sections are listed.** For a BRD, `## Sections Of The Source` lists at least one heading. For an idea, it has the line "The idea has no headings.". Fail otherwise.

**I6 — Not requirements.** The document has no requirement ids (`FR-`, `NFR-`), no user stories, and no technical design. Fail if it does.
