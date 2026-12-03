---
name: file-tickets-validator
description: AIDLC lite, Build stage, validator of the file-tickets node. Runs in a new agent context, reads only the build log, its template, and the rules, and writes the verdict file.
---

# Validator: Build log

Validates `construction/build/build-log.md`. You did not write it. Read only the files in `allowedFiles`.

The package files the tickets and writes this log, and it refuses to file when a task fails Codebot's input rules (FR-14). So this validator checks that the log is complete and safe to keep in the record. Write the verdict as `rules/verdict.md` says.

## Checks

**L1 — Header.** The first `# ` heading starts `Build log:`. The lines before the first `## ` heading have `**Breakdown label:**` with a value that matches `inceptabot-` and 12 lower-case hex characters, and `**Tasks:**` with a number. Fail for each break.

**L2 — One ticket line for each task.** The `## Tickets` table has exactly as many rows as `**Tasks:**` says. No task key and no ticket key repeats. Each task key matches `^[A-Z]{1,3}-[1-9][0-9]{0,2}$`. Fail for each break, and name the key.

**L3 — Every cell is filled.** Each row has a ticket link, a "Labelled for Codebot" value of `yes`, `no`, or `needs-human`, and a pull request URL or `—`. Fail for each row with an empty or other value.

**L4 — Pull requests only where labelled.** A row with a pull request URL has `yes`. A `needs-human` row has no pull request URL. Fail for each break.

**L5 — Epics.** The `## Epics` table has at least one row, and each row has a ticket link. Fail otherwise.

**L6 — No secret.** The log has no token, password, access key, `Authorization` header, or string that looks like one (a long run of random letters and digits that is not an issue key, a hex label, or part of a URL path). Fail for each one, and give its line, not its value (NFR-5).
