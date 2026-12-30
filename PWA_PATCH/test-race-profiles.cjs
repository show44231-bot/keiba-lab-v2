"use strict";
const assert = require("node:assert/strict");
const profiles = require("./race-profiles.js");

assert.equal(profiles.getProfile("standard").id, "standard");
assert.equal(profiles.getProfile("nakayama_kimpai").factors.cornering, 1.2);
assert.equal(profiles.getProfile("kyoto_kimpai").factors.closing_speed, 1.15);
assert.equal(profiles.getProfile("unknown").id, "standard");
assert.equal(profiles.listProfiles().length, 3);
assert.equal(profiles.getProfile("nakayama_kimpai").audit.retainOutsideTop8, true);
assert.equal(profiles.getProfile("kyoto_kimpai").audit.retainOutsideTop8, true);
console.log("PASS: standard fallback, Gold Cup profile lookup, distinct provisional factors, full-field audit flags");
