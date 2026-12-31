import assert from "node:assert/strict";
import { test } from "node:test";
import { contractStatus } from "./contractStatus.ts";

const run = (violations) => ({
  id: "run-1",
  quarantined: violations.length > 0,
  evaluation: { score: 100, status: "green", row_count: 20, violations, evaluated_at: "2026-01-01T00:00:00Z" },
  created_at: "2026-01-01T00:00:00Z"
});

const violation = {
  rule: "required",
  severity: "blocking",
  drift_type: "missing_field",
  field: "price",
  expected: "present",
  observed: "missing",
  message: "price is missing",
  evidence: []
};

test("a collector that was never checked is not shown as passing", () => {
  assert.equal(contractStatus(undefined), "Not checked yet");
  // The API sends null when there is no run.
  assert.equal(contractStatus(null), "Not checked yet");
});

test("a run without violations is shown as passing", () => {
  assert.equal(contractStatus(run([])), "All contracts passing");
});

test("a run with violations shows how many are active", () => {
  assert.equal(contractStatus(run([violation, violation])), "2 active violations");
});
