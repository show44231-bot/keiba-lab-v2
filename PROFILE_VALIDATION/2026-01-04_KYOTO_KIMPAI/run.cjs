"use strict";
const fs=require("node:fs");
const P=require("../../PWA_PATCH/race-profile-core.js");
const S=require("../../PWA_PATCH/selector-core.js");
const roster=Array.from({length:18},(_,i)=>String(i+1));
// Relative A-H judgments from pre-race card, recent form, course suitability and published workouts.
const rows=[
[1,"ランスオブカオス",[89,88,88,85,88,77,83,81],76,"4歳・57.5kg・吉村誠之助","リゲルS勝ち、G2スワン3着、NHKマイル5着。京都外回り適性、斤量と4週ローテは確認要。坂路B、休み明けの仕上がり確認余地。"],
[2,"キョウエイブリッサ",[75,70,82,80,84,77,76,67],72,"6歳・55kg・酒井学","直近リゲルS5着、過去に3勝クラス幕張S勝ち。55kgは利点。京都コース対応と近走の安定性に課題。追切B。"],
[3,"キープカルム",[88,77,91,82,90,80,89,75],79,"5歳・57.5kg・坂井瑠星","しらさぎS勝ち、ダービー卿3着、富士S6着。京都マイル適性と末脚は高評価。前走からの馬体増(+18kg)と10週ローテに注意。追切B。"],
[4,"マサノカナリア",[68,65,74,75,82,70,74,56],65,"5歳・52kg・松若風馬","3勝クラス勝ち実績はあるが32週休養明け、前走ヴィクトリアマイル14着。52kgは魅力だが重賞水準の能力比較に課題。追切B。"],
[5,"コレペティトール",[79,54,91,62,84,74,75,56],67,"6歳・56kg・富田暁","2024年京都金杯勝ち馬。近走はしらさぎS3着後に着順低下。京都マイル実績を重視しつつ、近況と安定性は減点。追切B。"],
[6,"ヤンキーバローズ",[85,72,81,78,84,87,89,77],81,"4歳・56kg・岩田望来","ファルコンS勝ち、京王杯2歳S3着。前走リゲルS9着でも上がり32.9。1400m実績主体でマイル持続力は検証課題。追切B、映像評価ではB+。"],
[7,"マテンロウオリオン",[86,57,82,72,86,90,84,58],69,"7歳・56kg・横山典弘","NHKマイルC2着の実績。直近キャピタルS10着、七夕賞14着など近況は弱い。最終追切はA評価の映像コメントがあり、上積みは示唆するが過信禁物。"],
[8,"ヤマニンサンパ",[80,81,88,67,87,74,74,65],74,"8歳・56.5kg・亀田温心","ポートアイランドS勝ち、京都外回り経験。8歳で上積み・安定性は慎重評価。脚を溜められる展開なら末脚上位。追切B相当の判断。"],
[9,"トロヴァトーレ",[91,69,85,86,88,74,85,72],75,"5歳・58.5kg・T.ハマーハンセン","ダービー卿CT勝ち、ニューイヤーS勝ち。直近ダート戦を含み近走の芝マイル評価は割引。58.5kgの負担、能力と位置取りの優位を併せて判断。追切B。"],
[10,"ショウナンアデイブ",[62,41,76,76,65,68,75,51],49,"7歳・54kg・池添謙一","近5走は重賞で二桁着順が続く。54kgと前めの位置を取れる点は残すが、能力・近況面では大幅減点。追切評価はNetkeiba C、別映像評価はB+で評価差あり。"],
[11,"ファーヴェント",[87,83,88,87,88,80,88,84],85,"5歳・56kg・松山弘平","長岡S勝ち、花のみちS4着、富士S7着。マイルでの位置取りと持続力があり近況も比較的安定。最終追切B、前週CWの負荷も十分。"],
[12,"ホウオウラスカーズ",[83,74,86,83,87,81,72,65],76,"8歳牝馬・54kg・木幡巧也","京成杯AH勝ち、京都マイル実績あり。直近ターコイズS8着。8歳と短い中1週は懸念だが54kg、末脚とコース経験は評価。複数映像ソースで追切評価が割れる。"],
[13,"ガイアメンテ",[82,75,87,77,90,82,82,75],80,"5歳・55kg・北村友一","京都1800mの3勝クラス勝ち、京都1600mでも好走歴。末脚とコース相性は魅力。近走の重賞水準・位置取りに課題。CW終い11.2、調教B。"],
[14,"シンフォーエバー",[82,64,81,90,75,62,81,62],68,"4歳・56kg・団野大成","中京記念2着の実績と先行力。直近まほろばS15着、関屋記念10着。先手争いが厳しくなるリスクがあり、追切C評価。"],
[15,"ブエナオンダ",[88,88,95,87,91,93,90,84],88,"5歳・56.5kg・川田将雅","京都まほろばS2着、三年坂S勝ち、東京キャピタルS3着。京都マイル適性・末脚・近況が揃う。最終追切Netkeiba A、別映像評価B-で差あり。"],
[16,"クルゼイロドスル",[84,58,84,72,88,60,90,54],65,"6歳・57kg・武豊","中京記念2着、G2級での善戦歴。20週休養明け・馬体+18kg・直近関越S12着が課題。武豊の戦術対応は加点。追切C評価。"],
[17,"ラケマーダ",[77,76,81,81,79,61,78,72],70,"6歳・56kg・高杉吏麒","キャピタルS6着、オーロC3着、ポートアイランドS6着。近走は大崩れが少ないが重賞勝ち切る能力の裏付けは限定。追切C評価。"],
[18,"エアファンディタ",[84,75,91,62,93,75,84,68],76,"9歳・57kg・藤岡佑介","まほろばS勝ちで京都マイルの末脚は健在。9歳で位置取り・安定性に不安。展開が流れて差しが届く条件では警戒。追切B。"]
];
const horseAssessments=rows.map(r=>({horse_no:String(r[0]),ability_rank:null,a_h_scores:Object.fromEntries(["A","B","C","D","E","F","G","H"].map((k,i)=>[k,r[2][i]])),third_place_survival_score:r[3],evidence_gaps:["全馬の返し馬映像・パドック状態は未確認","G評価の進路取り・包まれ耐性は近走映像の精査未完了",...(String(r[4]).includes("追切評価")?["追い切り評価に媒体間差あり"]:[])]}));
const scenarios=[
{name:"S1 スロー・前残り",prob:30,desc:"#14シンフォーエバー、#1ランスオブカオス等の先行馬が隊列を作り、3角の下りから直線で瞬発力勝負。前が極端に競り合わない条件。",roles:{win:["15","1","11","14","3","9"],second:["15","1","11","14","3","6","9","10"],third:["10","14","12","5","13","2","17"]}},
{name:"S2 平均・好位差し",prob:45,desc:"先行勢が平均ラップで運び、好位〜中団の馬が4角から進出。京都外回りの加速力と末脚持続を両立できるタイプが優位。",roles:{win:["15","11","3","1","6","9"],second:["15","11","3","1","6","9","13","12"],third:["10","12","13","8","18","17","5","2"]}},
{name:"S3 前半圧力・差し持続",prob:25,desc:"#14や#1を含む前方の主張が重なり、前半から流れる。直線で脚を残す差し・持続型が浮上。",roles:{win:["15","3","6","11","9","18","13"],second:["15","3","6","11","9","18","13","8"],third:["12","18","13","17","2","5","10","1"]}}
];
const ranks=horseAssessments.slice().sort((a,b)=>{
 const avg=x=>Object.values(x.a_h_scores).reduce((n,v)=>n+v,0)/8;
 return avg(b)-avg(a)||Number(a.horse_no)-Number(b.horse_no);
});
const top5=ranks.slice(0,5).map(x=>x.horse_no),top8=ranks.slice(0,8).map(x=>x.horse_no);

const raceId="202608010111";
const ratings_text=rows.map(r=>`${r[0]}番 ${r[1]}｜A〜H ${r[2].join("/")}｜TPS ${r[3]}｜${r[4]}｜${r[5]}`).join("\n");
const longshot_text="人気と能力は分離。#10は54kgと先行位置が叶う低速シナリオ時のみ第三着候補、#5は過去の京都金杯勝ちとコース適性、#18は京都外回りの末脚を根拠に限定監査。各馬の過小評価・過大評価の両面を残す。";
const evaluationPackage={app:"KeibaLabEvaluation",schema:2,race_id:raceId,race_name:"2026年 第64回京都金杯",race_label:"2026年 第64回京都金杯（PROFILE_VALIDATION_ONLY）",roster,ratings_text,top5,top8,longshot_text,profile_id:"kyoto_kimpai",exposure:"yes",scenarios:scenarios.map(s=>({name:s.name,probability_pct:s.prob,description:s.desc,roles:s.roles})),horse_assessments:horseAssessments};
fs.writeFileSync(__dirname+"/app_evaluation_package.json",JSON.stringify(evaluationPackage,null,2));
const readback=JSON.parse(fs.readFileSync(__dirname+"/app_evaluation_package.json","utf8"));
if(readback.app!=="KeibaLabEvaluation"||readback.schema!==2||readback.roster.length!==18||readback.horse_assessments.length!==18)throw new Error("Schema 2 package readback failed");
const imported={roster:readback.roster,top5:readback.top5,top8:readback.top8,scenarios:readback.scenarios.map(s=>({name:s.name,prob:s.probability_pct,desc:s.description,roles:s.roles})),horseAssessments:readback.horse_assessments,max_points:8,budget_per_mode_yen:20000};
const actual={top3:["15","11","10"],payouts:{quinella:{"11-15":5310},wide:{"11-15":1870,"10-15":12150,"10-11":25080},trio:{"10-11-15":243770},trifecta:{"15-11-10":1096640}}};
const settle=mode=>{const details=mode.tickets.map(t=>{const nums=t.order||t.horses;const key=t.type==="trifecta"?nums.join("-"):nums.map(String).sort((a,b)=>Number(a)-Number(b)).join("-");const base=actual.payouts[t.type][key]||0;return {type:t.type_label,combination:t.order?t.order.join("→"):t.horses.join("-"),stake_yen:t.stake_yen,return_yen:Math.round(base*t.stake_yen/100)};});const ret=details.reduce((n,x)=>n+x.return_yen,0);return {investment_yen:mode.total_stake_yen,return_yen:ret,profit_yen:ret-mode.total_stake_yen,hits:details.filter(x=>x.return_yen>0),details};};
const findRank=(records,id)=>{const i=records.findIndex(x=>x.candidate_id===id);return i<0?null:i+1;};
const output={race:{date:"2026-01-04",name:"第64回京都金杯",course:"京都芝1600m・外回り・Aコース・良・18頭"},runners:rows.map(r=>({horse_no:r[0],name:r[1],a_h_scores:r[2],tps:r[3],profile:evaluationPackage.profile_id,evidence_note:r[5],actual_finish:actual.top3.indexOf(String(r[0]))>=0?actual.top3.indexOf(String(r[0]))+1:null})),scenarios:scenarios.map(s=>({...s,probability_standard:s.prob})),profiles:{}};
for(const profileId of ["standard","kyoto_kimpai"]){
 const profInput=P.apply({...imported},profileId);
 const built=S.buildPortfolios(profInput);
 const trioRank=findRank(built.candidate_audit.trio_records,"T:10-11-15");
 const triRecords=built.candidate_audit.trifecta_records;
 const trifectaRank=findRank(triRecords,"F:15-11-10");
 output.profiles[profileId]={profile_label:profInput.profile_label,rank_status:profInput.profile_rank_status,weights:profInput.profile_a_h_weights,scenarios:profInput.scenarios.map(s=>({name:s.name,prob:s.prob})),top5:profInput.top5,top8:profInput.top8,counts:{pairs:built.candidate_audit.generated_pair_count,trios:built.candidate_audit.generated_trio_count,trifectas:built.candidate_audit.generated_trifecta_order_count},ticket_mode_audit:built.ticket_mode_audit,ticket_modes:built.ticket_modes.map(m=>({...m,settlement:settle(m)})),result_candidate_ranks:{quinella:findRank(built.candidate_audit.pair_records,"P:11-15"),trio:trioRank,trifecta:trifectaRank},top_candidates:{pairs:built.candidate_audit.pair_records.slice(0,20),trios:built.candidate_audit.trio_records.slice(0,30),trifectas:triRecords.slice(0,30)},runner_audit:built.candidate_audit.per_runner,scenario_hit_coverage:scenarios.map((s)=>({name:s.name,prob:s.prob,top3_roles:actual.top3.map(h=>({horse_no:h,win:s.roles.win.includes(h),second:s.roles.second.includes(h),third:s.roles.third.includes(h)}))}))};
}
fs.writeFileSync(__dirname+"/profile_comparison.json",JSON.stringify(output,null,2));
for(const [id,p] of Object.entries(output.profiles)){console.log(id,p.ticket_mode_audit.max_points_per_mode,p.ticket_modes.map(m=>({mode:m.id,bets:m.tickets.map(t=>t.type+":"+(t.order?t.order.join(">"):t.horses.join("-"))),ret:m.settlement.return_yen,net:m.settlement.profit_yen,hits:m.settlement.hits.map(h=>h.type+":"+h.combination)})),p.result_candidate_ranks);}
