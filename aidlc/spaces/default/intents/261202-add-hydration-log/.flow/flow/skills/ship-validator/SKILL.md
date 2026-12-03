---
name: ship-validator
description: AIDLC lite, Ship stage, validator of the ship node. Runs in a new agent context, reads only ship.md, its template, and the rules, and writes the verdict file.
---

# Validator: Ship

Validates `operation/ship/ship.md`. You did not write it. Read only the files in `allowedFiles`. Write the verdict as `rules/verdict.md` says.

## Checks

**SH1 — Placeholder.** `## Release` has the exact line "Release is done by the team's CI/CD." (FR-16). Fail if it does not.

**SH2 — No release here.** The document does not say that an agent deployed, released, or merged anything. Fail for each such claim.

**SH3 — Pull requests.** `## Pull Requests` has one line for each pull request, as `- <task key>: <URL>`, or "None yet.". Fail for any other line.

**SH4 — Practices line.** The lines before the first `## ` heading have a `**Practices followed:**` line. Fail if it is missing.
