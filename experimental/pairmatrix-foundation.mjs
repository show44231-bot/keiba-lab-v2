/**
 * KeibaLab PairMatrix foundation (isolated experimental module).
 * Input contract intentionally excludes popularity, odds, results, payouts and paddock.
 * Eligibility contract: same-scenario W-S => 馬連 + ワイド;
 * same-scenario W-T / S-T => ワイド only.
 */
export const TICKET_TYPES = Object.freeze(["UMAREN", "WIDE"]);

const ROLE_PAIRS = Object.freeze([
  { roles: ["W", "S"], path: "W-S", eligible: ["UMAREN", "WIDE"] },
  { roles: ["W", "T"], path: "W-T", eligible: ["WIDE"] },
  { roles: ["S", "T"], path: "S-T", eligible: ["WIDE"] },
]);

function normalizeId(value) {
  if (typeof value !== "string" && typeof value !== "number") {
    throw new TypeError("Horse IDs must be strings or numbers.");
  }
  const id = String(value).trim();
  if (!id) throw new TypeError("Horse IDs must not be empty.");
  return id;
}

function roleIndex(scenario, horseSet) {
  const index = new Map();
  for (const role of ["W", "S", "T"]) {
    const members = scenario[role] ?? [];
    if (!Array.isArray(members)) {
      throw new TypeError(`Scenario ${scenario.id}: ${role} must be an array.`);
    }
    for (const rawId of members) {
      const id = normalizeId(rawId);
      if (!horseSet.has(id)) {
        throw new RangeError(`Scenario ${scenario.id}: unknown horse ${id}.`);
      }
      if (index.has(id)) {
        throw new Error(`Scenario ${scenario.id}: horse ${id} has multiple roles.`);
      }
      index.set(id, role);
    }
  }
  return index;
}

export function buildPairMatrix({ horses, scenarios }) {
  if (!Array.isArray(horses) || horses.length < 2) {
    throw new RangeError("At least two horses are required.");
  }
  if (!Array.isArray(scenarios) || scenarios.length < 1) {
    throw new RangeError("At least one scenario is required.");
  }

  const horseIds = horses.map(normalizeId);
  if (new Set(horseIds).size !== horseIds.length) {
    throw new Error("Horse IDs must be unique.");
  }
  const horseSet = new Set(horseIds);
  const scenarioIds = new Set();
  const roleIndexes = scenarios.map((scenario) => {
    if (!scenario || typeof scenario.id !== "string" || !scenario.id.trim()) {
      throw new TypeError("Every scenario requires a non-empty string id.");
    }
    if (scenarioIds.has(scenario.id)) throw new Error(`Duplicate scenario id: ${scenario.id}`);
    scenarioIds.add(scenario.id);
    return { id: scenario.id, roles: roleIndex(scenario, horseSet) };
  });

  const rows = [];
  for (let i = 0; i < horseIds.length; i += 1) {
    for (let j = i + 1; j < horseIds.length; j += 1) {
      const horseA = horseIds[i];
      const horseB = horseIds[j];
      const witnesses = [];

      for (const scenario of roleIndexes) {
        const roleA = scenario.roles.get(horseA);
        const roleB = scenario.roles.get(horseB);
        if (!roleA || !roleB) continue;

        const rule = ROLE_PAIRS.find(({ roles }) =>
          (roles[0] === roleA && roles[1] === roleB) ||
          (roles[0] === roleB && roles[1] === roleA)
        );
        if (rule) {
          witnesses.push({
            scenario_id: scenario.id,
            role_pair: rule.path,
            horse_a_role: roleA,
            horse_b_role: roleB,
            eligible_ticket_types: [...rule.eligible],
          });
        }
      }

      const pairGenerated = witnesses.length > 0;
      for (const ticketType of TICKET_TYPES) {
        const eligibleWitnesses = witnesses.filter((w) =>
          w.eligible_ticket_types.includes(ticketType)
        );
        const eligible = eligibleWitnesses.length > 0;
        rows.push({
          pair_id: `${horseA}|${horseB}`,
          horse_a: horseA,
          horse_b: horseB,
          ticket_type: ticketType,
          pair_generation_status: pairGenerated ? "GENERATED" : "NOT_GENERATED",
          ticket_eligibility: eligible ? "ELIGIBLE" : "NOT_ELIGIBLE",
          same_scenario_witnesses: eligibleWitnesses,
          all_pair_witnesses: witnesses,
          selection_status: eligible ? "NOT_FROZEN" : "NOT_APPLICABLE",
          selection_reason: eligible ? "AWAITING_SELECTION_REVIEW" : "NO_ELIGIBLE_ROLE_PATH",
          joint_failure_risk: "NOT_ASSESSED",
        });
      }
    }
  }

  return {
    schema_version: "pairmatrix-foundation/0.1.0",
    generation_method: "SAME_SCENARIO_ROLE_PATHS",
    input_firewall: ["POPULARITY", "ODDS", "RESULTS", "PAYOUTS", "PADDOCK"],
    horse_count: horseIds.length,
    scenario_count: scenarioIds.size,
    unique_pair_count: (horseIds.length * (horseIds.length - 1)) / 2,
    row_count: rows.length,
    rows,
  };
}
