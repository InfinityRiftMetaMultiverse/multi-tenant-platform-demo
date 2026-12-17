const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "T-701": ["done", "Scaled from 3 to 5 copies"],
  "T-702": ["done", "Scaled from 4 to 1 copy"],
  "T-703": ["review", "Wants 10 copies, capped at 8"],
  "T-704": ["stop", "Connection refused"],
  "T-705": ["done", "Rolled back to the last good version"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 90 changes T-701", () => {
  const row = run(90).find((r) => r.id === "T-701");
  assert.deepEqual([row.result, row.out], ["done", "Stays at 3 copies"]);
});
