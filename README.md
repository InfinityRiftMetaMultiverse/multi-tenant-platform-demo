# Capacity planner

**Infinity Rift**  ·  Multi-tenant platform for AI agents

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/multi-tenant-platform) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/multi-tenant-platform#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Compute utilization at the default setting](docs/preview.png)

Adjust the CPU target to test scaling against each tenant’s quota.

## Try a decision

Set **Target CPU per copy** to **40%**, then **90%**. Follow **T-701** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 40% | Scaled from 3 to 7 copies | 3 x 82% / 40%, rounded up |
| 90% | Stays at 3 copies | 3 x 82% / 90%, rounded up |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. Recreated from a delivered client workflow. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
