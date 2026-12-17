// Multi-tenant platform for AI agents
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Multi-tenant platform for AI agents",
  technology: "Kubernetes",
  steps: [
    "Read metrics",
    "Work out replicas",
    "Check quota",
    "Check network rule",
    "Roll out",
    "Watch",
  ],
  setting: { label: "Target CPU per copy", min: 40, max: 90, step: 5, value: 60, unit: "%" },
};

const samples = [
  { id: "T-701", in: "Customer A: 3 copies at 82% CPU", n: 3, u: 82, q: 8 },
  { id: "T-702", in: "Customer B: 4 copies at 15% CPU", n: 4, u: 15, q: 8 },
  { id: "T-703", in: "Customer C: 6 copies at 95% CPU, limit 8", n: 6, u: 95, q: 8 },
  { id: "T-704", in: "Customer A's agent asks for customer B's database", net: 1 },
  { id: "T-705", in: "New release fails its health check", bad: 1 },
];

const decide = (r, k) => {
  if (r.net)
    return stop("Connection refused", "Network rules keep each customer in its own namespace");
  if (r.bad)
    return done("Rolled back to the last good version", "Health check failed, traffic never moved");
  const d = Math.max(1, Math.ceil((r.n * r.u) / k));
  return d > r.q
    ? review(
        "Wants " + d + " copies, capped at " + r.q,
        "Raising a customer limit is a paid change, so a person decides",
      )
    : done(
        d == r.n
          ? "Stays at " + r.n + " copies"
          : "Scaled from " + r.n + " to " + d + (d == 1 ? " copy" : " copies"),
        r.n + " x " + r.u + "% / " + k + "%, rounded up",
      );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
