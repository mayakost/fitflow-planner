---
id: task
title: Task
file_name: inception/design/tasks/<key>.md
description: One task, complete enough that Codebot builds it from its ticket with no question. Its Task Record block is the contract that the Build stage files as a ticket.
skill: skills/task-breakdown/SKILL.md
validator: skills/task-breakdown-validator/SKILL.md
---

# A-1: [Workstream] Imperative description of the change

## Context
<!-- guidance: Why the task exists, which requirements it implements (FR-N, NFR-N, TP-N, OPS-N), the story it rolls up to, and what it unblocks. Two to four sentences. -->

## Design References
<!-- guidance: The sections of ../design.md and ../../understand/requirements.md that this task implements, by number and heading, such as "design §8 Data Model" or "ADR-2". Treat a cited ADR as settled. -->

## What To Build
<!-- guidance: Ordered, concrete steps. Each acts on a named file or function. Make the decisions here; do not leave a choice to the implementer. -->

## Files Affected
<!-- guidance: A table | Path | Change | Notes |, one row for each file the task creates or modifies, test files included. Path is from the repository root, in backticks. Change is create or modify. No path is protected (.github/, pyproject.toml, mise.toml, ...). -->

## Acceptance Criteria
<!-- guidance: AC-1, AC-2, ...: each with the requirement, the outcome someone can observe without reading the diff, and the tests that prove it (test file, class or none, function, the behaviour it verifies, the defect that makes it fail). Include failure paths. -->

## Constraints
<!-- guidance: Rules the work follows, each with where it comes from, such as "CODING_STANDARDS.md §4: every function is fully type-hinted". At least one. -->

## Out Of Scope
<!-- guidance: Nearby work not to do, with the task that covers it. Or "None.". -->

## Task Record
<!-- guidance: One fenced json block with exactly the fields of CheckedTask, as rules/task-file.md says. It repeats the sections above in a strict form. -->

```json
{
  "key": "A-1",
  "epic": "A",
  "title": "[Workstream] Imperative description of the change",
  "story": "US-1",
  "points": 2,
  "workstream": "Workstream name",
  "blocked_by": [],
  "repository": "owner/name",
  "context": "Why the task exists and what it unblocks.",
  "plan_section_heading": "Workstream A: Workstream name",
  "implements": ["FR-1"],
  "steps": ["Add the sum function to calc/core.py."],
  "files_affected": [
    {"path": "calc/core.py", "change": "create", "notes": "The sum function."},
    {"path": "tests/test_core.py", "change": "create", "notes": "The tests of AC-1."}
  ],
  "acceptance_criteria": [
    {
      "criterion_id": "AC-1",
      "requirement": "The calculator adds two numbers.",
      "expected_outcome": "sum(2, 3) returns 5.",
      "tests": [
        {
          "test_file": "tests/test_core.py",
          "test_class": null,
          "test_name": "test_sum_adds_two_numbers",
          "behaviour_verified": "sum(2, 3) -> 5",
          "defect_caught": "A sum that subtracts or drops an operand."
        }
      ]
    }
  ],
  "verifier": "python-unit-tests",
  "constraints": ["AGENTS.md: run the tests with uv run pytest."],
  "out_of_scope": ["The user interface: task B-1."]
}
```
