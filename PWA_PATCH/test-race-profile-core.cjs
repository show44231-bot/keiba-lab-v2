"use strict";
const assert=require("node:assert/strict");
const P=require("./race-profile-core.js");
assert.equal(P.get("standard").id,"standard");
assert.equal(P.get("nakayama_kimpai").a_h_weights.D,1.25);
assert.equal(P.get("kyoto_kimpai").a_h_weights.E,1.2);
assert.ok(P.get("nakayama_kimpai").observed_patterns.some(x=>x.includes("27.5%")));
assert.ok(P.get("kyoto_kimpai").observed_patterns.some(x=>x.includes("2025年は中京開催")));
const scores={A:70,B:60,C:80,D:90,E:50,F:60,G:70,H:80};
const input={scenarios:[{prob:30,roles:{win:["1","2"],second:["2","1"],third:["1","2"]}},{prob:40,roles:{win:["1","2"],second:["2","1"],third:["1","2"]}},{prob:30,roles:{win:["1","2"],second:["2","1"],third:["1","2"]}}],horseAssessments:[
{horse_no:"1",third_place_survival_score:50,a_h_scores:scores,evidence_gaps:[]},
{horse_no:"2",third_place_survival_score:0,a_h_scores:{A:null,B:null,C:null,D:null,E:null,F:null,G:null,H:null},evidence_gaps:["調教未確認"]}
]};
const n=P.apply(input,"nakayama_kimpai");
assert.equal(n.profile_id,"nakayama_kimpai");
assert.equal(n.scenarios.reduce((s,x)=>s+x.prob,0),100);
assert.ok(n.scenarios[0].prob>n.scenarios[2].prob);
assert.ok(n.horseAssessments[0].profile_adjusted_ability_score>0);
assert.equal(n.horseAssessments[0].third_place_survival_score,57.5);
assert.equal(n.horseAssessments[0].profile_raw_third_place_survival_score,50);
assert.equal(n.horseAssessments[1].profile_adjusted_ability_score,null);
assert.equal(n.horseAssessments[1].third_place_survival_score,0);
assert.equal(n.scenarios[0].roles.win[0],"1");
const k=P.apply(input,"kyoto_kimpai");
assert.equal(k.profile_id,"kyoto_kimpai");
assert.notEqual(k.horseAssessments[0].profile_adjusted_ability_score,n.horseAssessments[0].profile_adjusted_ability_score);
assert.equal(P.apply(input,"unknown").profile_id,"standard");
const baseline=P.apply(input,"standard");
assert.deepEqual(baseline.scenarios,input.scenarios);
console.log("PASS: standard fallback, race-specific A-H weights, scenario overlays, TPS adjustment, unknown-evidence preservation");