(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KeibaLabRaceProfiles = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Provisional, interpretable overlays. Values are relative multipliers, not calibrated probabilities.
  const BASE = Object.freeze({
    id: "standard",
    label: "標準",
    factors: Object.freeze({
      position: 1, cornering: 1, sustained_speed: 1, acceleration: 1,
      closing_speed: 1, weight: 1, longshot_audit: 1, third_place_audit: 1
    }),
    notes: ["補正なし。共通コアの標準評価を使用"]
  });

  const PROFILES = Object.freeze({
    standard: BASE,
    nakayama_kimpai: Object.freeze({
      id: "nakayama_kimpai",
      label: "中山金杯",
      course: "中山・芝2000m",
      factors: Object.freeze({
        position: 1.15, cornering: 1.2, sustained_speed: 1.15, acceleration: 0.95,
        closing_speed: 0.95, weight: 1.1, longshot_audit: 1.15, third_place_audit: 1.2
      }),
      audit: Object.freeze({ popularityBands: ["6-9"], retainOutsideTop8: true }),
      notes: [
        "小回り・コーナーでの位置取りと機動力を重視",
        "急坂を含む持続力を重視",
        "ハンデは斤量差だけでなく実績・近走内容との相対評価",
        "6〜9番人気を相手候補監査で重点確認。人気だけで加点・減点しない"
      ]
    }),
    kyoto_kimpai: Object.freeze({
      id: "kyoto_kimpai",
      label: "京都金杯",
      course: "京都・芝1600m外",
      factors: Object.freeze({
        position: 1.05, cornering: 0.95, sustained_speed: 1.15, acceleration: 1.15,
        closing_speed: 1.15, weight: 1.1, longshot_audit: 1.2, third_place_audit: 1.2
      }),
      audit: Object.freeze({ popularityBands: ["10+"], retainOutsideTop8: true }),
      notes: [
        "外回りの加速開始地点と長く脚を使う能力を重視",
        "瞬発力だけでなく末脚の持続性を評価",
        "ハンデは斤量差だけで機械的に評価しない",
        "二桁人気も前走内容・展開利の根拠があれば3着候補監査に残す"
      ]
    })
  });

  function getProfile(id) {
    const key = String(id || "standard").trim();
    return PROFILES[key] || BASE;
  }

  function listProfiles() {
    return Object.keys(PROFILES).map(key => ({
      id: PROFILES[key].id,
      label: PROFILES[key].label,
      course: PROFILES[key].course || null
    }));
  }

  return Object.freeze({ version: "0.1.0-provisional", getProfile, listProfiles });
});
