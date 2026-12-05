import test from "node:test";
import assert from "node:assert/strict";
import { buildPairMatrix } from "./pairmatrix-foundation.mjs";

const horses = [1, 2, 3, 4];
const scenarios = [
  { id: "S1", W: [1], S: [2], T: [3] },
  { id: "S2", W: [4], S: [3], T: [2] },
];

test("creates every unordered pair × both ticket types", () => {
  const matrix = buildPairMatrix({ horses, scenarios });
  assert.equal(matrix.unique_pair_count, 6);
  assert.equal(matrix.row_count, 12);
  assert.equal(new Set(matrix.rows.map((r) => r.pair_id)).size, 6);
});

test("same-scenario W-S permits quinella and wide", () => {
  const matrix = buildPairMatrix({ horses: [1, 2], scenarios: [{ id: "S1", W: [1], S: [2], T: [] }] });
  assert.deepEqual(matrix.rows.map((r) => r.ticket_eligibility), ["ELIGIBLE", "ELIGIBLE"]);
});

test("same-scenario W-T and S-T permit wide only", () => {
  const matrix = buildPairMatrix({ horses: [1, 2, 3], scenarios: [{ id: "S1", W: [1], S: [2], T: [3] }] });
  const row = (a, b, type) => matrix.rows.find((r) => r.pair_id === `${a}|${b}` && r.ticket_type === type);
  assert.equal(row("1", "3", "UMAREN").ticket_eligibility, "NOT_ELIGIBLE");
  assert.equal(row("1", "3", "WIDE").ticket_eligibility, "ELIGIBLE");
  assert.equal(row("2", "3", "UMAREN").ticket_eligibility, "NOT_ELIGIBLE");
  assert.equal(row("2", "3", "WIDE").ticket_eligibility, "ELIGIBLE");
});

test("roles in different scenarios never create a cross-scenario witness", () => {
  const matrix = buildPairMatrix({ horses: [1, 2], scenarios: [
    { id: "S1", W: [1], S: [], T: [] },
    { id: "S2", W: [], S: [2], T: [] },
  ] });
  assert.equal(matrix.rows.every((r) => r.pair_generation_status === "NOT_GENERATED"), true);
  assert.equal(matrix.rows.every((r) => r.same_scenario_witnesses.length === 0), true);
});

test("does not freeze selection or calculate uncalibrated joint risk", () => {
  const matrix = buildPairMatrix({ horses: [1, 2], scenarios: [{ id: "S1", W: [1], S: [2], T: [] }] });
  assert.equal(matrix.rows.every((r) => r.selection_status === "NOT_FROZEN"), true);
  assert.equal(matrix.rows.every((r) => r.joint_failure_risk === "NOT_ASSESSED"), true);
});

test("identical input produces byte-identical JSON", () => {
  const input = { horses, scenarios };
  assert.equal(JSON.stringify(buildPairMatrix(input)), JSON.stringify(buildPairMatrix(input)));
});

test("rejects duplicate IDs and overlapping roles", () => {
  assert.throws(() => buildPairMatrix({ horses: [1, 1], scenarios: [{ id: "S1", W: [], S: [], T: [] }] }));
  assert.throws(() => buildPairMatrix({ horses: [1, 2], scenarios: [{ id: "S1", W: [1], S: [1, 2], T: [] }] }));
});
