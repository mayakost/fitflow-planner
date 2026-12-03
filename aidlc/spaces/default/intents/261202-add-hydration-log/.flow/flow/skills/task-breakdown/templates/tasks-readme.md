---
id: tasks
title: Task breakdown
file_name: inception/design/tasks/README.md
description: The signed design broken into tasks, one for each unit of its delivery plan, with the epics and what blocks what. The engineering lead signs it with the task files.
skill: skills/task-breakdown/SKILL.md
validator: skills/task-breakdown-validator/SKILL.md
---

# Tasks: <intent title>

**Design:** ../design.md · **Requirements:** ../../understand/requirements.md
**North star:** <one line from requirements.md>
**Practices followed:** <each memory/ file that you used, or "none in this space">

## Epics
<!-- guidance: One fenced json block: an array of the epics, one for each workstream, each {"key": "A", "title": "<workstream name>", "goal": "<one or two sentences on what it delivers>"}. Each epic has at least one task, and each task's epic is here. -->

## Status
<!-- guidance: A table | Key | Title | Epic | Blocked By | Points | Verifier |, one row for each task file in key order. Use — for no blocker. The values are the same as each task's Task Record. -->

## Dependency Graph
<!-- guidance: A plain-text diagram in a code block of which task blocks which, such as A-1 ──► A-2. -->

## Ready To Start
<!-- guidance: The tasks with no blockers, one on each line: **A-1** — its title. -->

## Parallel Workstreams
<!-- guidance: Which workstreams run fully in parallel, and the point where they converge. -->

## Requirement Coverage
<!-- guidance: A table | Requirement | Tasks |, one row for each FR and NFR of requirements.md and each TP and OPS of design.md. A requirement with no task reads **UNCOVERED — <why>**. Say so when coverage is clean. -->

## Needs A Human
<!-- guidance: Two lists, each "None." when empty. Under "### Setup Steps": each step a person does in the code repository before the first ticket, one list item each, such as "- Add pytest to pyproject.toml's dev dependencies": each change to a protected path (pyproject.toml, .github/, mise.toml, ...), and "- Add CI that runs the tests on each pull request" unless the design states that the code repository has CI. The Build stage asks the engineering lead to confirm each setup step before Codebot gets any ticket. Under "### Tasks For A Person": each task that Codebot cannot build (a verifier other than python-unit-tests, or no repository), as "- **<key>** — why". -->

### Setup Steps

### Tasks For A Person
