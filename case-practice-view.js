/* Exam-style first-year legal practice. Fresh case order, user-controlled reveal,
 * case-specific IRAC comparison and self-check; no grading pretence or essay upload.
 */
(function(root){
"use strict";
var host=document.getElementById("practice-root"),core=root.LawCaseCore;
var banks={contract:root.LawCaseData,torts:root.LawTortsCaseData,bns:root.LawBnsCaseData,constitution:root.LawConstitutionCaseData,hindu:root.LawHinduCaseData};
var transferCore=root.LawTransferCore,transferData=root.LawTransferData,caseReview=root.LawCaseReviewCore,saveWarning="";
var requested=new URLSearchParams(root.location.search).get("course");
var bankKey=Object.prototype.hasOwnProperty.call(banks,requested)?requested:"contract";
var bank=banks[bankKey];
if(!host||!core||!bank)return;
var histories={contract:new Map(),torts:new Map(),bns:new Map(),constitution:new Map(),hindu:new Map()},weakBySubject={contract:new Map(),torts:new Map(),bns:new Map(),constitution:new Map(),hindu:new Map()};
var history=histories[bankKey],weak=weakBySubject[bankKey],session=null,pos=0,analysed=0,skipped=0,mode="mixed";
var transfers=[],transferIndex=0,transferDone=0,transferSkipped=0;
try{core.verify(banks.contract);core.verify(banks.torts);core.verify(banks.bns);core.verify(banks.constitution);core.verify(banks.hindu);if(!transferCore)throw Error("Changed-facts engine unavailable.");transferCore.verify(transferData,banks);}catch(err){host.textContent="Case practice is unavailable: "+err.message;return;}
var css=document.createElement("style");css.textContent=".cp-wrap{max-width:710px;margin:0 auto;padding:9px 0 58px}.cp-wrap p{line-height:1.65;font-size:.91rem}.cp-eyebrow{font-size:.72rem;font-weight:850;letter-spacing:.055em;color:var(--muted);text-transform:uppercase}.cp-wrap h2{font-size:clamp(1.6rem,4.8vw,2rem);line-height:1.2;margin:8px 0 14px}.cp-panel{background:#fff;border:1px solid var(--line);border-radius:17px;padding:clamp(16px,4vw,24px);margin:13px 0}.cp-banner{background:#f4f6f8;border-radius:12px;padding:12px 15px;color:#243044;font-size:.84rem;line-height:1.5;margin:14px 0}.cp-button{display:block;width:100%;margin-top:12px;background:#101c2d;color:#fff;border:1px solid #101c2d;border-radius:12px;padding:12px 15px;font:inherit;font-weight:780;cursor:pointer}.cp-button.alt{background:white;color:#101c2d;border-color:var(--line)}.cp-button:focus-visible,.cp-wrap textarea:focus-visible,.cp-rubric input:focus-visible,.cp-wrap a:focus-visible{outline:3px solid #7691b3;outline-offset:3px}.cp-meta{display:flex;gap:10px;align-items:center;justify-content:space-between;color:var(--muted);font-size:.78rem;font-weight:800;margin-bottom:16px}.cp-facts{font-size:1rem!important;line-height:1.8!important;color:var(--text)}.cp-question{border-left:3px solid #1c304f;padding:8px 13px;margin:14px 0;font-weight:700}.cp-writing{display:block;font-size:.84rem;font-weight:750;margin-top:16px}.cp-writing textarea{width:100%;display:block;margin-top:9px;padding:12px;border:1px solid #b5c0ce;border-radius:12px;box-sizing:border-box;font:inherit;font-size:16px;line-height:1.6;resize:vertical;min-height:160px;background:#fff;color:var(--text)}.cp-help{font-size:.82rem;color:var(--muted);margin:16px 0}.cp-help summary{cursor:pointer;font-weight:750}.cp-error{color:#864324;font-size:.85rem;min-height:22px;margin-top:9px}.cp-model{background:#f2f5f8;border-radius:12px;padding:15px;margin:16px 0}.cp-model h3{font-size:.89rem;margin:17px 0 4px}.cp-model h3:first-child{margin-top:0}.cp-model p{margin:3px 0 12px}.cp-rubric{border:1px solid var(--line);border-radius:13px;padding:13px;margin-top:16px}.cp-rubric legend{font-size:.87rem;font-weight:800;padding:0 5px}.cp-rubric label{display:flex;gap:12px;align-items:flex-start;font-size:.85rem;line-height:1.5;margin:11px 0}.cp-rubric input{width:20px;height:20px;flex:none;accent-color:#1e4c71}.cp-result{font-size:.83rem;background:#f5f7f8;border-radius:10px;padding:12px;margin-top:10px}.cp-case-source{display:block;font-size:.82rem;color:#285988;margin:9px 0;line-height:1.5}.cp-topic{font-size:.85rem;color:var(--muted)}.cp-wrap [hidden]{display:none!important}.cp-coaching{margin:14px 0 0;background:#f1f5f8;border-radius:12px;padding:12px}.cp-coaching summary{min-height:44px;padding:9px 2px;cursor:pointer;font-size:.86rem;font-weight:760}.cp-coaching-list{padding-left:20px;margin:0}.cp-coaching-list li{line-height:1.6;font-size:.85rem;margin:8px 0;overflow-wrap:anywhere}.cp-coaching-list li:first-child{margin-top:0}.cp-coaching-list li:last-child{margin-bottom:0}.cp-rubric label{min-height:44px;padding:7px 0;cursor:pointer}.cp-rubric input{width:24px;height:24px}.cp-help summary{min-height:44px;padding:10px 2px;display:list-item}.cp-case-source{min-height:40px;padding:9px 0;overflow-wrap:anywhere}.cp-wrap button{min-height:44px}.cp-wrap h2:focus,.cp-model:focus{outline:none}.cp-wrap h2:focus-visible,.cp-model:focus-visible{outline:3px solid #7691b3;outline-offset:4px}.cp-reasoning{border:1px solid var(--line);border-radius:12px;padding:4px 13px;margin:13px 0}.cp-reasoning summary{cursor:pointer;min-height:44px;padding:10px 0;font-size:.86rem;font-weight:770}.cp-reasoning ul{padding-left:19px;margin:9px 0 13px}.cp-reasoning li{font-size:.85rem;line-height:1.65;margin:8px 0}.cp-retry-reminder{padding:11px 13px;border-left:3px solid #486988;background:#eef3f6;border-radius:0 10px 10px 0;font-size:.82rem;line-height:1.6}.cp-unit-link{font-size:.88rem;font-weight:760;display:block;margin:13px 0;border:1px solid var(--line);background:white;color:var(--text);border-radius:11px;padding:12px;width:100%;text-align:left;min-height:44px}.cp-subjects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:15px 0}.cp-subjects .cp-button{margin:0;min-height:48px;min-width:0}.cp-subjects .cp-button[aria-pressed=true]{background:#101c2d;color:white;border-color:#101c2d}@media(max-width:350px){.cp-panel{padding:14px}.cp-meta{flex-wrap:wrap}.cp-coaching{padding:10px}.cp-subjects{grid-template-columns:repeat(2,minmax(0,1fr))}.cp-subjects .cp-button:last-child{grid-column:auto}}";css.textContent+=".cp-guided-panel{border-color:#c9d3df}.cp-gp-tip{background:#f4f6f8;border-radius:12px;padding:11px 14px;font-size:.86rem;margin:10px 0}.cp-gp-step{border-top:1px solid var(--line);margin-top:16px;padding-top:12px}.cp-gp-step h3{margin:2px 0 8px}.cp-gp-q{font-weight:750;margin:6px 0}.cp-gp-opt{display:block;width:100%;text-align:left;margin:7px 0;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;min-height:46px;font:inherit;font-size:.95rem;line-height:1.4;color:inherit;cursor:pointer}.cp-gp-opt.is-right{border:2px solid #1f7a3d;background:#eef8f1}.cp-gp-opt.is-wrong{border-color:#b3261e;opacity:.6;text-decoration:line-through}.cp-gp-result{font-size:.9rem;font-weight:650;min-height:1.2em}.cp-gp-recall{border:1px solid var(--line);border-radius:12px;padding:10px 13px;margin:8px 0}.cp-gp-label{font-weight:800;margin:0 0 4px}.cp-gp-hidden{margin:0}.cp-gp-reveal{background:none;border:1px dashed #7a8696;border-radius:10px;padding:9px 12px;min-height:44px;font:inherit;font-weight:700;cursor:pointer;color:inherit}.cp-gp-opt:focus-visible,.cp-gp-reveal:focus-visible{outline:3px solid #7691b3;outline-offset:2px}.cp-gp-thinkbtn{border-style:dashed!important}.cp-gp-think{background:#f6f3ea;border:1px solid #e6dcc3;border-radius:14px;padding:12px 14px;margin:12px 0}.cp-gp-think-in{margin-top:0}.cp-gp-steps{padding-left:22px;margin:6px 0 0}.cp-gp-steps>li{margin:10px 0;line-height:1.55;font-size:.9rem}.cp-gp-steps>li>strong{display:block}.cp-gp-steps p{margin:2px 0 0!important}.cp-gp-steps ul{padding-left:18px;margin:4px 0 0}.cp-gp-steps ul li{margin:3px 0;font-size:.88rem;line-height:1.5}.cp-gp-recap{border:1px solid var(--line);background:#fff;border-radius:14px;padding:12px 14px;margin:14px 0}.cp-gp-notes{border-top:1px solid var(--line);padding:4px 0}.cp-gp-notes summary{min-height:44px;padding:10px 0;cursor:pointer;font-weight:760;font-size:.88rem;line-height:1.4}.cp-gp-notes ul{padding-left:19px;margin:4px 0 10px}.cp-gp-notes li{font-size:.86rem;line-height:1.6;margin:6px 0}";document.head.appendChild(css);
function E(parent,tag,text,cl){
 var n=document.createElement(tag);if(cl)n.className=cl;if(text!==undefined)n.textContent=String(text);
 parent.appendChild(n);return n;
}
function B(parent,text,click,alt){
 var el=E(parent,"button",text,"cp-button"+(alt?" alt":""));el.type="button";el.addEventListener("click",click);return el;
}
function reset(){session=null;pos=0;analysed=0;skipped=0;mode="mixed";transfers=[];transferIndex=0;transferDone=0;transferSkipped=0;host.replaceChildren();}
function refreshHomeCaseCount(){
 var el=document.getElementById("home-case-count");if(!el)return;
 if(!caseReview){el.textContent="75 IRAC cases · review history unavailable";return;}
 try{
  var plan=caseReview.dailyPlan(root.localStorage,banks);
  el.textContent=plan.total?(plan.due+" due today · "+plan.total+" saved for review · 75 IRAC cases"):"75 IRAC cases · 5 subjects · changed-facts";
 }catch(err){el.textContent="75 IRAC cases · saved review needs attention";}
}
function hydrateWeakCases(){
 if(!caseReview){saveWarning="Saved case review is unavailable on this version.";return;}
 try{
  Object.keys(banks).forEach(function(subject){
   var saved=caseReview.forSubject(root.localStorage,subject,banks[subject].cases);
   weakBySubject[subject].clear();
   saved.all.forEach(function(r){weakBySubject[subject].set(r.id,{status:r.status,missing:r.missing,nextAt:r.nextAt});});
  });
 }catch(err){
  saveWarning="Previously saved case-review history could not be read. It has not been reset. "+err.message;
 }
}
function saveWeakCase(c,status,missing){
 if(!caseReview){saveWarning="Case reviews remain available only during this visit.";return;}
 try{
  var record=status===null?
   (caseReview.clear(root.localStorage,bankKey,c.id),null):
   caseReview.note(root.localStorage,bankKey,c.id,status,missing);
  saveWarning="";
  refreshHomeCaseCount();
  if(record&&weak.has(c.id))weak.get(c.id).nextAt=record.nextAt;
 }catch(err){
  saveWarning="Case retry history could not be saved on this device. Existing saved data was not erased. "+err.message;
 }
}
function shell(){host.replaceChildren();return E(host,"div",undefined,"cp-wrap");}
function goHome(){root.LawAppCore.router.navigate("home");}
function courseName(){return bankKey==="torts"?"Law of Torts":bankKey==="bns"?"Criminal Law–I · BNS":bankKey==="constitution"?"Constitutional Law–I":bankKey==="hindu"?"Family Law–I · Hindu Law":"Contract–I";}
function openCourse(next){
 if(!Object.prototype.hasOwnProperty.call(banks,next))return false;
 bankKey=next;bank=banks[next];history=histories[next];weak=weakBySubject[next];dashboard();
 if(root.LawAppCore.router.current()!=="practice")root.LawAppCore.router.navigate("practice");
 return true;
}
function dashboard(){
 reset();
 var wrap=shell();
 E(wrap,"p","FIRST YEAR · "+courseName(),"cp-eyebrow");
 var dashboardTitle=E(wrap,"h2","Practise legal reasoning");
 dashboardTitle.tabIndex=-1;
 E(wrap,"p","Practise "+courseName()+" with five unfamiliar fact patterns, one from each syllabus unit. Write your own issue–rule–application–conclusion answer before reading the reference reasoning.");
 var subjects=E(wrap,"div",undefined,"cp-subjects");
 [["contract","Contract–I"],["torts","Law of Torts"],["bns","BNS · Criminal"],["constitution","Constitution"],["hindu","Hindu Law"]].forEach(function(entry){
  var btn=B(subjects,entry[1],function(){openCourse(entry[0]);},true);
  btn.setAttribute("aria-pressed",String(entry[0]===bankKey));
 });
 E(wrap,"p","These are original educational hypotheticals, not official KSLU exam papers or examiner-marked answers. Constitutional and statutory outcomes depend on current authorities and the full facts.","cp-banner");
 var panel=E(wrap,"section",undefined,"cp-panel");
 E(panel,"h3","Mixed five-case practice");
 E(panel,"p","Each set mixes five units. Completed cases count toward rotation; skipped cases remain eligible next time. Three completed sets cover all fifteen cases in this subject.");
 var daily=null;
 try{daily=caseReview&&caseReview.dailyPlan(root.localStorage,banks);}catch(err){saveWarning="Daily review history could not be read. It has not been reset. "+err.message;}
 if(daily&&daily.due>0){
  var today=E(wrap,"section",undefined,"cp-panel cp-daily-panel");
  E(today,"p","DUE CASES · ALL FIVE SUBJECTS","cp-eyebrow");
  E(today,"h3","Daily Case Review");
  E(today,"p",daily.due+" due case"+(daily.due===1?"":"s")+" across "+Object.keys(daily.bySubject).filter(function(k){return daily.bySubject[k]>0;}).length+" subject"+(Object.keys(daily.bySubject).filter(function(k){return daily.bySubject[k]>0;}).length===1?"":"s")+". The next "+daily.queue.length+" mix subjects, with the oldest due items first within each subject.");
  B(today,"Review "+daily.queue.length+" due case"+(daily.queue.length===1?"":"s")+" →",startDaily);
  E(today,"p","Scheduled for revisiting, not proof of poor legal ability. Reference answers remain hidden until you write.","cp-topic");
 }else if(daily&&daily.upcoming){
  E(wrap,"p","No saved case is due yet. Your next revisit is "+new Date(daily.nextAt).toLocaleDateString()+". You can practise early by selecting a subject below.","cp-topic");
 }
 B(panel,"Start 5 cases →",start);
 var gp=root.LawGuidedProblems&&root.LawGuidedProblems[bankKey];
 if(gp&&gp.length){
  var gpanel=E(wrap,"section",undefined,"cp-panel cp-guided-panel");
  E(gpanel,"p","STEP BY STEP · FROM KSLU PAPERS","cp-eyebrow");
  E(gpanel,"h3","Guided problems");
  var doneN=gp.filter(function(q){return guidedDone()[q.id];}).length;
  E(gpanel,"p",gp.length+" problems that keep coming back in KSLU papers. Spot the unit and the turning point, recall the rule, recap in the lesson scroll, then write and compare. "+doneN+" of "+gp.length+" done.");
  B(gpanel,"Start guided problems →",function(){guidedStart(0);});
 }
 B(panel,"Changed-facts challenge · 5 scenarios →",function(){startTransfer();},true);
 if(weak.size){
  var dueCount=Array.from(weak.values()).filter(function(x){return !x.nextAt||x.nextAt<=Date.now();}).length;
  E(panel,"p",weak.size+" saved weak or skipped case"+(weak.size===1?"":"s")+". "+dueCount+" due for a fresh attempt; others scheduled for tomorrow but available to practise sooner.","cp-topic");
 }
 if(weak.size)B(panel,"Retry "+weak.size+" weak or skipped case"+(weak.size===1?"":"s")+" →",startWeakReview,true);
 var notes=E(wrap,"details",undefined,"cp-help");
 E(notes,"summary","What is IRAC?");
 E(notes,"p","Issue: what legal question arises? Rule: which statute or principle applies? Application: connect the rule to facts for and against each side. Conclusion: give a qualified outcome.");
 B(wrap,"Back to home",goHome,true);
 E(wrap,"p","Essays and individual checkbox responses are discarded when you leave. Only case IDs, missing IRAC element names and revisit dates are saved locally and included in Profile backups. No automated grading.","cp-topic");
 if(saveWarning){var warning=E(wrap,"p",saveWarning,"cp-error");warning.setAttribute("role","status");}
 if(typeof dashboardTitle.focus==="function")dashboardTitle.focus();
}
function start(){
 session=core.select(bank,history);mode="mixed";
 pos=0;analysed=0;skipped=0;
 draw();
}
function startDaily(){
 var daily;
 try{daily=caseReview.dailyPlan(root.localStorage,banks);}catch(err){saveWarning="Daily case review is unavailable: "+err.message;dashboard();return;}
 if(!daily.queue.length){dashboard();return;}
 session=daily.queue.map(function(r){
  var match=banks[r.subject].cases.find(function(c){return c.id===r.id;});
  return {subject:r.subject,case:match};
 });
 mode="daily";pos=0;analysed=0;skipped=0;draw();
}
function currentCase(){
 var slot=session[pos];
 if(mode==="daily"){
  bankKey=slot.subject;bank=banks[bankKey];history=histories[bankKey];weak=weakBySubject[bankKey];
  return slot.case;
 }
 return slot;
}
function startWeakReview(){
 var pending=bank.cases.filter(function(c){return weak.has(c.id);});
 if(!pending.length){dashboard();return;}
 pending.sort(function(a,b){return (weak.get(a.id).nextAt||0)-(weak.get(b.id).nextAt||0);});
 session=pending.slice(0,5);mode="retry";pos=0;analysed=0;skipped=0;draw();
}
function advance(completed,checks,assessed){
 var c=currentCase();
 if(completed){
  analysed++;
  core.recordUsage(history,[c]);
  var missed=core.criteria.filter(function(key,i){return !checks[i];});
  if(!assessed){weak.set(c.id,{status:"not self-assessed",missing:[]});saveWeakCase(c,"not self-assessed",[]);}
  else if(missed.length){weak.set(c.id,{status:"self-identified gaps",missing:missed});saveWeakCase(c,"self-identified gaps",missed);}
  else {weak.delete(c.id);saveWeakCase(c,null,[]);}
 }else{
  skipped++;
  if(!weak.has(c.id)){weak.set(c.id,{status:"skipped",missing:[]});saveWeakCase(c,"skipped",[]);}
 }
 pos++;if(pos>=session.length)finish();else draw();
}
function draw(){
 var c=currentCase();
 var wrap=shell();
 E(wrap,"p",mode==="retry"?"SECOND ATTEMPT · NO ANSWER HINTS":mode==="daily"?"DAILY REVIEW · DELAYED RETRIEVAL":"EXAM PRACTICE · NO TOPIC HINTS","cp-eyebrow");
 var box=E(wrap,"article",undefined,"cp-panel");
 var meta=E(box,"div",undefined,"cp-meta");
 E(meta,"span","Case "+(pos+1)+" / "+session.length);E(meta,"span",courseName());
 var heading=E(box,"h2","Read the facts");heading.tabIndex=-1;
 E(box,"p",c.facts,"cp-facts");
 E(box,"p",c.task,"cp-question");
 if(mode==="retry"||mode==="daily"){
  E(box,"p","Try again from memory before opening the reference. Your earlier answer is not shown or saved.","cp-topic");
  var earlier=weak.get(c.id);
  var reminder=earlier?core.revisitReminder(earlier):[];
  if(reminder.length)E(box,"p","Last time you wanted to improve: "+reminder.map(function(x){return x==="application"?"applying the facts":x;}).join(", ")+". Identify the legal rule independently before comparing.","cp-retry-reminder");
 }
 var help=E(box,"details",undefined,"cp-help");
 E(help,"summary","Need an answer structure?");
 E(help,"p","Issue · Rule · Application · Conclusion. Identify both supporting facts and possible limitations. The exact statute is deliberately hidden until review.");
 var reasoning=E(box,"details",undefined,"cp-reasoning");
 E(reasoning,"summary","Improve your fact analysis (optional)");
 var prompts=E(reasoning,"ul");
 core.reasoningPrompts().forEach(function(prompt){E(prompts,"li",prompt);});
 E(reasoning,"p","These questions provide structure only; no statutory rule or answer is revealed.","cp-topic");
 var label=E(box,"label","Write your legal analysis","cp-writing");
 var draft=E(label,"textarea");draft.rows=7;draft.maxLength=4200;
 draft.placeholder="Issue:\nRule:\nApplication:\nConclusion:";
 var warning=E(box,"p","","cp-error");warning.setAttribute("role","status");warning.setAttribute("aria-live","polite");
 var button=B(box,"Reveal reference reasoning →",function(){
  if(draft.value.trim().length<40){warning.textContent="Write at least a short legal explanation (40 characters) before comparing.";return;}
  button.hidden=true;draft.readOnly=true;warning.textContent="";
  if(root.LawPoints)root.LawPoints.award("case:"+bankKey+":"+c.id,15);
  model.hidden=false;rubric.hidden=false;finishBtn.hidden=false;skip.hidden=true;
  if(typeof model.focus==="function")model.focus();
 });
 var model=E(box,"section",undefined,"cp-model");model.hidden=true;model.tabIndex=-1;
 E(model,"p",courseName()+" · Unit "+["","I","II","III","IV","V"][c.unit]+" · "+c.title,"cp-eyebrow");
 ["issue","rule","application","conclusion"].forEach(function(key){
  E(model,"h3",key[0].toUpperCase()+key.slice(1));
  E(model,"p",c.outline[key]);
 });
 E(model,"h3","Common mistake");E(model,"p",c.trap);
 var depth=E(model,"details",undefined,"cp-reasoning");
 E(depth,"summary","Check evidence and the opposing argument");
 E(depth,"h3","What factual reasoning matters?");E(depth,"p",c.outline.application);
 E(depth,"h3","What weakens a simplistic answer?");E(depth,"p",c.trap);
 E(depth,"p","A correct legal answer should address supporting facts, limitations and possible alternative interpretations; this is a reference, not a scored essay.","cp-topic");
 E(model,"p","Reference analysis only. Alternative legally sound conclusions may be justified by additional facts or authorities.","cp-topic");
 var refs=E(model,"details",undefined,"cp-help");E(refs,"summary","Open source judgments and legislation");
 c.sourceIds.forEach(function(id){
  var src=bank.sources[id],link=E(refs,"a",src.title+" ↗","cp-case-source");
  link.href=src.url;link.target="_blank";link.rel="noopener noreferrer";
 });
 var study=B(model,"Study this KSLU syllabus unit →",function(){
  var target=core.syllabusTarget(bankKey,c.unit);
  if(!weak.has(c.id)){
   weak.set(c.id,{status:"not self-assessed",missing:[]});
   saveWeakCase(c,"not self-assessed",[]);
  }
  if(typeof root.openSyllabusUnit==="function")root.openSyllabusUnit(target.semester,target.subject,target.unit);
 },true);
 study.classList.add("cp-unit-link");
 E(model,"p","Opening the syllabus closes this unsaved essay. The case remains in your saved revisit list unless you already marked it complete.","cp-topic");
 var rubric=E(box,"fieldset",undefined,"cp-rubric");rubric.hidden=true;
 E(rubric,"legend","Self-check your answer (not a grade)");
 var markers=[
   ["issue","I identified the central legal question."],
   ["rule","I identified the applicable statutory provision or principle."],
   ["application","I applied specific facts and addressed a possible limitation."],
   ["conclusion","I reached a qualified conclusion supported by my reasoning."]
 ];
 var picks=[],assessed=false;
 markers.forEach(function(item){
  var label=E(rubric,"label"),input=E(label,"input");input.type="checkbox";
  picks.push(input);E(label,"span",item[1]);
 });
 var status=E(rubric,"p","Tick only the elements you included. Leave the checklist untouched if you prefer not to assess; the case will be flagged for review.","cp-result");
 status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 var guidance=E(rubric,"details",undefined,"cp-coaching");
 var guidanceTitle=E(guidance,"summary","Review suggestions for missed elements");
 var tips=E(guidance,"ul",undefined,"cp-coaching-list");
 function update(){
  var checks=picks.map(function(x){return x.checked;});
  var n=checks.filter(Boolean).length;
  status.textContent=n+" of 4 elements self-checked. Not an examination mark.";
  tips.replaceChildren();
  var missing=core.missingGuidance(c,checks);
  guidanceTitle.textContent=missing.length?"Review "+missing.length+" unchecked IRAC element"+(missing.length===1?"":"s"):"All four IRAC elements self-checked";
  if(!missing.length){
   E(tips,"li","All four criteria selected. Confirm they appear in your original answer before moving on.");
  } else {
   missing.forEach(function(tip){E(tips,"li",tip.message);});
  }
 }
 picks.forEach(function(p){p.addEventListener("change",function(){assessed=true;update();});});
 update();
 var finishBtn=B(box,"Next case →",function(){advance(true,picks.map(function(x){return x.checked;}),assessed);});finishBtn.hidden=true;
 var skip=B(wrap,"Skip case",function(){advance(false);},true);
 B(wrap,"End practice",dashboard,true);
 if(typeof heading.focus==="function")heading.focus();
}
/* v102 Guided problems: read → spot the unit → spot the turning point → remember → recap in scroll →
   write IRAC (kept only while this screen is open, like all practice essays) → compare and self-check.
   Only the IDs of checked problems are saved. */
function guidedDone(){return root.LawGuidedStore?root.LawGuidedStore.done():{};}
function gpSession(code){var m=/^(\d{4})-(\d{2})$/.exec(code);if(!m)return code;return ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m[2]]+" "+m[1];}
function gpChoice(parent,q,options,answer,why,onDone){
 var box=E(parent,"div",undefined,"cp-gp-choice");
 E(box,"p",q,"cp-gp-q");
 var res=E(box,"p","","cp-gp-result");res.setAttribute("role","status");res.setAttribute("aria-live","polite");
 var btns=[],order=options.map(function(_,k){return k;});
 for(var k=order.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=order[k];order[k]=order[j];order[j]=t;}
 order.forEach(function(i){
  var text=options[i];
  var b=E(box,"button",text,"cp-gp-opt");b.type="button";btns.push(b);
  b.addEventListener("click",function(){
   if(box.dataset.done)return;
   if(i===answer){
    box.dataset.done="1";b.classList.add("is-right");btns.forEach(function(x){x.disabled=true;});
    res.textContent="✓ Right. "+why;onDone();
   }else{
    b.classList.add("is-wrong");b.disabled=true;res.textContent="Not this one — think again.";
   }
  });
 });
 box.insertBefore(res,null);
 return box;
}
function guidedStart(i){
 var list=root.LawGuidedProblems&&root.LawGuidedProblems[bankKey];
 if(!list||!list.length){dashboard();return;}
 if(i>=list.length){guidedEnd(list);return;}
 var q=list[i],wrap=shell();
 E(wrap,"p","GUIDED · "+courseName().toUpperCase(),"cp-eyebrow");
 var box=E(wrap,"article",undefined,"cp-panel");
 var meta=E(box,"div",undefined,"cp-meta");
 E(meta,"span","Problem "+(i+1)+" / "+list.length);
 E(meta,"span","Asked "+(q.sessions.length>1?q.sessions.length+" times":"once")+" · "+q.sessions.map(gpSession).join(", "));
 var heading=E(box,"h2","Read the problem");heading.tabIndex=-1;
 E(box,"p",q.facts,"cp-facts");
 var ask=E(box,"p",undefined,"cp-question");E(ask,"strong","Question: ");ask.appendChild(document.createTextNode(q.ask));
 var tip=E(box,"p",undefined,"cp-gp-tip");E(tip,"strong","Step 1 · Read. ");tip.appendChild(document.createTextNode("Read the last line first — it tells you what to answer. Then read the facts again and note who did what, and in what order."));
 var thinkBtn=B(box,"🧠 Stuck? Show me how to think",function(){thinkTop.hidden=false;thinkBtn.hidden=true;if(typeof thinkTop.focus==="function")thinkTop.focus();},true);
 thinkBtn.classList.add("cp-gp-thinkbtn");
 var thinkTop=E(box,"section",undefined,"cp-gp-think");thinkTop.hidden=true;thinkTop.tabIndex=-1;gpThink(thinkTop,q);
 function step(n,title){var sec=E(box,"section",undefined,"cp-gp-step");E(sec,"p","STEP "+n,"cp-eyebrow");E(sec,"h3",title);return sec;}
 var s2=step(2,"Which unit is this from?");
 var s3=step(3,"Spot the turning point");s3.hidden=true;
 var s4=step(4,"Remember first, then check");s4.hidden=true;
 var s5=step(5,"Write your answer");s5.hidden=true;
 gpChoice(s2,"Pick the unit:",q.units,q.unitA,q.unitWhy,function(){s3.hidden=false;});
 gpChoice(s3,q.turn.q,q.turn.o,q.turn.a,q.turn.why,function(){s4.hidden=false;s5.hidden=false;});
 E(s4,"p","Say each one in your head before you tap it.","cp-topic");
 q.remember.forEach(function(r){
  var row=E(s4,"div",undefined,"cp-gp-recall");
  E(row,"p",r[0],"cp-gp-label");
  var hid=E(row,"p",r[1],"cp-gp-hidden");hid.hidden=true;
  var show=E(row,"button","Tap to check","cp-gp-reveal");show.type="button";
  show.addEventListener("click",function(){hid.hidden=false;show.hidden=true;});
 });
 if(root.LessonScroll&&root.LessonScroll.has&&root.LessonScroll.has(q.scroll.id)){
  var rec=B(s4,"📜 Recap this in the lesson scroll",function(){
   var at=gpFindCard(q.scroll.id,q.scroll.find);
   root.LessonScroll.open(q.scroll.id,{doneLabel:"Back to the problem ✓",onClose:function(){if(typeof rec.focus==="function")rec.focus();}},at);
  },true);
  rec.classList.add("cp-gp-scroll");
  E(s4,"p","The scroll opens on the right screen. Close it to come back here.","cp-topic");
 }
 var label=E(s5,"label","Issue → Rule → Application → Conclusion","cp-writing");
 var draft=E(label,"textarea");draft.rows=8;draft.maxLength=4200;
 draft.placeholder="Issue: The issue is whether…\nRule: Under Section…\nApplication: In the present case…\nConclusion: Hence…";
 E(s5,"p","Your answer stays while this screen is open (also when you visit the scroll). It is not saved after you leave.","cp-topic");
 var warn=E(s5,"p","","cp-error");warn.setAttribute("role","status");
 var model=E(box,"section",undefined,"cp-model");model.hidden=true;model.tabIndex=-1;
 var reveal=B(s5,"Check my answer →",function(){
  if(draft.value.trim().length<40){warn.textContent="Write at least a few lines (40 characters) before checking.";return;}
  warn.textContent="";reveal.hidden=true;model.hidden=false;draft.readOnly=true;
  if(root.LawGuidedStore&&root.LawGuidedStore.mark(q.id)&&root.LawPoints)root.LawPoints.award("guided:"+q.id,15);
  if(typeof model.focus==="function")model.focus();
 });
 var thinkModel=E(model,"div",undefined,"cp-gp-think cp-gp-think-in");gpThink(thinkModel,q);
 E(model,"p","✍️ MODEL ANSWER · IRAC","cp-eyebrow");
 ["issue","rule","application","conclusion"].forEach(function(k){E(model,"h3",k[0].toUpperCase()+k.slice(1));E(model,"p",q.answer[k]);});
 gpRecap(model,q);
 var rub=E(model,"fieldset",undefined,"cp-rubric");
 E(rub,"legend","Did your answer do these? (not a grade)");
 q.check.concat(["I wrote all four parts: Issue, Rule, Application, Conclusion."]).forEach(function(t){var l=E(rub,"label"),inp=E(l,"input");inp.type="checkbox";E(l,"span",t);});
 E(model,"p","A teaching outline, not an official KSLU answer key. Your words can differ — the method should not.","cp-topic");
 B(model,i+1<list.length?"Next problem →":"Finish",function(){guidedStart(i+1);});
 B(wrap,"Back to Case Practice",dashboard,true);
 if(typeof heading.focus==="function")heading.focus();
}
/* v104: think-aloud walkthrough (7 steps) built from the problem and LawGuidedThinking. */
function gpThink(parent,q){
 var t=(root.LawGuidedThinking||{})[q.id];
 E(parent,"p","🧠 HOW TO THINK","cp-eyebrow");
 var ol=E(parent,"ol",undefined,"cp-gp-steps");
 function item(title,text,list){var li=E(ol,"li");E(li,"strong",title);if(text)E(li,"p",text);if(list){var ul=E(li,"ul");list.forEach(function(x){E(ul,"li",x);});}return li;}
 item("Read the last line first","“"+q.ask+"”"+(t&&t.frame?" — "+t.frame:""));
 if(t&&t.facts)item("Mark the key facts","",t.facts);
 item("Find the unit",q.units[q.unitA]+". "+q.unitWhy);
 item("Recall the rule","",q.remember.map(function(r){return r[0]+": "+r[1];}));
 item("Spot the turning point",q.turn.o[q.turn.a]+". "+q.turn.why);
 if(t&&t.apply)item("Apply the rule to the facts",t.apply);
 item("Give a clear verdict",q.answer.conclusion);
}
function gpLesson(id){
 var paths=[];if(root.TORTS_PATH)paths.push({name:"Torts Path",data:root.TORTS_PATH});
 (root.LAW_PATHS||[]).forEach(function(p){if(p&&p.data)paths.push({name:p.name,data:p.data});});
 for(var i=0;i<paths.length;i++){var units=paths[i].data.units||[];for(var j=0;j<units.length;j++){var ls=units[j].lessons||[];for(var k=0;k<ls.length;k++){if(ls[k].id===id)return {path:paths[i].name,unit:units[j],lesson:ls[k]};}}}
 return null;
}
function gpSyllabus(q){
 try{
  if(typeof KSLU_FIRST_SEMESTER==="undefined")return null;
  var match={constitution:/^Constitutional Law/,contract:/^Contract/,torts:/^Law of Torts/,hindu:/^Family Law/,bns:/^Criminal Law/}[bankKey];
  var subs=KSLU_FIRST_SEMESTER.courses||[];
  for(var i=0;i<subs.length;i++){if(match&&match.test(subs[i].name)){var u=subs[i].units[(q.kslu||q.unit)-1];return u?{subject:subs[i].name,unit:u}:null;}}
 }catch(e){}
 return null;
}
function gpScreenLabel(id,at){
 var L=root.LESSON_SCROLLS&&root.LESSON_SCROLLS[id],c=L&&L.cards[at];if(!c)return "the start";
 if(c.k==="casecard"){var st=root.LESSON_SCROLLS["case-"+c.id];return st?"the case card: "+st.title:"the case card";}
 return "“"+(c.h||c.w||L.title)+"”";
}
function gpRecap(parent,q){
 var box=E(parent,"section",undefined,"cp-gp-recap");
 E(box,"p","📚 RECAP — BACK TO YOUR NOTES","cp-eyebrow");
 var info=gpLesson(q.scroll.id);
 if(info){
  var d=E(box,"details",undefined,"cp-gp-notes");
  E(d,"summary","📖 Lesson notes: "+info.lesson.title);
  E(d,"p",info.path+" · "+info.unit.title+(info.unit.sub?" — "+info.unit.sub:""),"cp-topic");
  var ul=E(d,"ul");(info.lesson.notes||[]).forEach(function(n){E(ul,"li",n);});
 }
 if(root.LessonScroll&&root.LessonScroll.has&&root.LessonScroll.has(q.scroll.id)){
  var at=gpFindCard(q.scroll.id,q.scroll.find);
  var sb=B(box,"📜 Open the scroll at "+gpScreenLabel(q.scroll.id,at),function(){root.LessonScroll.open(q.scroll.id,{doneLabel:"Back to the problem ✓",onClose:function(){if(typeof sb.focus==="function")sb.focus();}},at);},true);
  sb.classList.add("cp-gp-scroll");
 }
 var sy=gpSyllabus(q);
 if(sy){
  var d2=E(box,"details",undefined,"cp-gp-notes");
  E(d2,"summary","🗂 KSLU syllabus: "+sy.unit.unit+" — "+sy.unit.title);
  E(d2,"p",sy.unit.text,"cp-topic");
 }
}
function gpFindCard(id,find){
 try{
  var L=root.LESSON_SCROLLS&&root.LESSON_SCROLLS[id];if(!L||!find)return 0;
  for(var k=0;k<L.cards.length;k++){var c=L.cards[k];if(c.id===find||c.h===find||c.w===find)return k;}
  for(k=0;k<L.cards.length;k++){if(JSON.stringify(L.cards[k]).indexOf(find)>=0)return k;}
 }catch(e){}
 return 0;
}
function guidedEnd(list){
 var wrap=shell();
 E(wrap,"p","GUIDED · "+courseName().toUpperCase(),"cp-eyebrow");
 var h=E(wrap,"h2","Set complete");h.tabIndex=-1;
 var done=guidedDone(),n=list.filter(function(q){return done[q.id];}).length;
 E(wrap,"p",n+" of "+list.length+" guided problems checked. Now try the exam-style cases, where the topic is hidden — just like the real paper.");
 B(wrap,"Start 5 exam-style cases →",start);
 B(wrap,"Back to Case Practice",dashboard,true);
 if(typeof h.focus==="function")h.focus();
}
function finish(){
 var wrap=shell(),box=E(wrap,"section",undefined,"cp-panel");
 E(box,"p","PRACTICE SESSION COMPLETE","cp-eyebrow");
 var finishedTitle=E(box,"h2","You finished the set");finishedTitle.tabIndex=-1;
 E(box,"p",analysed+" case"+(analysed===1?"":"s")+" compared with reference reasoning; "+skipped+" skipped. Skips do not count as completed learning. No essay grade was assigned.");
 E(box,"p","Your weak-case list carries over to future visits and Profile backups. Retry starts with the earliest scheduled cases, and the answer remains hidden until you attempt it again.","cp-topic");
 if(mode==="daily")E(box,"p","Daily review mixed due cases across your subjects. Only your self-identified missing IRAC elements and revisit dates are saved; this is not an automatic evaluation.","cp-topic");
 if(saveWarning){var warning=E(box,"p",saveWarning,"cp-error");warning.setAttribute("role","status");}
 if(mode==="retry"&&session&&session.length){
  B(box,"Try changed facts from these units →",function(){startTransfer(session.map(function(c){return c.id;}));});
 }
 if(weak.size){
  E(box,"p",weak.size+" case"+(weak.size===1?" needs":"s need")+" another attempt: skipped, not self-checked, or marked incomplete in your own IRAC checklist.","cp-topic");
  B(box,"Retry "+weak.size+" weak or skipped case"+(weak.size===1?"":"s")+" →",startWeakReview);
 }else E(box,"p","No cases currently flagged for a retry. This does not certify exam mastery.","cp-topic");
 if(mode==="daily")B(box,"See remaining daily reviews →",dashboard,true);
 B(box,"Try a different set →",start);
 B(box,"Return to practice overview",dashboard,true);
 B(wrap,"Home",goHome,true);
 if(typeof finishedTitle.focus==="function")finishedTitle.focus();
}

function startTransfer(parentIds){
 try{transfers=transferCore.select(transferData,banks,bankKey,parentIds);}
 catch(err){host.textContent="Changed-facts practice is unavailable: "+err.message;return;}
 transferIndex=0;transferDone=0;transferSkipped=0;mode="transfer";showTransfer();
}
function showTransfer(){
 var prompt=transfers[transferIndex];
 if(!prompt){finishTransfer();return;}
 var original=bank.cases.find(function(x){return x.id===prompt.parentId;});
 var wrap=shell();
 E(wrap,"p","CHANGED FACTS · TRANSFER THE RULE","cp-eyebrow");
 var box=E(wrap,"article",undefined,"cp-panel");
 E(box,"p","Scenario "+(transferIndex+1)+" of "+transfers.length+" · "+courseName(),"cp-topic");
 var heading=E(box,"h2","What changes this time?");heading.tabIndex=-1;
 E(box,"p",prompt.changedFacts,"cp-facts");
 E(box,"p",prompt.question,"cp-question");
 E(box,"p","Explain the factual difference, the legal rule and how the outcome may change. The comparison remains hidden until you attempt it.","cp-topic");
 var label=E(box,"label","Your changed-facts analysis","cp-writing");
 var essay=E(label,"textarea");essay.rows=5;essay.maxLength=2400;essay.placeholder="Changed fact:\nApplicable rule:\nWhy the outcome may change:";
 var notice=E(box,"p","","cp-error");notice.setAttribute("role","status");notice.setAttribute("aria-live","polite");
 var reveal=B(box,"Compare with transfer reasoning →",function(){
  if(essay.value.trim().length<40){notice.textContent="Explain the changed fact and legal rule in at least 40 characters before comparing.";return;}
  essay.readOnly=true;reveal.hidden=true;notice.textContent="";
  if(root.LawPoints)root.LawPoints.award("transfer:"+bankKey+":"+(prompt.id||prompt.parentId),10);
  model.hidden=false;next.hidden=false;skip.hidden=true;
  if(typeof model.focus==="function")model.focus();
 });
 var model=E(box,"section",undefined,"cp-model cp-transfer-model");model.hidden=true;model.tabIndex=-1;
 E(model,"p","Compared with "+original.title+" · Unit "+["","I","II","III","IV","V"][original.unit],"cp-eyebrow");
 E(model,"h3","Rule");E(model,"p",prompt.rule);
 E(model,"h3","Why the changed fact matters");E(model,"p",prompt.application);
 E(model,"h3","Mistake to avoid");E(model,"p",prompt.trap);
 E(model,"p","Reference reasoning only, not an examination grade or guaranteed court outcome. Other facts may matter.","cp-topic");
 var refs=E(model,"details",undefined,"cp-help");E(refs,"summary","Primary judgments and legislation");
 original.sourceIds.forEach(function(id){
  var src=bank.sources[id];if(!src)return;
  var link=E(refs,"a",src.title+" ↗","cp-case-source");
  link.href=src.url;link.target="_blank";link.rel="noopener noreferrer";
 });
 var next=B(box,transferIndex===transfers.length-1?"Finish transfer practice →":"Next changed fact →",function(){transferDone++;transferIndex++;showTransfer();});next.hidden=true;
 var skip=B(wrap,"Skip changed fact",function(){transferSkipped++;transferIndex++;showTransfer();},true);
 B(wrap,"End changed-facts practice",dashboard,true);
 if(typeof heading.focus==="function")heading.focus();
}
function finishTransfer(){
 var wrap=shell(),box=E(wrap,"section",undefined,"cp-panel");
 E(box,"p","TRANSFER PRACTICE COMPLETE","cp-eyebrow");
 var title=E(box,"h2","You tested changed facts");title.tabIndex=-1;
 E(box,"p",transferDone+" scenario"+(transferDone===1?"":"s")+" compared with reference reasoning; "+transferSkipped+" skipped.","cp-topic");
 E(box,"p","This immediate self-check does not certify mastery or delayed retention. No written answer was saved.","cp-topic");
 B(box,"Return to Case Practice",dashboard);
 B(box,"Another changed-facts set",function(){startTransfer();},true);
 if(typeof title.focus==="function")title.focus();
}

hydrateWeakCases();
refreshHomeCaseCount();
root.LawCasePracticeUI={show:dashboard,reset:reset,open:openCourse};
root.LawAppCore.router.subscribe(function(route){
 if(route==="practice")dashboard();
 else if(session||transfers.length)reset(); /* Drop essays from the page, preserve only validated case-level revisit records. */
});
if(root.LawAppCore.router.current()==="practice")dashboard();
})(typeof window!=="undefined"?window:globalThis);
