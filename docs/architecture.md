# Capacity planner architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Running a separate server per customer was costly and slow. One platform hosts every customer in its own space, scales each one alone and keeps their data apart.

```mermaid
flowchart LR
  S0["Read metrics"] --> S1
  S1["Work out replicas"] --> S2
  S2["Check quota"] --> S3
  S3["Check network rule"] --> S4
  S4["Roll out"] --> S5
  S5["Watch"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **compute utilization** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Customers cannot reach each other
- Each customer has a hard limit
- A failed release rolls itself back

## Integration boundary

The broader architecture involves Kubernetes, Docker, Helm, Terraform, GitHub Actions, FastAPI, PostgreSQL, Redis, Prometheus, Grafana. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
