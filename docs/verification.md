# Capacity planner verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 40% | 60% | 90% |
|---|---|---|---|---|
| T-701 | Customer A: 3 copies at 82% CPU | done | done | done |
| T-702 | Customer B: 4 copies at 15% CPU | done | done | done |
| T-703 | Customer C: 6 copies at 95% CPU, limit 8 | review | review | done |
| T-704 | Customer A's agent asks for customer B's database | stop | stop | stop |
| T-705 | New release fails its health check | done | done | done |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **compute utilization** panel fits.
2. Set **Target CPU per copy** to **90%**. Confirm **T-701** shows “Stays at 3 copies”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **60%**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Let the second tenant scale down to two replicas. Apply each setting, then compare the highlighted T-702 record with its corresponding card. Reset the batch before performing the next check.
