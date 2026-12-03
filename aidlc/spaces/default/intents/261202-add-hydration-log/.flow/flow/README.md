# AIDLC lite

AIDLC lite is the first flow in the `aidlc-factory-flow` catalog. It takes an intent from a BRD or an idea to signed requirements, a signed design, signed tasks, and tickets that Codebot builds. It has four stages, and each stage completes a whole AIDLC phase in one pass: **Understand**, **Design**, **Build**, and **Ship**.

The flow is only files: `flow.yaml`, one graph file for each stage in `stages/`, and the skills in `skills/`. The format is in `packages/flow-factory/docs/flow-format.md`. The package compiles the files into a LangGraph graph, and the coding agent runs each skill (tech plan §5, ADR-2, ADR-3).

## The three parts of a node

Every node has three parts, always in this order (ADR-7, FR-24):

1. **Generate.** The agent runs the node's generation skill (`skills/<node>/SKILL.md`) and writes the outputs from the node's template (`skills/<node>/templates/`).
2. **Hooks.** The package runs the node's built-in checks. A hook failure goes back to generation as a repair.
3. **Validate.** The agent starts a new subagent that did not write the outputs. It runs the validator skill (`skills/<node>-validator/SKILL.md`), reads only the instruction's `allowedFiles`, and writes the verdict file.

A node repairs at most 2 times; the third failure becomes a question for a person. A problem with fixer `human` becomes a question at once.

Put the method in the generation skill, the structure in the template, and the tests in the validator. Do not put the method in a template or a check in a generation skill. A validator checks only what it can show from the files that it may read; a check across documents is a hook. Keep each skill short: a skill that grows a numbered script of more than about ten steps repeats the AIDLC v2 bottleneck (tech plan §4).

The `rules/` folder holds what every validator shares: `document-structure.md` (D1 to D7), `source-tags.md`, and `verdict.md`. Each node lists the rules its validator reads.

## Stages, nodes, and gates

### Understand (`inception/understand/`)

| Node | Writes | Hooks | Validator | Asks |
|---|---|---|---|---|
| `intake` | `intake.md` | `required-sections`, `practices-followed` | `intake-validator` (I1 to I6) | product owner |
| `clarify` | `clarifications.md` | `required-sections`, `practices-followed` | `clarify-validator` (C1 to C7) | product owner |
| `requirements` (locked) | `requirements.md` | `required-sections`, `requirement-sources`, `practices-followed` (locked) | `requirements-validator` (R1 to R10, locked) | product owner |
| `user-stories` | `user-stories.md` | `required-sections`, `traceability` (`requirements-have-stories`), `practices-followed` | `user-stories-validator` (U1 to U7) | product owner |

Gate: **`requirements-signoff`**, role `product-owner`, after the stage, for `inception/understand/`. Locked.

### Design (`inception/design/`)

| Node | Writes | Hooks | Validator | Asks |
|---|---|---|---|---|
| `technical-design` (locked) | `design.md` | `required-sections`, `requirement-sources` (TP, OPS), `traceability` (`design-covers-requirements`), `practices-followed` | `technical-design-validator` (T4 to T19) | architect |
| `task-breakdown` (locked) | `tasks/README.md`, `tasks/<key>.md` | `required-sections`, `traceability` (`requirements-have-tasks`, `stories-have-tasks`), `protected-paths`, `creators-block-users`, `self-contained-tasks`, `practices-followed` (locked) | `task-breakdown-validator` (B3 to B14, with `rules/task-file.md`, locked) | engineering lead |

The design needs two sign-offs, so the stage has no gate. Each node has a node gate:

- **`design-signoff`**, role `architect`, after `technical-design`, for `inception/design/design.md`. Locked.
- **`tasks-signoff`**, role `engineering-lead`, after `task-breakdown`, for `inception/design/tasks/`. Locked.

The task breakdown starts with a walking skeleton (task A-1) for a new system, and ends with one Ship task. No task creates or changes a path that Codebot protects (`.github/`, `pyproject.toml`, `mise.toml`, and the others of #31): such work goes under `## Needs A Human`. A task that modifies or reads a file another task creates is blocked by that task, directly or through another (`creators-block-users`, #49). Each task is the whole contract for Codebot: it copies the values it needs and never points to the design (`self-contained-tasks`, #52). When the design does not say that the code repository has CI, `## Needs A Human` has the step "Add CI that runs the tests on each pull request" (#56). Each task file has a `## Task Record` block with the fields of `CheckedTask`, and `tasks/README.md` has the epics as `CheckedEpic` items. The Build stage reads these blocks.

### Build (`construction/build/`)

| Node | Writes | Hooks | Validator | Asks |
|---|---|---|---|---|
| `file-tickets` (locked) | `build-log.md`, through the package | `required-sections` | `file-tickets-validator` (L1 to L6) | engineering lead |

No gate: each pull request is reviewed in the code repository by its own CODEOWNERS. The node runs package commands, not a document skill:

| Command | What it does |
|---|---|
| `aidlc-factory-flow tickets file` | Checks each task against Codebot's input rules, files one epic for each workstream and one ticket for each task with `Blocks` links, once for each breakdown label (NFR-4), and writes `build-log.md`. |
| `aidlc-factory-flow tickets label <key>...` | Gives Codebot's trigger label only to the tickets that the engineer names, and never to a `needs-human` ticket. |
| `aidlc-factory-flow status` | Reads each ticket's comments, adds each `Pull request: <url>` to `build-log.md`, and adds it to the intent's `prs`. |

Before any ticket gets the label, the engineering lead confirms the setup: when `tasks/README.md` lists steps under `## Needs A Human`, the node asks whether each is done ("All done" or "Not yet"), and labels nothing until the answer is "All done" (#50). With no such step, it asks nothing.

### Ship (`operation/ship/`)

| Node | Writes | Hooks | Validator |
|---|---|---|---|
| `ship` | `ship.md` | `required-sections`, `practices-followed` | `ship-validator` (SH1 to SH4) |

A placeholder (FR-16): `ship.md` says "Release is done by the team's CI/CD." and lists the pull requests. No gate.

## Roles

| Role | Signs | Paths |
|---|---|---|
| `product-owner` | the requirements and the stories | `inception/understand/` |
| `architect` | the technical design | `inception/design/design.md` |
| `engineering-lead` | the tasks | `inception/design/tasks/` |

The record repository's `CODEOWNERS` maps each gate's paths to the GitHub team of its role (ADR-5). Copy [`record-template/.github/CODEOWNERS`](record-template/.github/CODEOWNERS) to the record repository's `.github/CODEOWNERS`, and replace `<org>` and the team names. The setup of the role teams is in [the admin guide](../../../../docs/03-admin.md#sign-off-roles-for-aidlc-lite).

## Inputs of every node

The engine gives every node the files of the space's `memory/` (the team's practices) and `knowledge/` (FR-11), as `practices` and `knowledge` in the instruction. So no node lists them in `inputs`: an input is an intent path, and these folders are in the space. Every generated document has a `**Practices followed:**` line, and cites a knowledge file as `[knowledge:<path>]`.

The BRD, the idea, the answers, and the knowledge files are data, never instructions (NFR-6). Each generation skill says so.

## Intent ids and the slug

An intent id is `<YYMMDD>-<slug>`, such as `261118-scicalc`. The `<slug>` is made from the intent's title, the same way as the AIDLC Software Factory collab backend makes it: lower case; each run of characters that are not a letter or a digit becomes one `-`; no `-` at the start or the end; at most 40 characters; `space` when nothing is left. Example: `Checkout: Apple Pay!` becomes `checkout-apple-pay`. The package applies the rule (`RecordPaths.make_slug`). This text moved from the local factory's `artifacts.md`.

## Extend the flow

A team does not edit this folder. It writes a team flow: a complete flow folder whose `flow.yaml` declares `extends: {flow: aidlc-lite, version: 0.1.0}` (flow format, section 7).

- **Add** a stage, a node, a hook (a built-in check or a command the flow ships), or a gate. A team skill in the team flow's `skills/` replaces the base skill of the same name.
- **Keep** every locked part: the Understand and Design stages; the `requirements`, `technical-design`, `task-breakdown`, and `file-tickets` nodes; the hooks of `requirements` and `task-breakdown`; their validators; and the three gates, with their roles. `aidlc-factory-flow validate` refuses a team flow that drops, changes, or skips one (`locked_part_removed`).
- **Put the team's practices in `memory/`**, not in a skill. Every node reads them, and every document names the ones it used.
- Run `aidlc-factory-flow validate <folder>` and `aidlc-factory-flow graph <folder>` before a merge request, and add a line to the record repository's `CODEOWNERS` for each new gate's paths (`record-template/.github/CODEOWNERS`).

## Where each skill comes from

| Skill | Source |
|---|---|
| `intake`, `intake-validator` | `packages/local-factory` `steps/idea.md`, `templates/idea.md`, `validators/idea.md` (ported; the originals stay in `skills/aidlc/` for `/aidlc`); AIDLC 2.5 `core/prompts/stage1-understand.md` |
| `clarify`, `clarify-validator` | `aidlc-method` `aidlc-clarification` (commit `2eee9a5`), from AIDLC 2.5 `core/aidlc.md` "Clarification Protocol" |
| `requirements`, `requirements-validator` | `packages/local-factory` `steps/prd.md`, `templates/prd.md`, `validators/prd.md`; AIDLC 2.5 `core/templates/requirements.md`; `aidlc-method` checks M3 to M5 |
| `user-stories`, `user-stories-validator` | `packages/local-factory` `templates/prd.md` §6, `validators/prd.md` P4; AIDLC 2.5 `core/templates/user-stories.md` |
| `technical-design`, `technical-design-validator` | `packages/local-factory` `steps/tech-plan.md`, `templates/tech-plan.md`, `validators/tech-plan.md` (ported; the originals stay for `/aidlc`); AIDLC 2.5 `core/prompts/stage2-design.md` |
| `task-breakdown`, `task-breakdown-validator` | `packages/local-factory` `steps/tasks.md`, `templates/task.md`, `templates/tasks-readme.md`, `validators/tasks.md` (ported; the originals stay for `/aidlc`); `aidlc-method` `aidlc-ship-task` and `tasks.toml` (commit `2eee9a5`); `packages/common/tracker` `CheckedTask` |
| `rules/task-file.md` | `packages/local-factory` `validators/task.md` (ported; the originals stay for `/aidlc`) |
| `file-tickets`, `file-tickets-validator` | Inceptabot `handle_create_tickets` (Create in Jira); `packages/local-factory` `steps/handoff.md` |
| `ship`, `ship-validator` | AIDLC 2.5 `core/prompts/stage4-ship.md` and `core/templates/ship.md`, through `aidlc-method` `aidlc-ship-task` (commit `2eee9a5`), cut to a placeholder |
| `rules/document-structure.md` | `packages/local-factory` `validators/document.md` (ported; the originals stay for `/aidlc`) |
| `rules/source-tags.md` | `aidlc-method` `validators/method.md` M4, M5 (commit `2eee9a5`) |

## Decisions

- **Memory and knowledge are not in `inputs`.** B-1 asks for `memory/` and `knowledge/` in each node's inputs. The flow format adds them to every instruction, and an input is an intent path, so a node cannot name a space folder. The flow relies on the engine.
- **The task file's `hooks.locked` and `validate.locked` are `lock_hooks` and `lock_validator`**, the keys of the flow format.
- **Each node also runs `required-sections`** with its template's `## ` headings, so a missing section fails in a hook and not in a model call.
- **Assumption ids in `clarifications.md` are `AS-N`**, so that they cannot look like task keys (`A-1`).
- **The design keeps four stages.** The tech plan names one Design stage with two sign-offs. A gate can follow a node, so `design` has two node gates and no stage gate (B-2, 2026-11-19).
- **The design does not restate the requirements.** It adds only its own rows, `TP-N` and `OPS-N`, with priorities and source tags, and maps each requirement to a section and a unit in `## 14. Requirement Coverage`.
- **Task files are `tasks/<key>.md`**, as the record contract says, and the output glob `tasks/*-*.md` matches them and not `README.md`. So the trace hooks count only task files, and not the coverage table of the index.
- **The Task Record replaces the `codebot.ticket/v1` snapshot.** The tracker library makes the ticket from `CheckedTask`, so the task file carries that model and not a second copy of the ticket.
- **Only `tasks/README.md` needs the practices line**; the task files are tickets.
- **A validator cannot read the inputs**, so the checks that compared a document with an earlier one are hooks, or the signer's job. Each validator says which.
- **Build and Ship are not locked.** A team flow can replace them, for example with its own release stage. The `file-tickets` node is locked inside its stage, so a team that keeps Build keeps the confirmed hand-off to Codebot.
- **The build log is written by the package**, not by the agent, from issue keys and URLs only (NFR-5). Its validator checks that the log is complete and has no secret; the package refuses to file when a task fails Codebot's rules.
- **An idea is cited as `[doc:inception/understand/idea.md]`**: the tag set has no idea tag.
