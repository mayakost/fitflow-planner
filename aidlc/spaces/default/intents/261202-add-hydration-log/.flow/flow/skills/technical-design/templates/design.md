---
id: design
title: Technical design
file_name: inception/design/design.md
description: How to build what the signed requirements ask for, with the technical prerequisites, the architecture, the ADRs, the tests, the operations, and the delivery plan. The architect signs it.
skill: skills/technical-design/SKILL.md
validator: skills/technical-design-validator/SKILL.md
---

# Technical Design: <intent title>

**Requirements:** ../understand/requirements.md · **Stories:** ../understand/user-stories.md
**North star:** <copied from requirements.md>
**Scope:** <bugfix | feature | mvp | enterprise, from requirements.md>
**Practices followed:** <each memory/ file that you used, or "none in this space">

## 1. Context
<!-- guidance: Carried forward so the design stands alone; do not argue the requirements again. The north star, the primary customer, the workspace (greenfield, or brownfield with the repository as owner/name), a table | Story | Title | Requirements | of the stories in scope, and what is out of scope (the design must not bring it back). Carry each [TODO] of the requirements that the design depends on. -->

## 2. Technical Prerequisites
<!-- guidance: A table | ID | Priority | Prerequisite | Why it is needed | Source |, TP-1, TP-2, ..., for work with no requirement behind it. Priority is Must, Should, or Could; Source has a tag from rules/source-tags.md. Or "None.". Then "### Assumptions": each [assumption] row of this document by its id, or "None.". -->

## 3. Constraints
<!-- guidance: Hard limits, not preferences: codebase patterns, infrastructure, compatibility, performance budgets, and security. Name where each comes from (a requirement, an answer, a practice file, a file in the repository). -->

## 4. Risks And Mitigations
<!-- guidance: A table | Risk | Likelihood | Impact | Mitigation | Early warning sign |, covering at least technical, data, integration, and operational risk. Then the risks accepted with no mitigation, and why that is acceptable. -->

## 5. Proposed Solution
<!-- guidance: Prose, not bullets: end to end, how the system works once built and how a request flows through it. Say which requirements each part satisfies, and any requirement left unsatisfied. -->

## 6. Architecture
<!-- guidance: New or changed components, where they live (real paths in the repository), and how they interact. A component diagram when more than two components are involved. If nothing changes boundaries, say so. -->

## 7. Sequence Diagrams
<!-- guidance:
### 7.1 Existing flows (as-is), drawn only from the source, with the file and function of each step; for a new system, say there is no existing flow.
### 7.2 New or modified flow (to-be), as Mermaid sequence diagrams.
### 7.3 Failure paths: at least one diagram of what happens when the main new dependency or step fails, and what the caller sees.
-->

## 8. Data Model
<!-- guidance: New tables, fields, or items with types, nullability, defaults, and constraints; indexes and the queries that need them; migration, backfill, and rollback. Or "No changes.". -->

## 9. API Changes
<!-- guidance: Method, path, request and response shapes with real field names, authentication and authorization, errors and status codes, and backward compatibility. Or "No changes.". -->

## 10. Key Decisions
<!-- guidance: Two to five ADRs, each "### ADR-N: <decision>" with **Status**, **Requirements affected**, **Context**, **Decision**, **Alternatives considered** (each with the reason it lost), **Consequences** (including the costs), and **Reversibility** (easy, moderate, or difficult). If there is no non-obvious decision, say so rather than make one up. -->

## 11. Testing Plan
<!-- guidance: A table | Req ID | Test type | What it verifies | Defect it catches |. Then real dependencies versus fakes, a test for each failure path in 7.3, edge cases, and the test command and verifier (python-unit-tests for pytest; Codebot runs only this verifier today). -->

## 12. Operational Requirements
<!-- guidance: Start with a fenced yaml block with exactly these keys: telemetry_standard (otel, vendor, or none), metrics_backend, alarm_target, dashboard_target, source (stated, inferred, or default), and confirmed (true when the team agreed). Then a table | ID | Priority | Requirement | Source |, OPS-1, OPS-2, ..., for the metrics, the alarms, the dashboard, and the incident response, each with a number or [TODO: set target]. If the team wants no monitoring, say so and give no OPS rows. -->

## 13. Delivery Plan
<!-- guidance: One "### Workstream <letter>: <name>" for each workstream, each with a table | Unit | Builds | Requirements | Depends on | Size |, units A-1, A-2, B-1, ... Size is S, M, or L. For a new system, A-1 is the walking skeleton. Unless the scope is bugfix, the last workstream is "Ship" with one unit for the runbook, the monitoring, and the user documentation. Then "### Done by a person": each change to a protected path (pyproject.toml, .github/, mise.toml, ...) that a person makes before the first ticket, and "Add CI that runs the tests on each pull request" unless the inputs say the code repository has CI (then say so, with its source tag), or "None.". -->

## 14. Requirement Coverage
<!-- guidance: A table | Requirement | Design sections | Units |, one row for each FR and NFR of requirements.md and each TP and OPS of this document. A requirement with no part of the design reads **UNCOVERED — <why>**. -->
