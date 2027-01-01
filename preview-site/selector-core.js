(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KeibaLabSelector = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const ROLES = ["win", "second", "third"];

  function normalizeHorse(value) {
    return String(value == null ? "" : value).trim().toLocaleLowerCase();
  }

  function uniqueList(values, label) {
    if (!Array.isArray(values)) throw new Error(label + "は配列で指定してください");
    const list = values.map(v => String(v == null ? "" : v).trim()).filter(Boolean);
    if (new Set(list.map(normalizeHorse)).size !== list.length) {
      throw new Error(label + "に重複があります");
    }
    return list;
  }

  function combinations(items, size) {
    const out = [];
    function walk(start, picked) {
      if (picked.length === size) {
        out.push(picked.slice());
        return;
      }
      for (let i = start; i <= items.length - (size - picked.length); i++) {
        picked.push(items[i]);
        walk(i + 1, picked);
        picked.pop();
      }
    }
    walk(0, []);
    return out;
  }

  function permutations(items, size) {
    const out = [];
    function walk(picked, used) {
      if (picked.length === size) {
        out.push(picked.slice());
        return;
      }
      for (let i = 0; i < items.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        picked.push(items[i]);
        walk(picked, used);
        picked.pop();
        used[i] = false;
      }
    }
    walk([], []);
    return out;
  }

  function rounded(value, digits) {
    const scale = Math.pow(10, digits == null ? 6 : digits);
    return Math.round(value * scale) / scale;
  }

  function buildPortfolios(input) {
    if (!input || typeof input !== "object") throw new Error("評価入力がありません");

    const roster = uniqueList(input.roster, "出走馬一覧");
    const top5 = uniqueList(input.top5, "Top5");
    const top8 = uniqueList(input.top8, "Top8");
    if (roster.length < 3) throw new Error("出走馬が3頭未満です");
    if (top5.length !== 5) throw new Error("Top5は重複なし5頭にしてください");
    if (top8.length !== 8) throw new Error("Top8は重複なし8頭にしてください");

    const rosterSet = new Set(roster.map(normalizeHorse));
    if (!top5.every(h => rosterSet.has(normalizeHorse(h))) ||
        !top8.every(h => rosterSet.has(normalizeHorse(h))) ||
        !top5.every(h => top8.some(x => normalizeHorse(x) === normalizeHorse(h)))) {
      throw new Error("Top5/Top8に出走馬一覧外の馬番があるか、Top5がTop8に含まれていません");
    }

    if (!Array.isArray(input.scenarios) || input.scenarios.length !== 3) {
      throw new Error("展開シナリオは3つ必要です");
    }
    const scenarios = input.scenarios.map((raw, index) => {
      const prob = Number(raw && raw.prob);
      if (!Number.isFinite(prob) || prob < 0 || prob > 100) {
        throw new Error("シナリオ" + (index + 1) + "の確率が不正です");
      }
      const roles = {};
      for (const role of ROLES) {
        roles[role] = uniqueList(raw.roles && raw.roles[role], "シナリオ" + (index + 1) + "の" + role);
        if (!roles[role].length) throw new Error("シナリオ" + (index + 1) + "の" + role + "候補が空です");
        if (!roles[role].every(h => rosterSet.has(normalizeHorse(h)))) {
          throw new Error("シナリオ" + (index + 1) + "に出走馬一覧外の馬番があります");
        }
      }
      return {
        name: String(raw.name || ("シナリオ" + (index + 1))),
        prob,
        desc: String(raw.desc || ""),
        roles
      };
    });
    const probabilityTotal = scenarios.reduce((sum, sc) => sum + sc.prob, 0);
    if (Math.abs(probabilityTotal - 100) > 0.01) {
      throw new Error("3シナリオの確率合計を100%にしてください");
    }

    const assessmentList = Array.isArray(input.horseAssessments) ? input.horseAssessments : [];
    const assessmentMap = new Map();
    if (assessmentList.length) {
      for (const row of assessmentList) {
        const horse = String(row && row.horse_no != null ? row.horse_no : "").trim();
        const key = normalizeHorse(horse);
        const score = Number(row && row.third_place_survival_score);
        if (!rosterSet.has(key)) throw new Error("全頭評価に出走馬一覧外の馬番があります：" + horse);
        if (assessmentMap.has(key)) throw new Error("全頭評価に馬番の重複があります：" + horse);
        if (!Number.isFinite(score) || score < 0 || score > 100) {
          throw new Error(horse + "番のthird_place_survival_scoreは0〜100で指定してください");
        }
        const profileAbility = row.profile_adjusted_ability_score == null ? null : Number(row.profile_adjusted_ability_score);
        if (profileAbility !== null && (!Number.isFinite(profileAbility) || profileAbility < 0 || profileAbility > 100)) {
          throw new Error(horse + "番の補正後能力スコアは0〜100で指定してください");
        }
        assessmentMap.set(key, {
          horse_no: horse,
          third_place_survival_score: score,
          profile_adjusted_ability_score: profileAbility,
          profile_ability_coverage: Number(row.profile_ability_coverage) || 0,
          ability_rank: Number.isInteger(Number(row.ability_rank)) ? Number(row.ability_rank) : null,
          evidence_gaps: Array.isArray(row.evidence_gaps) ? row.evidence_gaps.map(String) : []
        });
      }
      if (assessmentMap.size !== roster.length ||
          roster.some(h => !assessmentMap.has(normalizeHorse(h)))) {
        throw new Error("schema 2の全頭評価は出走馬全頭分が必要です");
      }
    }

    // Top5/Top8 are tie-break metadata only. They never define the candidate universe.
    const rank = new Map(top8.map((horse, index) => [normalizeHorse(horse), index]));
    const rosterIndex = new Map(roster.map((horse, index) => [normalizeHorse(horse), index]));
    const compareHorse = (a, b) => {
      const ar = rank.has(normalizeHorse(a)) ? rank.get(normalizeHorse(a)) : Number.MAX_SAFE_INTEGER;
      const br = rank.has(normalizeHorse(b)) ? rank.get(normalizeHorse(b)) : Number.MAX_SAFE_INTEGER;
      return ar - br || rosterIndex.get(normalizeHorse(a)) - rosterIndex.get(normalizeHorse(b));
    };
    const compareCombo = (a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i++) {
        const diff = compareHorse(a[i], b[i]);
        if (diff) return diff;
      }
      return a.length - b.length;
    };
    const roleIndex = (sc, role) => new Map(sc.roles[role].map((horse, index) => [normalizeHorse(horse), index]));
    const roleMaps = scenarios.map(sc => ({
      win: roleIndex(sc, "win"),
      second: roleIndex(sc, "second"),
      third: roleIndex(sc, "third")
    }));
    const roleRankScore = (map, horse) => {
      const index = map.get(normalizeHorse(horse));
      return index == null ? 0 : 1 / (index + 1);
    };
    const roleScore = (horse, role) => scenarios.reduce((sum, sc, i) => {
      const value = roleRankScore(roleMaps[i][role], horse);
      return sum + sc.prob / 100 * (value || 1 / (roster.length + 3));
    }, 0);
    const thirdRoleScore = horse => scenarios.reduce((sum, sc, i) =>
      sum + sc.prob / 100 * roleRankScore(roleMaps[i].third, horse), 0);
    const assessmentScore = horse => {
      const row = assessmentMap.get(normalizeHorse(horse));
      return row ? row.third_place_survival_score : null;
    };
    const thirdSurvivalScore = horse => {
      const explicit = assessmentScore(horse);
      return explicit == null ? thirdRoleScore(horse) * 100 : explicit;
    };
    const scenarioCoverage = horse => scenarios.reduce((count, sc, i) =>
      count + (ROLES.some(role => roleRankScore(roleMaps[i][role], horse) > 0) ? 1 : 0), 0);
    const membership = (combo, roles) => combo.reduce((sum, horse) => {
      const score = Math.max(
        roleRankScore(roles.win, horse),
        roleRankScore(roles.second, horse),
        roleRankScore(roles.third, horse),
        0.03
      );
      return sum + score;
    }, 0);
    const trioScore = combo => {
      const scenarioSupport = scenarios.reduce((sum, sc, i) =>
        sum + sc.prob / 100 * membership(combo, roleMaps[i]), 0);
      const thirdRoleSupport = combo.reduce((sum, horse) => sum + thirdRoleScore(horse), 0);
      const assessedSurvival = combo.reduce((sum, horse) => sum + thirdSurvivalScore(horse) / 100, 0);
      return scenarioSupport + 0.12 * thirdRoleSupport + 0.08 * assessedSurvival;
    };

    const allPairs = combinations(roster, 2).map(horses => {
      const ordered = horses.slice().sort(compareHorse);
      const base = roleScore(ordered[0], "win") + roleScore(ordered[1], "second") +
        roleScore(ordered[1], "win") + roleScore(ordered[0], "second");
      const top2Support = scenarios.reduce((sum, sc, i) => {
        const top2 = new Set([...sc.roles.win, ...sc.roles.second].map(normalizeHorse));
        return sum + sc.prob / 100 *
          (Number(top2.has(normalizeHorse(ordered[0]))) + Number(top2.has(normalizeHorse(ordered[1])))) / 2;
      }, 0);
      const wideScenarioSupport = scenarios.reduce((sum, sc, i) => {
        const affinity = horse => Math.max(
          roleRankScore(roleMaps[i].win, horse),
          roleRankScore(roleMaps[i].second, horse),
          roleRankScore(roleMaps[i].third, horse)
        );
        return sum + sc.prob / 100 * affinity(ordered[0]) * affinity(ordered[1]);
      }, 0);
      const wideSurvivalSupport = (thirdSurvivalScore(ordered[0]) + thirdSurvivalScore(ordered[1])) / 200;
      return {
        horses: ordered,
        support: rounded(base + 0.15 * top2Support),
        quinella_support: rounded(base + 0.15 * top2Support),
        wide_support: rounded(wideScenarioSupport + 0.08 * wideSurvivalSupport)
      };
    }).sort((a, b) => b.support - a.support || compareCombo(a.horses, b.horses));

    const allTrios = combinations(roster, 3).map(horses => {
      const ordered = horses.slice().sort(compareHorse);
      return { horses: ordered, support: rounded(trioScore(ordered)) };
    }).sort((a, b) => b.support - a.support || compareCombo(a.horses, b.horses));

    const allTrifectas = permutations(roster, 3).map(order => {
      const score = roleScore(order[0], "win") * 0.5 +
        roleScore(order[1], "second") * 0.3 +
        roleScore(order[2], "third") * 0.2;
      const coherence = scenarios.reduce((sum, sc, i) => {
        const matched = ["win", "second", "third"].reduce((count, role, pos) =>
          count + (roleMaps[i][role].has(normalizeHorse(order[pos])) ? 1 : 0), 0);
        return sum + sc.prob / 100 * matched / 3;
      }, 0);
      return {
        order,
        support: rounded(score + 0.15 * coherence +
          0.08 * thirdSurvivalScore(order[2]) / 100)
      };
    }).sort((a, b) => b.support - a.support || compareCombo(a.order, b.order));

    const trioTickets = allTrios.slice(0, 15).map(row => ({
      horses: row.horses,
      support: row.support,
      basis: "全頭候補／3シナリオ＋第三着残存評価"
    }));
    const trifectaTickets = allTrifectas.slice(0, 20);
    const quinellaTickets = allPairs.slice(0, 10);
    const gold = /_kimpai$/.test(String(input.profile_id || ""));
    const limit = Math.max(1, Math.min(8, Math.floor(Number(input.max_points || (gold ? 8 : 5)))));
    const budget = Math.max(100, Math.floor(Number(input.budget_per_mode_yen || 20000) / 100) * 100);
    const widePairs = allPairs.slice().sort((a,b) => b.wide_support-a.wide_support || compareCombo(a.horses,b.horses));
    const take = (type,n) => {
      const source = type === "quinella" ? allPairs : type === "wide" ? widePairs : type === "trio" ? allTrios : allTrifectas;
      return source.slice(0,n).map(row => ({type,type_label:({quinella:"馬連",wide:"ワイド",trio:"三連複",trifecta:"三連単"})[type],horses:row.horses||null,order:row.order||null,support:type==="wide"?row.wide_support:row.support,candidate_id:type==="trifecta"?"F:"+row.order.map(normalizeHorse).join("-"):(type==="trio"?"T:":"P:")+row.horses.map(normalizeHorse).sort().join("-")}));
    };
    const makeMode = (id,label,parts) => {
      let tickets=parts.flatMap(([type,n])=>take(type,n));
      tickets=tickets.slice(0,limit);
      const unit=Math.floor(budget/(tickets.length*100))*100;let remainder=budget-unit*tickets.length;
      tickets=tickets.map(t=>{const extra=remainder>=100?100:0;remainder-=extra;return {...t,stake_yen:unit+extra};});
      return {id,label,max_points:limit,count:tickets.length,budget_yen:budget,total_stake_yen:tickets.reduce((s,t)=>s+t.stake_yen,0),tickets};
    };
    const half=Math.ceil(limit/2),q=Math.floor(limit/4),third=Math.max(1,Math.floor(limit/4));
    const ticketModes=[
      makeMode("M1","馬連単独",[["quinella",limit]]),
      makeMode("M2","ワイド単独",[["wide",limit]]),
      makeMode("M3","馬連＋ワイド複合",[["quinella",half],["wide",limit-half]]),
      makeMode("M4","三連複を含む複合",[["quinella",q],["wide",q],["trio",limit-2*q]]),
      makeMode("M5","三連単を含む複合",[["quinella",1],["wide",1],["trio",third],["trifecta",limit-2-third]])
    ];
    const modeAudit={max_points_per_mode:limit,budget_per_mode_yen:budget,mode_count:5,combined_budget_yen:budget*5,combined_stake_yen:ticketModes.reduce((s,m)=>s+m.total_stake_yen,0),modes:ticketModes.map(m=>({id:m.id,label:m.label,count:m.count,total_stake_yen:m.total_stake_yen,counts_by_type:Object.fromEntries(["quinella","wide","trio","trifecta"].map(t=>[t,m.tickets.filter(x=>x.type===t).length]))}))};
    const selectedTrioKeys = new Set(trioTickets.map(row => row.horses.map(normalizeHorse).sort().join("|")));
    const selectedPairKeys = new Set(quinellaTickets.map(row => row.horses.map(normalizeHorse).sort().join("|")));
    const selectedTrifectaKeys = new Set(trifectaTickets.map(row => row.order.map(normalizeHorse).join("|")));

    const pairRecords = allPairs.map(row => ({
      candidate_id: "P:" + row.horses.map(normalizeHorse).sort().join("-"),
      horses: row.horses,
      support: row.support,
      quinella_support: row.quinella_support,
      wide_support: row.wide_support,
      disposition: selectedPairKeys.has(row.horses.map(normalizeHorse).sort().join("|"))
        ? "SELECTED" : "GENERATED_NOT_SELECTED"
    }));
    const trioRecords = allTrios.map(row => ({
      candidate_id: "T:" + row.horses.map(normalizeHorse).sort().join("-"),
      horses: row.horses,
      support: row.support,
      disposition: selectedTrioKeys.has(row.horses.map(normalizeHorse).sort().join("|"))
        ? "SELECTED" : "GENERATED_NOT_SELECTED"
    }));

    const trifectaRecords = allTrifectas.map(row => ({
      candidate_id: "F:" + row.order.map(normalizeHorse).join("-"),
      order: row.order,
      support: row.support,
      disposition: selectedTrifectaKeys.has(row.order.map(normalizeHorse).join("|"))
        ? "SELECTED" : "GENERATED_NOT_SELECTED"
    }));
    const perRunner = roster.map(horse => {
      const key = normalizeHorse(horse);
      const pairCount = quinellaTickets.filter(row => row.horses.some(x => normalizeHorse(x) === key)).length;
      const trioCount = trioTickets.filter(row => row.horses.some(x => normalizeHorse(x) === key)).length;
      const trifectaCount = trifectaTickets.filter(row => row.order.some(x => normalizeHorse(x) === key)).length;
      const thirdScore = thirdSurvivalScore(horse);
      const scenarioCount = scenarioCoverage(horse);
      return {
        horse_no: horse,
        top5: top5.some(x => normalizeHorse(x) === key),
        top8: rank.has(key),
        ability_rank_within_top8: rank.has(key) ? rank.get(key) + 1 : null,
        scenario_role_coverage_count: scenarioCount,
        third_role_scenario_count: scenarios.filter((sc, i) =>
          roleRankScore(roleMaps[i].third, horse) > 0).length,
        third_place_survival_score: rounded(thirdScore, 2),
        profile_adjusted_ability_score: (assessmentMap.get(key) || {}).profile_adjusted_ability_score ?? null,
        profile_ability_coverage: (assessmentMap.get(key) || {}).profile_ability_coverage || 0,
        third_place_score_source: assessmentMap.has(key)
          ? "STRUCTURED_HORSE_ASSESSMENT" : "SCENARIO_ROLE_PROXY",
        pair_candidate_count: roster.length - 1,
        trio_candidate_count: (roster.length - 1) * (roster.length - 2) / 2,
        trifecta_candidate_count: 3 * (roster.length - 1) * (roster.length - 2),
        selected_ticket_count: { trio_15: trioCount, trifecta_20: trifectaCount, quinella_10: pairCount },
        disposition: trioCount + trifectaCount + pairCount > 0
          ? "SELECTED_IN_AT_LEAST_ONE_PORTFOLIO" : "GENERATED_NOT_SELECTED",
        disposition_reason: trioCount + trifectaCount + pairCount > 0
          ? "全頭候補生成後、少なくとも1券種に採用"
          : scenarioCount === 0 && thirdScore === 0
            ? "W/S/T役割根拠・第三着残存評価がなく、全頭照合後に選外"
            : "全頭候補生成後、支持値順位と点数枠により選外"
      };
    });

    const expectedPairs = roster.length * (roster.length - 1) / 2;
    const expectedTrios = roster.length * (roster.length - 1) * (roster.length - 2) / 6;
    const expectedTrifectas = roster.length * (roster.length - 1) * (roster.length - 2);
    if (allPairs.length !== expectedPairs || allTrios.length !== expectedTrios ||
        allTrifectas.length !== expectedTrifectas) {
      throw new Error("候補母集団の全件生成数が一致しません。買い目生成を中止しました");
    }

    const structuredCoverage = assessmentMap.size;
    const unassigned = perRunner.filter(row => row.scenario_role_coverage_count === 0);
    const warnings = [
      "Top5/Top8は順位表示と同点解消にのみ使用。候補生成対象の足切りには使用しない。",
      "全出走馬から馬連ペア・三連複組み合わせ・三連単順列を全件生成してから支持値順に選定。",
      "支持値は校正済み的中確率ではなく、入力された役割・相対評価の比較スコア。",
      "最終買い目に残らない候補もGENERATED_NOT_SELECTEDとして馬別・組み合わせ別に記録。"
    ];
    if (structuredCoverage !== roster.length) {
      warnings.push("第三着残存の構造化全頭評価は" + structuredCoverage + "/" + roster.length +
        "頭。未入力馬はシナリオの第三着役割から算出し、根拠不足を監査表に表示。");
    }
    if (unassigned.length) {
      warnings.push(unassigned.length + "頭は全3シナリオのW/S/T役割に未割当。候補生成からは除外せず、役割根拠不足として記録。");
    }

    return {
      selector_version: "v0.9.0-five-ticket-modes",
      status: structuredCoverage === roster.length && unassigned.length === 0
        ? "FULL_FIELD_COMPLETE" : "FULL_FIELD_WITH_EVIDENCE_GAPS",
      scenario_probabilities_pct: Object.fromEntries(scenarios.map(sc => [sc.name, sc.prob])),
      scenarios,
      trio_15: {
        count: 15, stake_per_ticket_yen: 100, total_stake_yen: 1500,
        tickets: trioTickets
      },
      trifecta_20: {
        count: 20, stake_per_ticket_yen: 100, total_stake_yen: 2000,
        tickets: trifectaTickets
      },
      quinella_10: {
        count: 10, stake_per_ticket_yen: 100, total_stake_yen: 1000,
        tickets: quinellaTickets
      },
      legacy_single_lists: { trio_15: trioTickets, trifecta_20: trifectaTickets, quinella_10: quinellaTickets },
      ticket_modes: ticketModes,
      ticket_mode_audit: modeAudit,
      five_mode_total_stake_yen: modeAudit.combined_stake_yen,
      combined_total_stake_yen: modeAudit.combined_stake_yen,
      candidate_audit: {
        runner_count: roster.length,
        candidate_universe: roster.slice(),
        top5_is_hard_filter: false,
        top8_is_hard_filter: false,
        expected_pair_count: expectedPairs,
        generated_pair_count: allPairs.length,
        expected_trio_count: expectedTrios,
        generated_trio_count: allTrios.length,
        expected_trifecta_order_count: expectedTrifectas,
        generated_trifecta_order_count: allTrifectas.length,
        pair_records: pairRecords,
        trio_records: trioRecords,
        trifecta_records: trifectaRecords,
        per_runner: perRunner,
        filter_trace: [
          { stage: "RUNNER_UNIVERSE", input_count: roster.length, output_count: roster.length, rejected_count: 0 },
          { stage: "PAIR_MATRIX", input_count: roster.length, output_count: allPairs.length, rejected_count: 0 },
          { stage: "TRIO_MATRIX", input_count: roster.length, output_count: allTrios.length, rejected_count: 0 },
          { stage: "TRIFECTA_ORDER_MATRIX", input_count: roster.length, output_count: allTrifectas.length, rejected_count: 0 },
          { stage: "TICKET_SELECTION", input_count: allTrios.length + allTrifectas.length + allPairs.length,
            output_count: trioTickets.length + trifectaTickets.length + quinellaTickets.length,
            rejected_count: allTrios.length - trioTickets.length + allTrifectas.length - trifectaTickets.length + allPairs.length - quinellaTickets.length,
            reason: "全件生成後の支持値上位枠。選外候補の記録あり" }
        ]
      },
      warnings
    };
  }

  return { buildPortfolios };
});
