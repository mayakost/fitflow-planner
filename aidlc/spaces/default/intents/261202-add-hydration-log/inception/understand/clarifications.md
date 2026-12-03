---
id: clarifications
title: Clarifications
file_name: inception/understand/clarifications.md
description: Each question that the files did not answer, its answer and who gave it, the contradictions, the confirmed defaults, and the assumptions.
skill: skills/clarify/SKILL.md
validator: skills/clarify-validator/SKILL.md
---

# Clarifications: Add hydration log

**Practices followed:** none in this space

## Questions And Answers

| Q | Question | Answer | Answered by | Intake item |
|---|----------|--------|-------------|-------------|
| q-1 | Which product and which users is the hydration log for? | Existing consumer health/wellness app, individual adult users (default) | mayakost@amazon.com | Customer, specifically |
| q-2 | What is in and out of scope? | Default: add entry, today's total, edit/delete entries. No goals, reminders, history or other units | mayakost@amazon.com | Scope, in and out |

| Item | Answer | Source |
|------|--------|--------|
| Wish | Users log their daily hydration | [doc:inception/understand/idea.md] |
| Unit | Ounces | [doc:inception/understand/idea.md] |

## Contradictions
None found.

## Defaults Confirmed
- Customer: individual adult users of an existing consumer health/wellness app [answer:q-1]
- Scope in: add an entry, see today's total, edit and delete entries; ounces only [answer:q-2]
- Scope out: goals, reminders, history, other units [answer:q-2]

## Assumptions
- AS-1: "Daily" means a total per calendar day in the user's local time. No person said so; it follows from "today's total".
- AS-2: Entries are private to each user and stored per account. Inferred from "individual users".

## Open Items
- Problem and its cost today in numbers: not stated. Go on; the requirements mark it [TODO: state the problem and its cost].
- Evidence of demand: none. Go on; the requirements mark it [TODO: add evidence].
- Success metric: none. Go on; the requirements mark it [TODO: define the metric].
- Repository and parts that change: no repository is given. Go on; the requirements mark it [TODO: name the repository and the parts that change].
