# Rule: Source tags

Every requirement row has a source tag. The tag says where the row comes from, so that a reviewer can find it, and so that a guess is never shown as a fact (FR-2). The `requirement-sources` hook checks the form of each tag. A validator checks that each tag is used correctly.

Ported from the `aidlc-method` method checks (commit `2eee9a5`, `validators/method.md`, M4 and M5) and the AIDLC 2.5 Clarification Protocol (`core/aidlc.md`).

## The tags

| Tag | Use it when the row comes from |
|---|---|
| `[brd]` | the BRD as a whole |
| `[brd:<section>]` | one section of the BRD. `<section>` is the heading text, as `intake.md` lists it |
| `[doc:<path>]` | a file of the intent, such as `[doc:inception/understand/idea.md]` for an idea, or an attached document |
| `[answer:<q-id>]` | an answer to a question, such as `[answer:q-3]`. The answer file `questions/answered/<q-id>.md` exists |
| `[knowledge:<path>]` | a file under the space's `knowledge/` folder. `<path>` is relative to `knowledge/` |
| `[workspace:<path>]` | a file in the code repository, for a brownfield intent |
| `[user]` | a statement from the engineer in this session that is not a recorded answer. Prefer `[answer:<q-id>]` |
| `[assumption]` | your inference. Nobody has said it |

A row can have more than one tag: `[brd:Functions] [answer:q-2]`.

## The rules

1. Each row of a requirements table has at least one tag, in its last cell.
2. Each `[assumption]` row is listed by its id under the `### Assumptions` heading, with the text that a person must confirm.
3. A Must row whose only tag is `[assumption]` is not settled. Ask the team to confirm it (then tag the answer), or lower its priority. The hook refuses it with fixer `human`.
4. A `[knowledge:<path>]` file exists. An `[answer:<q-id>]` answer exists. A `[brd:<section>]` section is one that `intake.md` lists.
5. Never tag a row `[brd]` when the BRD does not say it. Never tag a row `[answer:<q-id>]` when the answer does not say it.

## Example

```markdown
| FR-1 | Must | The calculator adds two numbers. | [brd:Functions] |
| FR-2 | Should | The default angle unit is radians, with a switch. | [answer:q-3] |
| NFR-1 | Must | A result shows in less than 100 ms. | [assumption] |
```

NFR-1 above fails rule 3 until the team confirms it.
