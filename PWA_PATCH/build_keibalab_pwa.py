#!/usr/bin/env python3
from pathlib import Path
import tempfile, zipfile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "KeibaLab_V2_2_iPhone.zip"
OUTPUT = ROOT / "KeibaLab_V2_3_iPhone.zip"
CORE = ROOT / "PWA_PATCH" / "selector-core.js"
PROFILE = ROOT / "PWA_PATCH" / "race-profile-core.js"
APP = "keiba_lab_v2"

def replace_function(source, start_marker, end_marker, replacement):
    positions = [i for i in range(len(source)) if source.startswith(start_marker, i)]
    if len(positions) != 1:
        raise RuntimeError(f"Expected one {start_marker!r}; found {len(positions)}")
    start = positions[0]
    end = source.find(end_marker, start + len(start_marker))
    if end < 0:
        raise RuntimeError(f"Missing {end_marker!r}")
    return source[:start] + replacement + source[end:]

GENERATE = r"""function generatePortfolios(){
try{
const roster=splitList('roster'),top5=splitList('top5'),top8=splitList('top8');
const scenarios=[1,2,3].map((n)=>({
name:['スロー・前残り','平均・位置取り維持','ハイペース・差し'][n-1],
prob:Number($('p'+n).value),desc:$('sc'+n).value,
roles:{win:splitList('s'+n+'w'),second:splitList('s'+n+'s'),third:splitList('s'+n+'t')}
}));
const sameRace=String(window.KeibaLabHorseAssessmentRaceId||'')===String($('predRace').value||'');
const horseAssessments=sameRace&&Array.isArray(window.KeibaLabHorseAssessments)?window.KeibaLabHorseAssessments:[];
const profileId=document.getElementById('keibaRaceProfile')?.value||'standard';
const profileInput=KeibaLabRaceProfiles.apply({roster,top5,top8,scenarios,horseAssessments},profileId);
generated=KeibaLabSelector.buildPortfolios(profileInput);generated.profile_id=profileInput.profile_id;generated.profile_label=profileInput.profile_label;
renderGenerated();
}catch(e){alert(e.message)}
}

"""

RENDER = r"""function renderGenerated(){
if(!generated)return;
const a=generated.candidate_audit;
const modes=generated.ticket_modes||[];
const modeHtml=modes.map(mode=>{
const rows=mode.tickets.map(t=>{
const numbers=t.type==='trifecta'?t.order.join('→'):t.horses.join('-');
return '<div class="listitem"><b>'+esc(t.type_label)+'</b> '+esc(numbers)+
' <span class="meta">支持値 '+Number(t.support).toFixed(6)+' / 配分 ¥'+Number(t.stake_yen).toLocaleString()+'</span></div>';
}).join('');
return '<h3>'+esc(mode.id)+'｜'+esc(mode.label)+' '+mode.count+'/'+mode.max_points+'点</h3>'+
'<p class="small muted">方式予算 ¥'+Number(mode.budget_yen).toLocaleString()+' / 投資合計 ¥'+Number(mode.total_stake_yen).toLocaleString()+'</p>'+rows;
}).join('');
let auditHtml='';
if(a){
const runnerRows=a.per_runner.map(x=>{
const selected=modes.reduce((n,m)=>n+m.tickets.filter(t=>(t.horses||t.order||[]).some(h=>String(h)===String(x.horse_no))).length,0);
return '<div class="listitem"><b>'+esc(x.horse_no)+'番</b> · '+(x.top8?'Top8内':'Top8外')+
' · 第三着残存 '+Number(x.third_place_survival_score).toFixed(1)+'点 · 補正A〜H '+(x.profile_adjusted_ability_score==null?'未算出':Number(x.profile_adjusted_ability_score).toFixed(1))+
'点 · 馬連候補 '+x.pair_candidate_count+'件 · 三連複候補 '+x.trio_candidate_count+'件 · 5方式採用延べ '+selected+'件</div>';
}).join('');
auditHtml='<h3>全頭候補監査</h3><div class="notice">出走馬 '+a.runner_count+'頭。馬連ペア '+a.generated_pair_count+'/'+a.expected_pair_count+
'件、三連複 '+a.generated_trio_count+'/'+a.expected_trio_count+'件、三連単順列 '+a.generated_trifecta_order_count+'/'+a.expected_trifecta_order_count+
'件。Top5/Top8による候補除外：なし。</div><details><summary>馬別の生成・選定状況（全'+a.per_runner.length+'頭）</summary>'+runnerRows+'</details>';
}
const audit=generated.ticket_mode_audit||{};
$('generatedOutput').innerHTML='<div class="tagline"><span class="pill green">5方式生成完了</span><span class="pill gold">'+esc(generated.profile_label||'標準')+'</span><span class="pill gold">'+esc(generated.selector_version)+'</span></div>'+
'<p class="small muted">各方式最大 '+audit.max_points_per_mode+'点 / 各方式上限 ¥'+Number(audit.budget_per_mode_yen||0).toLocaleString()+
' / 5方式合計 ¥'+Number(generated.five_mode_total_stake_yen||0).toLocaleString()+'。支持値は校正済み確率ではありません。</p>'+modeHtml+auditHtml+
'<div class="notice">'+generated.warnings.map(esc).join('<br>')+'</div>';
}

"""

PRED_LIST = r"""function renderPreds(){
$('predList').innerHTML=state.preds.length?state.preds.map(p=>{
const title=R.find(x=>x.race_id===p.raceId)?.['レース名']||p.raceName||p.raceId;
const modes=p.portfolios?.ticket_modes||[];
const modeHtml=modes.map(m=>{
const rows=(m.tickets||[]).map(t=>{
const combination=t.order?t.order.join('→'):(t.horses||[]).join('-');
return '<div class="listitem"><b>'+esc(t.type_label||t.type)+'</b> '+esc(combination)+' <span class="meta">¥'+Number(t.stake_yen||0).toLocaleString()+'</span></div>';
}).join('');
return '<details><summary>'+esc(m.id)+'｜'+esc(m.label)+' '+esc(m.count)+'/'+esc(m.max_points)+'点 · ¥'+Number(m.total_stake_yen||0).toLocaleString()+'</summary>'+rows+'</details>';
}).join('');
return '<div class="listitem"><b>'+esc(title)+'</b><div class="meta">'+esc(p.created)+' · '+esc(p.version)+' · '+(p.exposed?'<span class="pill red">結果露出済み・回顧検証</span>':'<span class="pill gold">未露出申告・監査待ち</span>')+'</div><p class="small">Top5 '+esc(p.top5)+' / Top8 '+esc(p.top8)+'</p>'+(modeHtml||'<div class="meta">旧形式の保存データ</div>')+'</div>';
}).join(''):'<div class="empty">凍結予想はまだありません。</div>';
}

"""

IMPORT = r"""function importEvaluationPackage(e){
const f=e.target.files?.[0];if(!f)return;
const rd=new FileReader();
rd.onload=()=>{
try{
const x=JSON.parse(rd.result);const v=x.evaluation_package||x;
if(v.profile_id&&$('keibaRaceProfile')&&[...$('keibaRaceProfile').options].some(o=>o.value===v.profile_id))$('keibaRaceProfile').value=v.profile_id;
if(v.exposure==='yes')$('exposure').value='yes';
if(v.app!=='KeibaLabEvaluation'||![1,2].includes(v.schema)||!Array.isArray(v.top5)||!Array.isArray(v.top8)||!Array.isArray(v.scenarios)||v.scenarios.length!==3)throw Error('形式が違います');
if(v.schema===2&&Array.isArray(v.roster)&&v.roster.length>=3){
const roster=v.roster.map(x=>String(x).trim());if(new Set(roster).size!==roster.length||roster.some(x=>!x))throw Error('rosterに空欄または重複があります');
const raceId=String(v.race_id),select=$('predRace');
if(![...select.options].some(o=>o.value===raceId)){const opt=document.createElement('option');opt.value=raceId;opt.textContent=v.race_label||v.race_name||raceId;select.appendChild(opt);}
select.value=raceId;$('roster').value=roster.join(',');
if($('newRaceName'))$('newRaceName').value=v.race_label||v.race_name||'';
}else if(String(v.race_id)!==String($('predRace').value))throw Error('対象レースIDが現在の選択と一致しません');
if(v.top5.length!==5||v.top8.length!==8)throw Error('Top5は5頭、Top8は8頭必要です');
const ids=new Set(splitList('roster'));
if(ids.size&&[...v.top8,...v.top5].some(h=>!ids.has(String(h))))throw Error('Top5/Top8に出走馬一覧外の馬番があります');
const sum=v.scenarios.reduce((a,z)=>a+Number(z.probability_pct),0);
if(Math.abs(sum-100)>.01)throw Error('3シナリオの確率合計が100%ではありません');
let assessments=[];
if(v.schema===2){
if(!ids.size||!Array.isArray(v.horse_assessments)||v.horse_assessments.length!==ids.size)throw Error('schema 2は出走馬全頭分のhorse_assessmentsが必要です');
const seen=new Set();
for(const row of v.horse_assessments){
const no=String(row?.horse_no??'').trim(),score=Number(row?.third_place_survival_score);
if(!ids.has(no)||seen.has(no))throw Error('horse_assessmentsに出走馬一覧外または重複した馬番があります：'+no);
if(!Number.isFinite(score)||score<0||score>100)throw Error(no+'番のthird_place_survival_scoreは0〜100で指定してください');
seen.add(no);
}
if(seen.size!==ids.size||[...ids].some(no=>!seen.has(no)))throw Error('horse_assessmentsの馬番が出走馬一覧と一致しません');
assessments=v.horse_assessments;
}
window.KeibaLabHorseAssessments=assessments;
window.KeibaLabHorseAssessmentRaceId=String(v.race_id);
$('ratings').value=v.ratings_text||'';$('top5').value=v.top5.join(',');$('top8').value=v.top8.join(',');
$('longshot').value=v.longshot_text||'';
v.scenarios.forEach((sc,i)=>{const n=i+1;$('p'+n).value=sc.probability_pct;$('sc'+n).value=sc.description||sc.name||'';
$('s'+n+'w').value=(sc.roles?.win||[]).join(',');$('s'+n+'s').value=(sc.roles?.second||[]).join(',');$('s'+n+'t').value=(sc.roles?.third||[]).join(',');});
alert(v.schema===2?'全頭評価（第三着残存スコアを含む）を取り込みました。Top8外も候補照合します。':
'評価JSONを取り込みました。schema 1は互換取込です。第三着残存の構造化全頭評価は未搭載のため監査で不足を表示します。');
}catch(err){alert('取り込みできません：'+err.message)}
e.target.value='';
};
rd.readAsText(f);
}

"""

def main():
    if not SOURCE.is_file() or not CORE.is_file() or not PROFILE.is_file():
        raise FileNotFoundError("PWA source ZIP or selector core is missing")
    with tempfile.TemporaryDirectory(prefix="keibalab-pwa-") as temp:
        temp = Path(temp)
        with zipfile.ZipFile(SOURCE) as z:
            if z.testzip():
                raise RuntimeError("Original PWA ZIP integrity check failed")
            z.extractall(temp)
        app = temp / APP
        index_path = app / "index.html"
        index = index_path.read_text(encoding="utf-8")
        index = replace_function(index, "function generatePortfolios(){", "function renderGenerated", GENERATE)
        index = replace_function(index, "function renderGenerated", "function freeze", RENDER)
        index = replace_function(index, "function renderPreds()", "function saveResult()", PRED_LIST)
        index = replace_function(index, "function importEvaluationPackage", "async function boot", IMPORT)
        index = index.replace("$('tickets').addEventListener(", "$('tickets')&&$('tickets').addEventListener(", 1)
        index = index.replace("入力内容と3券種45点を凍結保存します。", "5方式それぞれの買い目と配分を凍結保存します。")
        index = index.replace("v0.7-draftで3券種の買い目を生成", "5方式で買い目を生成")
        index = index.replace("v0.7-draft選定ロジックのJS移植版で生成します", "5方式の独立選定エンジンで生成します")
        index = index.replace("RACING INTELLIGENCE WORKSPACE · V2.2", "RACING INTELLIGENCE WORKSPACE · V2.3")
        index = index.replace("function exportEvaluationContext(){const rid=$('predRace').value;",
            "function exportEvaluationContext(){const profileId=document.getElementById('keibaRaceProfile')?.value||'standard';const rid=$('predRace').value;")
        index = index.replace("};download(new Blob([JSON.stringify(pack,null,2)]",
            "};const profile=KeibaLabRaceProfiles.get(profileId);pack.schema=2;pack.race_profile={id:profile.id,label:profile.label,a_h_weights:profile.a_h_weights,scenario_multipliers:profile.scenario_multipliers,third_place_multiplier:profile.third_place_multiplier,notes:profile.notes,observed_patterns:profile.observed_patterns||[],provisional:true};pack.instructions.task+=' race_profileのA〜H重みを使い、全頭のA〜H個別点（各0〜100またはnull）と補正後能力順位を作る。欠損を埋めない。人気・オッズは能力評価と分離する。';pack.instructions.required.push('horse_assessments全頭分','A〜H個別点と補正後能力順位');pack.instructions.output_contract.schema=2;pack.instructions.output_contract.horse_assessments=horses.map(h=>({horse_no:String(h['馬番']),ability_rank:null,a_h_scores:{A:null,B:null,C:null,D:null,E:null,F:null,G:null,H:null},third_place_survival_score:null,evidence_gaps:['確認できない項目を記録']}));download(new Blob([JSON.stringify(pack,null,2)]")
        index = index.replace("'keiba-ai-evaluation-context-'+String(rid)+'.json')}",
            "'keiba-ai-evaluation-context-'+String(rid)+'-'+profile.id+'.json')}")
        if index.count("<script>") != 1:
            raise RuntimeError("Expected exactly one inline app script")
        index = index.replace("<script>", '<script src="./selector-core.js"></script><script src="./race-profile-core.js"></script><script>', 1)
        index = index.replace("先にv0.7-draftで3券種の買い目を生成してください", "先に全頭候補生成を実行してください")
        if "KeibaLabSelector.buildPortfolios" not in index or "candidate_audit" not in index:
            raise RuntimeError("Full-field selector did not get wired into the app")
        index_path.write_text(index, encoding="utf-8")
        (app / "selector-core.js").write_bytes(CORE.read_bytes())
        (app / "race-profile-core.js").write_bytes(PROFILE.read_bytes())
        (app / "sw.js").write_text(
            "const CACHE='keiba-lab-v2-3-five-ticket-modes-2027-01';"
            "self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./selector-core.js','./race-profile-core.js']))));"
            "self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));"
            "self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const cp=x.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return x}).catch(()=>caches.match('./index.html'))))});",
            encoding="utf-8")
        manifest = (app / "manifest.webmanifest").read_text(encoding="utf-8")
        (app / "manifest.webmanifest").write_text(manifest.replace("競馬ラボ V2.2", "競馬ラボ V2.3"), encoding="utf-8")
        readme_path = app / "README.md"
        readme = readme_path.read_text(encoding="utf-8").replace("競馬ラボ V2.2", "競馬ラボ V2.3")
        readme = readme.replace("v0.7-draft選定器のJS移植による三連複15点・三連単20点・馬連10点生成",
            "v0.9.0-five-ticket-modes選定器による5方式独立生成（ワイド支持値を別計算、全頭母集団から選定）")
        readme += """

## V2.3 全頭候補生成の修正
- Top5/Top8は能力順位・同点解消にのみ使用し、候補生成の足切りには使用しない。
- N頭の馬連はN×(N-1)/2、三連複はN×(N-1)×(N-2)/6、三連単順列はN×(N-1)×(N-2)を全件生成してから選ぶ。
- 全馬連ペア・全三連複組み合わせの採否・支持値と、全馬の第三着残存スコア・候補数・選外理由を記録する。
- KeibaLabEvaluation schema 2は全出走馬分のhorse_assessmentsとthird_place_survival_score（0〜100の相対評価スコア）を必要とする。的中確率ではない。
- schema 1は後方互換で取り込めるが、構造化全頭評価は不足として監査に表示する。
- サービスワーカーのキャッシュキーを更新し、selector-core.jsをオフラインキャッシュ対象に追加。
- 回帰テスト：node PWA_PATCH/test-five-ticket-modes.cjs、node PWA_PATCH/test-selector-core.cjs、node PWA_PATCH/test-race-profile-core.cjs、node PWA_PATCH/test-profile-selector-integration.cjs
- 重賞別プロファイル：標準／中山金杯／京都金杯。金杯プロファイルは最大8点／方式、通常は最大5点／方式。各方式の予算上限は20,000円、5方式合計上限100,000円。
- 5方式：馬連単独、ワイド単独、馬連＋ワイド、三連複複合、三連単複合。ワイドは馬連順位を流用せず、シナリオ役割重なり＋第三着残存から別スコアを算出する。
- KeibaLabEvaluation schema 2は未登録レースの馬番一覧を含められ、インポート時に一時選択肢として追加する。レース台帳・正式Replay系列への自動登録は行わない。
"""
        readme_path.write_text(readme, encoding="utf-8")
        if OUTPUT.exists():
            OUTPUT.unlink()
        with zipfile.ZipFile(OUTPUT, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as out:
            for path in sorted(app.rglob("*")):
                if path.is_file():
                    out.write(path, Path(APP) / path.relative_to(app))
    with zipfile.ZipFile(OUTPUT) as z:
        bad = z.testzip()
        required = {f"{APP}/index.html", f"{APP}/selector-core.js", f"{APP}/race-profile-core.js", f"{APP}/sw.js",
                    f"{APP}/manifest.webmanifest", f"{APP}/README.md"}
        missing = required - set(z.namelist())
        if bad or missing:
            raise RuntimeError(f"New ZIP validation failed: bad={bad}, missing={missing}")
    print(f"PASS: built {OUTPUT.name} ({OUTPUT.stat().st_size:,} bytes)")

if __name__ == "__main__":
    main()
