"use strict";
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.KeibaLabRaceProfiles=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
const BASE={id:"standard",label:"標準",a_h_weights:{A:1,B:1,C:1,D:1,E:1,F:1,G:1,H:1},scenario_multipliers:[1,1,1],third_place_multiplier:1,notes:"共通設定。追加補正なし。"};
const PROFILES={
standard:BASE,
nakayama_kimpai:{id:"nakayama_kimpai",label:"中山金杯",a_h_weights:{A:1,B:1.05,C:1.2,D:1.25,E:0.95,F:1,G:1,H:1.05},scenario_multipliers:[1.08,1.12,0.92],third_place_multiplier:1.15,notes:"小回り・コーナー位置・急坂・持続力を重視。C（コース適性）・D（位置取り）を強める。",
observed_patterns:[
"JRA過去10年：1番人気の3着内率60%。",
"6〜9番人気は2着が7回、3着内率27.5%。勝ち馬の9/10は5番人気以内。",
"10番人気以下は3着3回。勝ち切り・2着の実績はなく、人気薄は基本的に3着候補監査で扱う。",
"4〜6歳が3着以内30頭中26頭。7歳以上は一律消しにせず、上位人気・重賞実績を確認する。",
"前走クラスは幅広く、3勝クラス勝ち上がり直後も軽視しない。",
"コース：中山内回り2000m。序盤の坂、短い直線と急坂、小回りでの器用さ、向正面からの早め進出を重視。"
]},
kyoto_kimpai:{id:"kyoto_kimpai",label:"京都金杯",a_h_weights:{A:1,B:1.1,C:1.2,D:1.05,E:1.2,F:1,G:1,H:1},scenario_multipliers:[0.92,1.08,1.12],third_place_multiplier:1.2,notes:"外回りマイルの距離適性・加速力・末脚持続を重視。B（近走）・C（コース適性）・E（末脚）を強める。",
observed_patterns:[
"JRA過去10年：勝ち馬は1〜12番人気。10番人気以下も3着内6頭（1-1-4-70）。",
"前走3着馬の3着内率44.4%。前走6〜9着も22.0%。着順だけで切らず、敗因と相手関係を確認する。",
"57.5kg以上の3着内率26.9%。重ハンデは実績馬の能力評価とセットで見る。",
"重要な開催場補正：2025年は中京開催。京都開催年のコース適性分析と、京都金杯というレース名の過去統計を混同しない。",
"京都外回り1600mは3角の上りから下りで早めに加速。瞬発力だけでなく、長く脚を使える持続力とマイル超の距離対応を重視。"
]}
};
function get(id){return PROFILES[id]||BASE;}
function weightedScore(scores,weights){
if(!scores||typeof scores!=="object")return null;
const keys=["A","B","C","D","E","F","G","H"],known=keys.filter(k=>scores[k]!==null&&scores[k]!==undefined&&Number.isFinite(Number(scores[k]))&&Number(scores[k])>=0&&Number(scores[k])<=100);
const total=known.reduce((n,k)=>n+weights[k],0);
return total?Number((known.reduce((n,k)=>n+Number(scores[k])*weights[k],0)/total).toFixed(2)):null;
}
function apply(input,id){
const p=get(id),out={...input,profile_id:p.id,profile_label:p.label,profile_a_h_weights:{...p.a_h_weights},profile_notes:p.notes};
if(Array.isArray(input.scenarios)&&input.scenarios.length){
const adjusted=input.scenarios.map((s,i)=>({...s,prob:Number(s.prob)*p.scenario_multipliers[i%3]}));
const total=adjusted.reduce((n,s)=>n+s.prob,0);
out.scenarios=adjusted.map(s=>({...s,prob:total?Math.round(s.prob/total*10000)/100:0}));
const delta=100-out.scenarios.reduce((n,s)=>n+s.prob,0);
out.scenarios[out.scenarios.length-1].prob=Number((out.scenarios[out.scenarios.length-1].prob+delta).toFixed(2));
}
const rows=Array.isArray(input.horseAssessments)?input.horseAssessments.map(h=>{
const raw=Number(h.third_place_survival_score),known=Number.isFinite(raw)&&raw>0;
const adjusted=known?Math.min(100,Number((raw*p.third_place_multiplier).toFixed(2))):h.third_place_survival_score;
return {...h,profile_adjusted_ability_score:weightedScore(h.a_h_scores,p.a_h_weights),profile_raw_third_place_survival_score:h.third_place_survival_score,third_place_survival_score:adjusted};
}): [];
if(rows.length){
out.horseAssessments=rows;
const axes=["A","B","C","D","E","F","G","H"];
const fullCoverage=Array.isArray(input.roster)&&rows.length===input.roster.length&&rows.every(h=>axes.every(k=>h.a_h_scores&&h.a_h_scores[k]!==null&&h.a_h_scores[k]!==undefined&&Number.isFinite(Number(h.a_h_scores[k]))));
if(fullCoverage){
const byHorse=new Map(rows.map(h=>[String(h.horse_no),h]));
const ordered=input.roster.map(h=>byHorse.get(String(h))).sort((a,b)=>
b.profile_adjusted_ability_score-a.profile_adjusted_ability_score||
(Number(a.ability_rank)||999)-(Number(b.ability_rank)||999)||
Number(a.horse_no)-Number(b.horse_no));
out.profile_rank_status="RECALCULATED_FROM_FULL_A_H";
out.profile_ability_ranking=ordered.map((h,i)=>({rank:i+1,horse_no:h.horse_no,score:h.profile_adjusted_ability_score}));
out.top5=ordered.slice(0,5).map(h=>h.horse_no);
out.top8=ordered.slice(0,8).map(h=>h.horse_no);
}else{
out.profile_rank_status="PRESERVED_INPUT_RANKING_SOURCE_GAP";
}
if(p.id!=="standard"){
const rank=new Map(rows.filter(h=>Number.isFinite(h.profile_adjusted_ability_score)).map(h=>[String(h.horse_no),h.profile_adjusted_ability_score]));
out.scenarios=(out.scenarios||input.scenarios||[]).map(sc=>({...sc,roles:Object.fromEntries(["win","second","third"].map(role=>{
const list=(sc.roles&&sc.roles[role]||[]).slice();
if(list.every(h=>rank.has(String(h))))list.sort((a,b)=>rank.get(String(b))-rank.get(String(a)));
return [role,list];
}))}));
}
}
return out;
}
function mount(){
if(typeof document==="undefined"||document.getElementById("keibaRaceProfile"))return;
const anchor=document.getElementById("generatedOutput");if(!anchor)return;
const wrap=document.createElement("div");wrap.className="field notice";wrap.style.marginBottom="12px";
wrap.innerHTML='<label for="keibaRaceProfile"><b>重賞補正プロファイル</b></label><select id="keibaRaceProfile" style="display:block;width:100%;margin-top:6px;padding:10px;border-radius:8px"><option value="standard">標準</option><option value="nakayama_kimpai">中山金杯</option><option value="kyoto_kimpai">京都金杯</option></select><div id="keibaRaceProfileNote" class="small muted" style="margin-top:6px"></div>';
const button=document.querySelector('button[onclick="generatePortfolios()"]');
if(button&&button.parentNode)button.parentNode.insertBefore(wrap,button);else anchor.parentNode.insertBefore(wrap,anchor);
const select=wrap.querySelector("select"),note=wrap.querySelector("#keibaRaceProfileNote");
let saved="standard";try{saved=localStorage.getItem("keiba-lab-race-profile")||"standard";}catch(e){}
select.value=PROFILES[saved]?saved:"standard";
function update(){const p=get(select.value);note.textContent=p.notes+" A〜H："+Object.entries(p.a_h_weights).map(([k,v])=>k+"×"+v.toFixed(2)).join(" / ");try{localStorage.setItem("keiba-lab-race-profile",p.id);}catch(e){}}
select.addEventListener("change",update);update();
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else setTimeout(mount,0);}
return {get,apply,weightedScore,profiles:Object.values(PROFILES)};
});