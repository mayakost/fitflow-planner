# Rule: The verdict file

Every validator of AIDLC lite ends by writing one verdict file. The engine reads only this file to decide the result of the node (ADR-7). It never reads the report of the agent that wrote the outputs.

## Where

Write the file at `verdictPath` from the instruction, for example `aidlc/spaces/default/intents/261118-scicalc/.flow/verdicts/requirements-1.json`. Write nothing else in the record.

## What you may read

Read only the files in the instruction's `allowedFiles`: the outputs, the template, the rules, and your skill. Do not read the input files, the chat, or other documents of the intent. If a check needs a file that you cannot read, do not guess: pass the check with the evidence "not checked here: needs <file>; the <hook id> hook checks it", or fail it when the check has no hook.

## The format

```json
{
  "schema": "shipyard.flow.verdict/v1",
  "node": "requirements",
  "attempt": 1,
  "result": "fail",
  "route": null,
  "filesRead": ["aidlc/spaces/default/intents/261118-scicalc/inception/understand/requirements.md"],
  "checks": [
    {"id": "D1", "result": "pass", "evidence": "Line 1 is '# Requirements: SciCalc'."},
    {"id": "R4", "result": "fail", "evidence": "FR-4 says 'trigonometric functions' and gives no angle unit.", "fixer": "human"}
  ]
}
```

- `node` and `attempt` are the values from the instruction.
- `result` is `pass` only when every check passes. A check is `pass` or `fail`; there is no other value. A check that does not apply passes, and its evidence says why it does not apply.
- `checks` has one entry for each check of your skill and of each rule it runs, with the check id (`D1`, `R4`). Each entry has evidence: quote the line, or give the count and the list. "Looks good" is not evidence.
- `fixer` is `human` only when a person must give information that no file has, such as a number, a choice, or a confirmation. Otherwise leave it out (the default is `agent`).
- `filesRead` lists each file you read, with the path from `allowedFiles`.
- `route` is `null` in AIDLC lite. No node branches.
