# Rule: Document structure

Every document validator of AIDLC lite runs these checks first, for each output that has a template. They are mechanical: follow the procedure exactly, and do not judge content here.

Ported from `packages/local-factory/skills/aidlc/validators/document.md` (D1 to D6). D7 is new for AIDLC lite (FR-11).

## Procedure

Use the output and its template. The instruction lists both in `allowedFiles`.

**D1 — Title.** The first line that is not blank is a `# ` heading. Fail if it is missing, or if it still holds a `<placeholder>` from the template.

**D2 — Headings.**
1. List the template's `## ` headings, in order, from the template body (after its frontmatter). Skip lines inside code fences (between two lines that start with three backticks).
2. List the document's `## ` headings, in order, the same way.
3. Write both lists in your evidence, numbered.
4. Pass only when the lists are the same length and each pair has exactly the same text. Report the first pair that differs, and any heading that is extra or missing.

**D3 — No guidance left.** Search the document for `<!-- guidance`. Fail for each match, with its section.

**D4 — No unwritten sections.** Search the document for `[TODO: write section`. Fail for each match. Then, for each `## ` section, make sure that it has at least one line of content that is not blank. Fail for each empty section. A section that does not apply says so in one line, such as "None." or "Not applicable: greenfield.". That line is content.

**D5 — Placeholders.** List each `[TODO: ...]` and each `[X...]`-style placeholder (such as `[N customers per week]`), with its section. This check does not fail; the content checks decide if a placeholder is allowed. Put the count and the list in the evidence.

**D6 — Template placeholders.** Search for `<feature name>`, `<owner>/<repo>`, `<intent title>`, and any other `<...>` text copied from the template outside code fences. Fail for each match.

**D7 — Practices line.** The lines before the first `## ` heading include one line that starts `**Practices followed:**` and names at least one `memory/` file, or says `none in this space`. Fail if it is missing or empty. (The `practices-followed` hook checks the same line; D7 also checks its place.)

Report D1 to D7 as their own checks in the verdict, then the validator's content checks.
