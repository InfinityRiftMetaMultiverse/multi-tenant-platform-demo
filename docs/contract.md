# Capacity planner contract

[Overview](../README.md) · [Rules](../rules.js)

## Target CPU per copy

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 40% | 60% | 90% | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "T-701",
  "in": "Customer A: 3 copies at 82% CPU",
  "n": 3,
  "u": 82,
  "q": 8
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "T-701",
  "result": "done",
  "out": "Scaled from 3 to 5 copies",
  "why": "3 x 82% / 60%, rounded up"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
