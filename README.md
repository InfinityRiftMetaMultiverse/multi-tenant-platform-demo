# Multi-tenant platform for AI agents

Running a separate server per customer was costly and slow. One platform hosts every customer in its own space, scales each one alone and keeps their data apart.

**What it changes:** The business takes on more customers without rebuilding its servers.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/multi-tenant-platform)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Read metrics"] --> S1
  S1["Work out replicas"] --> S2
  S2["Check quota"] --> S3
  S3["Check network rule"] --> S4
  S4["Roll out"] --> S5
  S5["Watch"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Target CPU per copy" set to 60%:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| T-701 | Customer A: 3 copies at 82% CPU | Done | Scaled from 3 to 5 copies | 3 x 82% / 60%, rounded up |
| T-702 | Customer B: 4 copies at 15% CPU | Done | Scaled from 4 to 1 copy | 4 x 15% / 60%, rounded up |
| T-703 | Customer C: 6 copies at 95% CPU, limit 8 | Needs a person | Wants 10 copies, capped at 8 | Raising a customer limit is a paid change, so a person decides |
| T-704 | Customer A's agent asks for customer B's database | Stopped | Connection refused | Network rules keep each customer in its own namespace |
| T-705 | New release fails its health check | Done | Rolled back to the last good version | Health check failed, traffic never moved |

Move the slider on the page and the results change.

## Rules it never breaks

- Customers cannot reach each other
- Each customer has a hard limit
- A failed release rolls itself back

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used Kubernetes, Docker, Helm, Terraform, GitHub Actions, FastAPI, PostgreSQL, Redis, Prometheus, Grafana. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
