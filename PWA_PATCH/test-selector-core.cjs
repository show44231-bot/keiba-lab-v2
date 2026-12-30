"use strict";
const assert = require("node:assert/strict");
const { buildPortfolios } = require("./selector-core.js");

function fixture(withAssessments = true) {
  const roster = Array.from({ length: 18 }, (_, i) => String(i + 1));
  const scenarios = [
    { name: "S1", prob: 30, desc: "slow", roles: { win: roster.slice(0, 6), second: roster.slice(6, 12), third: roster.slice(12, 18) } },
    { name: "S2", prob: 45, desc: "even", roles: { win: ["1"], second: ["2"], third: ["3"] } },
    { name: "S3", prob: 25, desc: "fast", roles: { win: ["1"], second: ["2"], third: ["3"] } }
  ];
  const horseAssessments = withAssessments ? roster.map(horse_no => ({
    horse_no,
    ability_rank: Number(horse_no),
    third_place_survival_score: horse_no === "15" ? 98 : 10,
    profile_adjusted_ability_score: Number(horse_no) * 4,
    profile_ability_coverage: 8,
    evidence_gaps: []
  })) : [];
  return {
    roster,
    top5: ["1", "2", "3", "4", "5"],
    top8: ["1", "2", "3", "4", "5", "6", "7", "8"],
    scenarios,
    horseAssessments
  };
}

const result = buildPortfolios(fixture(true));
const audit = result.candidate_audit;
assert.equal(result.selector_version, "v0.8.1-race-profile-aware");
assert.equal(result.status, "FULL_FIELD_COMPLETE");
assert.equal(audit.runner_count, 18);
assert.equal(audit.expected_pair_count, 153);
assert.equal(audit.generated_pair_count, 153);
assert.equal(audit.expected_trio_count, 816);
assert.equal(audit.generated_trio_count, 816);
assert.equal(audit.expected_trifecta_order_count, 4896);
assert.equal(audit.generated_trifecta_order_count, 4896);
assert.equal(audit.pair_records.length, 153);
assert.equal(audit.trio_records.length, 816);
assert.equal(audit.trifecta_records.length, 4896);
assert.equal(new Set(audit.pair_records.map(x => x.candidate_id)).size, 153);
assert.equal(new Set(audit.trio_records.map(x => x.candidate_id)).size, 816);
assert.equal(new Set(audit.trifecta_records.map(x => x.candidate_id)).size, 4896);

const horse15 = audit.per_runner.find(x => x.horse_no === "15");
assert.ok(horse15, "runner 15 must remain in the full-field audit");
assert.equal(horse15.top8, false, "runner 15 must be outside Top8 in this regression fixture");
assert.equal(horse15.pair_candidate_count, 17);
assert.equal(horse15.trio_candidate_count, 136);
assert.equal(horse15.trifecta_candidate_count, 816);
assert.equal(horse15.third_place_survival_score, 98);
assert.equal(horse15.profile_adjusted_ability_score, 60);
assert.equal(horse15.third_place_score_source, "STRUCTURED_HORSE_ASSESSMENT");
assert.ok(audit.trio_records.some(x => x.horses.includes("15")),
  "every runner must have generated trio candidates, regardless of Top8");
assert.ok(result.trio_15.tickets.some(x => x.horses.includes("15")),
  "high third-place survival score outside Top8 must be able to reach the ticket shortlist");

const legacy = buildPortfolios(fixture(false));
assert.equal(legacy.status, "FULL_FIELD_WITH_EVIDENCE_GAPS");
assert.ok(legacy.warnings.some(x => x.includes("構造化全頭評価")));
assert.equal(legacy.candidate_audit.generated_trio_count, 816);
assert.equal(legacy.candidate_audit.per_runner.find(x => x.horse_no === "15")
  .third_place_score_source, "SCENARIO_ROLE_PROXY");

assert.throws(() => buildPortfolios({
  ...fixture(true),
  roster: ["1", "1", ...Array.from({ length: 16 }, (_, i) => String(i + 3))]
}), /重複/);

assert.throws(() => buildPortfolios({
  ...fixture(true),
  horseAssessments: fixture(true).horseAssessments.slice(0, 17)
}), /全頭分/);

const repeat = buildPortfolios(fixture(true));
assert.deepEqual(
  result.trio_15.tickets.map(x => x.horses),
  repeat.trio_15.tickets.map(x => x.horses),
  "candidate ranking must be deterministic"
);

console.log("PASS: full-field pair/trio/trifecta universes, outside-Top8 survival, audit trace, legacy fallback, validation, deterministic selection");
