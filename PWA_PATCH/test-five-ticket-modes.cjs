"use strict";
const assert=require("node:assert/strict");
const {buildPortfolios}=require("./selector-core.js");
const roster=Array.from({length:14},(_,i)=>String(i+1));
const scenarios=[
{name:"S1",prob:34,roles:{win:["1","2","3","4"],second:["5","6","7","8"],third:["9","10","11","12"]}},
{name:"S2",prob:41,roles:{win:["2","3","8","9"],second:["1","5","11","12"],third:["6","7","13","14"]}},
{name:"S3",prob:25,roles:{win:["8","11","2","3"],second:["9","10","12","14"],third:["1","5","6","7"]}}
];
const base={roster,top5:["2","3","8","11","13"],top8:["2","3","8","11","13","12","1","5"],scenarios,horseAssessments:[]};
const gold=buildPortfolios({...base,profile_id:"nakayama_kimpai"});
assert.equal(gold.ticket_modes.length,5);
assert.deepEqual(gold.ticket_modes.map(x=>x.count),[8,8,8,8,8]);
assert.deepEqual(gold.ticket_modes.map(x=>x.total_stake_yen),[20000,20000,20000,20000,20000]);
assert.equal(gold.five_mode_total_stake_yen,100000);
assert.deepEqual(gold.ticket_modes.map(x=>x.tickets.length),[8,8,8,8,8]);
assert.ok(gold.ticket_modes.every(m=>m.tickets.every(t=>t.stake_yen>=100&&t.stake_yen%100===0)));
assert.deepEqual(gold.ticket_modes[3].tickets.map(t=>t.type),["quinella","quinella","wide","wide","trio","trio","trio","trio"]);
assert.deepEqual(gold.ticket_modes[4].tickets.map(t=>t.type),["quinella","wide","trio","trio","trifecta","trifecta","trifecta","trifecta"]);
assert.ok(gold.candidate_audit.pair_records.every(x=>Number.isFinite(x.wide_support)));
const standard=buildPortfolios({...base,profile_id:"standard"});
assert.deepEqual(standard.ticket_modes.map(x=>x.count),[5,5,5,5,5]);
assert.equal(standard.ticket_mode_audit.combined_stake_yen,100000);
assert.ok(standard.ticket_modes[1].tickets.every(t=>t.type==="wide"));
console.log("PASS: five independent modes, gold 8-point cap, standard 5-point cap, ¥20,000 per mode, ¥100 units, distinct wide support");
