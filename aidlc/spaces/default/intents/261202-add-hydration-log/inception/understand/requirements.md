---
id: requirements
title: Requirements
file_name: inception/understand/requirements.md
description: The functional and non-functional requirements, each with a priority and a source tag, and the risks, constraints, and assumptions. The product owner signs it.
skill: skills/requirements/SKILL.md
validator: skills/requirements-validator/SKILL.md
---

# Requirements: Add hydration log

**Practices followed:** none in this space

## Scope And Context

- **North star:** Individual adult users of an existing consumer health/wellness app can log the ounces of water they drink each day and see today's total [answer:q-1] [doc:inception/understand/idea.md].
- **Scope:** feature.
- **Workspace:** greenfield for this run, because no code repository is given. [TODO: name the repository and the parts that change.]
- **Intent summary:** Users log their daily hydration in ounces. They add an entry, see today's total, and edit or delete entries [answer:q-2].
- **Problem and cost today:** [TODO: state the problem and its cost.]
- **Evidence of demand:** [TODO: add evidence.]
- **Success metric:** [TODO: define the metric.]

### Existing System
Greenfield: no system exists. No code repository is available to read, so the components touched and the conventions to follow are unknown. [TODO: name the repository and the parts that change.]

## Functional Requirements

| ID | Priority | Requirement | Source |
|----|----------|-------------|--------|
| FR-1 | Must | The user can add a hydration entry with an amount in ounces. | [doc:inception/understand/idea.md] [answer:q-2] |
| FR-2 | Must | The system shows the user today's total in ounces, the sum of the user's entries for the current day. | [answer:q-2] [assumption] AS-1 |
| FR-3 | Must | The user can edit the amount of an existing entry, and today's total updates. | [answer:q-2] |
| FR-4 | Must | The user can delete an existing entry, and today's total updates. | [answer:q-2] |
| FR-5 | Must | The system shows and accepts amounts in ounces only. | [doc:inception/understand/idea.md] [answer:q-2] |
| FR-6 | Should | The system rejects an amount that is not a number greater than 0 and shows an error message. | [assumption] |
| FR-7 | Must | The system saves each entry to the user's account, and each user sees only their own entries. | [answer:q-1] [assumption] AS-2 |
| FR-8 | Should | The system assigns each entry to a calendar day in the user's local time. | [assumption] AS-1 |
| FR-9 | Should | An entry that the user adds shows in today's total without a manual refresh. | [assumption] |

## Non-Functional Requirements

| ID | Priority | Requirement | Source |
|----|----------|-------------|--------|
| NFR-1 | Should | Performance: adding, editing, or deleting an entry updates today's total within [TODO: set target] seconds at the 95th percentile. | [assumption] |
| NFR-2 | Must | Security: 0 entries of another user can be read, edited, or deleted; the system checks the account on 100% of requests. | [answer:q-1] [assumption] AS-2 |
| NFR-3 | Should | Reliability: a saved entry persists, with 0 entries lost after a successful save. | [assumption] |
| NFR-4 | Should | Usability: a user can add an entry in no more than [TODO: set target] taps or steps. | [assumption] |
| NFR-5 | Could | Operability: the system records 1 error log line for 100% of failed saves, with the user id and 0 health data values in the text; [TODO: set target] days of log retention. | [assumption] |

## Risk Assessment

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|------------|--------|------------|
| R-1 | No repository is named, so the design may not fit the existing app. | H | H | Name the repository and the parts that change before design. |
| R-2 | No problem statement, evidence, or success metric exists, so the value of the feature cannot be checked. | M | M | The product owner fills the three TODO items. |
| R-3 | "Daily" is read as a local calendar day; users who travel across time zones may see wrong totals. | M | M | Confirm AS-1; define the day boundary rule. |
| R-4 | Hydration entries are personal health data and may fall under privacy rules. | M | H | Confirm AS-2 and the privacy rules of the app. |
| R-5 | Users may want history or goals, which are out of scope, and may find the feature thin. | M | L | Record these as deferred items [answer:q-2]. |

## Constraints And Assumptions

### Constraints
- The unit is ounces only [doc:inception/understand/idea.md] [answer:q-2].
- Out of scope: goals, reminders, history, other units [answer:q-2].
- The feature is for an existing consumer health/wellness app and individual adult users [answer:q-1].

### Assumptions
- FR-2 and FR-8: AS-1, "daily" means a total per calendar day in the user's local time. A person must confirm it.
- FR-6: an amount must be greater than 0. A person must confirm it, and set any maximum amount.
- FR-7 and NFR-2: AS-2, entries are private to each user and stored per account. A person must confirm it.
- FR-9: the total updates without a manual refresh. A person must confirm it.
- NFR-1, NFR-3, NFR-4, NFR-5: the qualities and priorities are proposals. A person must confirm them and set the numbers.
