"use strict";
const assert=require("node:assert/strict");
const P=require("./race-profile-core.js");
const S=require("./selector-core.js");
const roster=Array.from({length:14},(_,i)=>String(i+1));
const scenarios=[
{name:"S1",prob:30,roles:{win:["1","2","3"],second:["4","5","6"],third:["7","8","9"]}},
{name:"S2",prob:40,roles:{win:["4","5","6"],second:["1","2","3"],third:["10","11","12"]}},
{name:"S3",prob:30,roles:{win:["7","8","9"],second:["10","11","12"],third:["1","2","3"]}}
];
const horseAssessments=roster.map(no=>({horse_no:no,ability_rank:Number(no),third_place_survival_score:Number(no)*5,a_h_scores:{A:50,B:40,C:Number(no)*6,D:Number(no)*5,E:Number(no)*4,F:50,G:50,H:50},evidence_gaps:[]}));
const input={roster,top5:["1","2","3","4","5"],top8:roster.slice(0,8),scenarios,horseAssessments};
const standard=P.apply(input,"standard"),nakayama=P.apply(input,"nakayama_kimpai"),kyoto=P.apply(input,"kyoto_kimpai");
assert.equal(standard.profile_id,"standard");assert.equal(nakayama.profile_id,"nakayama_kimpai");assert.equal(kyoto.profile_id,"kyoto_kimpai");assert.equal(nakayama.profile_rank_status,"RECALCULATED_FROM_FULL_A_H");assert.equal(kyoto.profile_rank_status,"RECALCULATED_FROM_FULL_A_H");assert.equal(nakayama.top5.length,5);assert.equal(nakayama.top8.length,8);
assert.equal(nakayama.scenarios.reduce((n,x)=>n+x.prob,0),100);
assert.equal(kyoto.scenarios.reduce((n,x)=>n+x.prob,0),100);
assert.notDeepEqual(nakayama.scenarios.map(x=>x.prob),standard.scenarios.map(x=>x.prob));
assert.notDeepEqual(kyoto.scenarios.map(x=>x.prob),standard.scenarios.map(x=>x.prob));
assert.notEqual(nakayama.horseAssessments[0].profile_adjusted_ability_score,kyoto.horseAssessments[0].profile_adjusted_ability_score);
for(const profile of [standard,nakayama,kyoto]){const out=S.buildPortfolios(profile);assert.equal(out.candidate_audit.generated_pair_count,91);assert.equal(out.candidate_audit.generated_trio_count,364);assert.equal(out.candidate_audit.generated_trifecta_order_count,2184);}
assert.ok(nakayama.horseAssessments[2].third_place_survival_score>input.horseAssessments[2].third_place_survival_score);
console.log("PASS: profile selection -> scenario/A-H/TPS adjustment -> full-field selector integration");