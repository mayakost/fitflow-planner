---
id: user-stories
title: User stories
file_name: inception/understand/user-stories.md
---

# User Stories: Add hydration log

**Practices followed:** none in this space

## Story Index

| ID | Title | Priority | Requirements |
|----|-------|----------|--------------|
| US-1 | Add a hydration entry | Must | FR-1, FR-5, FR-6, FR-8, NFR-4 |
| US-2 | See today's total | Must | FR-2, FR-8, FR-9, NFR-1 |
| US-3 | Edit an entry | Must | FR-3, FR-5, FR-6, NFR-1 |
| US-4 | Delete an entry | Must | FR-4, NFR-1 |
| US-5 | Keep my entries saved and private | Must | FR-7, NFR-2, NFR-3, NFR-5 |

## Stories

### US-1: Add a hydration entry
**As a** individual adult user of the app **I want to** add an entry with the ounces of water I drank **So that** I can log my daily hydration.
**Acceptance criteria:**
- [ ] The user can enter an amount in ounces and save it as a new entry.
- [ ] The amount is shown and accepted in ounces only; no other unit is offered.
- [ ] An amount that is not a number greater than 0 is rejected with an error message, and no entry is saved.
- [ ] The new entry belongs to the calendar day of the user's local time.
- [ ] The number of taps or steps to add an entry is within the target set for NFR-4.
**Traces to:** FR-1, FR-5, FR-6, FR-8, NFR-4
**Priority:** Must

### US-2: See today's total
**As a** individual adult user of the app **I want to** see today's total in ounces **So that** I know how much water I have logged today.
**Acceptance criteria:**
- [ ] Today's total equals the sum of the user's entries for the current local day, in ounces.
- [ ] With no entries today, the total shows 0 oz.
- [ ] After the user adds an entry, the total shows the new value without a manual refresh.
- [ ] Entries of earlier days are not in today's total.
- [ ] The total updates within the target set for NFR-1.
**Traces to:** FR-2, FR-8, FR-9, NFR-1
**Priority:** Must

### US-3: Edit an entry
**As a** individual adult user of the app **I want to** change the amount of an entry **So that** I can fix a mistake in my log.
**Acceptance criteria:**
- [ ] The user can change the amount of an existing entry and save it.
- [ ] The edited amount follows the same rules as a new amount: ounces, greater than 0.
- [ ] Today's total updates to reflect the new amount.
**Traces to:** FR-3, FR-5, FR-6, NFR-1
**Priority:** Must

### US-4: Delete an entry
**As a** individual adult user of the app **I want to** delete an entry **So that** I can remove a wrong entry from my log.
**Acceptance criteria:**
- [ ] The user can delete an existing entry.
- [ ] The deleted entry no longer shows, and today's total drops by its amount.
**Traces to:** FR-4, NFR-1
**Priority:** Must

### US-5: Keep my entries saved and private
**As a** individual adult user of the app **I want to** have my entries saved to my account and visible only to me **So that** my log persists and my health data stays private.
**Acceptance criteria:**
- [ ] A saved entry is still there after the user closes and reopens the app.
- [ ] A user sees only their own entries.
- [ ] A request to read, edit, or delete another user's entry is refused; 0 such entries are reachable.
- [ ] A failed save writes 1 error log line with the user id and no health data values.
**Traces to:** FR-7, NFR-2, NFR-3, NFR-5
**Priority:** Must

## Coverage Check

| Requirement | Stories |
|-------------|---------|
| FR-1 | US-1 |
| FR-2 | US-2 |
| FR-3 | US-3 |
| FR-4 | US-4 |
| FR-5 | US-1, US-3 |
| FR-6 | US-1, US-3 |
| FR-7 | US-5 |
| FR-8 | US-1, US-2 |
| FR-9 | US-2 |

All Must and Should requirements are covered.
