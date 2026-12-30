"use strict";
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.KeibaLabRaceProfiles=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
const BASE={id:"standard",label:"標準",a_h_weights:{A:1,B:1,C:1,D:1,E:1,F:1,G:1,H:1},scenario_multipliers:[1,1,1],third_place_floor:0,notes:"共通設定"};
const PROFILES={
standard:BASE,
nakayama_kimpai:{id:"nakayama_kimpai",label:"中山金杯",a_h_weights:{A:1.0,B:1.05,C:1.2,D:1.25,E:0.95,F:1.0,G:1.0,H:1.05},scenario_multipliers:[1.08,1.12,0.92],third_place_floor:12,notes:"小回り・コーナー位置・急坂・持続力を重視。人気薄の相手候補を保護。補正値はReplay検証前の暫定値。"},
kyoto_kimpai:{id:"kyoto_kimpai",label:"京都金杯",a_h_weights:{A:1.0,B:1.1,C:1.2,D:1.05,E:1.2,F:1.0,G:1.0,H:1.0},scenario_multipliers:[0.92,1.08,1.12],third_place_floor:12,notes:"外回りマイルの距離適性・加速力・末脚持続を重視。人気薄の3着候補を保護。補正値はReplay検証前の暫定値。"}
};
function get(id){return PROFILES[id]||BASE;}
function apply(input,id){
const p=get(id),out={...input,profile_id:p.id,profile_label:p.label};
if(Array.isArray(input.scenarios)&&input.scenarios.length){
const adjusted=input.scenarios.map((s,i)=>({...s,prob:Number(s.prob)*p.scenario_multipliers[i%3]}));
const total=adjusted.reduce((n,s)=>n+s.prob,0);
out.scenarios=adjusted.map(s=>({...s,prob:total?Math.round(s.prob/total*10000)/100:0}));
const delta=100-out.scenarios.reduce((n,s)=>n+s.prob,0);
out.scenarios[out.scenarios.length-1].prob=Number((out.scenarios[out.scenarios.length-1].prob+delta).toFixed(2));
}
if(Array.isArray(input.horseAssessments)&&p.third_place_floor){
out.horseAssessments=input.horseAssessments.map(h=>({...h,third_place_survival_score:Math.max(Number(h.third_place_survival_score)||0,p.third_place_floor)}));
}
return out;
}
function mount(){
if(typeof document==="undefined"||document.getElementById("keibaRaceProfile"))return;
const anchor=document.getElementById("generatedOutput");if(!anchor)return;
const wrap=document.createElement("div");wrap.className="notice";wrap.style.marginBottom="12px";
wrap.innerHTML='<label for="keibaRaceProfile"><b>重賞補正プロファイル</b></label><select id="keibaRaceProfile" style="display:block;width:100%;margin-top:6px;padding:10px;border-radius:8px"><option value="standard">標準</option><option value="nakayama_kimpai">中山金杯</option><option value="kyoto_kimpai">京都金杯</option></select><div id="keibaRaceProfileNote" class="small muted" style="margin-top:6px"></div>';
anchor.parentNode.insertBefore(wrap,anchor);
const select=wrap.querySelector("select"),note=wrap.querySelector("#keibaRaceProfileNote");
let saved="standard";try{saved=localStorage.getItem("keiba-lab-race-profile")||"standard";}catch(e){}
select.value=PROFILES[saved]?saved:"standard";
function update(){const p=get(select.value);note.textContent=p.notes;try{localStorage.setItem("keiba-lab-race-profile",p.id);}catch(e){}}
select.addEventListener("change",update);update();
}
if(typeof document!=="undefined"){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else setTimeout(mount,0);}
return {get,apply,profiles:Object.values(PROFILES)};
});