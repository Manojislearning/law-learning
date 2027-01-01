/* Focused KSLU syllabus: Year / Semester / Subject / Unit / Topic */
(function(){
"use strict";
var host=document.getElementById("syllabus-detail");
if(!host||typeof KSLU_FIRST_SEMESTER==="undefined")return;
var sheet=document.createElement("style");sheet.textContent="\n#syllabus-view>.section-head{display:none!important}\n#syllabus-detail{max-width:670px;margin:0 auto;padding:4px 0 42px}\n.sf-top{margin:7px 0 22px;display:flex;align-items:center;gap:11px}\n.sf-back{background:white;border:1px solid var(--line);border-radius:11px;min-width:41px;height:41px;color:var(--text);font:inherit;font-weight:750;cursor:pointer}\n.sf-headings{min-width:0;flex:1}\n.sf-eyebrow{font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:800;margin:0 0 4px}\n.sf-title{font-size:clamp(1.55rem,5vw,2rem);line-height:1.18;letter-spacing:-.02em;margin:0}\n.sf-sub{font-size:.85rem;line-height:1.52;color:var(--muted);margin:0 0 17px}\n.sf-choice{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;min-height:70px;background:#fff;border:1px solid var(--line);border-radius:15px;text-align:left;padding:16px;margin-bottom:10px;cursor:pointer;color:var(--text);font:inherit;box-shadow:0 4px 17px rgba(13,19,33,.025)}\n.sf-choice strong{display:block;font-size:1rem;line-height:1.38}\n.sf-choice small{display:block;color:var(--muted);font-size:.77rem;margin-top:5px;line-height:1.4}\n.sf-choice>span:last-child{font-size:1.4rem;color:var(--muted);flex:none}\n.sf-choice:focus-visible{outline:3px solid #7991ac;outline-offset:2px}\n.sf-pill{display:inline-block;font-size:.73rem;font-weight:750;padding:6px 10px;border-radius:8px;background:#eef0f4;color:var(--text);margin:0 5px 9px 0}\n.sf-info{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;margin:14px 0;line-height:1.63;font-size:.92rem}\n.sf-info p{margin:6px 0}\n.sf-info h3{font-size:1rem;margin:0 0 8px}\n.sf-note{color:var(--muted);font-size:.82rem;line-height:1.6;margin:16px 0}\n.sf-learnword{display:inline-block;border:1px solid var(--line);background:#f7f8fa;border-radius:10px;padding:9px 12px;font:inherit;font-size:.8rem;font-weight:700;color:var(--text);margin:4px 5px 4px 0;cursor:pointer}\n.sf-footer{border-top:1px solid var(--line);margin-top:25px;padding-top:16px}\n@keyframes sf-from-right{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:translateX(0)}}\n@keyframes sf-from-left{from{opacity:0;transform:translateX(-22px)}to{opacity:1;transform:translateX(0)}}\n@media(prefers-reduced-motion:no-preference){.sf-screen.forward{animation:sf-from-right .25s cubic-bezier(.2,.7,.2,1) both}.sf-screen.backward{animation:sf-from-left .25s cubic-bezier(.2,.7,.2,1) both}}\n";document.head.appendChild(sheet);
var sourceStyle=document.createElement("style");
sourceStyle.textContent='.sf-sources{border:1px solid var(--line);border-radius:12px;background:#fff;margin:14px 0}.sf-sources summary{font-size:.83rem;font-weight:750;padding:13px;cursor:pointer}.sf-sources-body{border-top:1px solid var(--line);padding:11px 14px}.sf-sources-body p{color:var(--muted);font-size:.8rem;line-height:1.6}.sf-sources-body a{display:block;font-size:.83rem;line-height:1.5;color:#265b90;text-decoration:underline;margin:10px 0}.sf-source-warning{border-left:3px solid #ad6324;background:#fff5e8;color:#70440d;border-radius:0 9px 9px 0;padding:12px;font-size:.81rem;line-height:1.5;margin:12px 0}';
document.head.appendChild(sourceStyle);
var dashboardStyle=document.createElement("style");
dashboardStyle.textContent='.sf-act{font-size:1.15rem;margin:24px 0 10px}.sf-source-entry{border-top:1px solid var(--line);padding-top:18px;margin-top:20px}.sf-source-entry .sf-choice{margin-top:8px}.sf-source-link{display:block;font-size:.9rem;line-height:1.5;font-weight:650;margin:13px 0;color:#275a8a;text-decoration:underline}.sf-source-small{font-size:.8rem!important;color:var(--muted)}';
document.head.appendChild(dashboardStyle);
var auditStyle=document.createElement("style");
auditStyle.textContent='.sf-audit-proof{background:#fff;border:1px solid var(--line);border-left:3px solid #355878;border-radius:12px;padding:15px 17px;margin:13px 0;font-size:.87rem;line-height:1.6}.sf-audit-proof p{margin:9px 0}.sf-audit-proof .sf-audit-head{font-size:.87rem}.sf-audit-proof .sf-source-link{margin-top:12px}.sf-source-small{overflow-wrap:anywhere}';
document.head.appendChild(auditStyle);


host.replaceChildren();
var statePath=[],direction="forward";
var requestedLesson=new URLSearchParams(location.search).get("learn");
if(location.hash==="#syllabus"&&["contract1-unit1","contract1-unit2","contract1-unit3","contract1-unit4","contract1-unit5"].includes(requestedLesson)){
 var requestedUnit=Number(requestedLesson.slice(-1))-1;
 statePath=[{level:"year",value:1},{level:"semester",value:1},{level:"subject",value:1},{level:"unit",value:requestedUnit},{level:"guided",value:0}];
}

/* A direct link can open the source dashboard without five menu taps. */
if(location.hash==="#syllabus"&&new URLSearchParams(location.search).get("sources")==="1")statePath=[{level:"source",value:true}];
var otherSemesters={"2":["Constitutional Law – II","Contract – II","Labour Law – I","Property Law","Family Law – II: Mohammedan Law & Indian Succession Act","Kanoonu Kannada / Kannada Kali"],"3":["Jurisprudence","Labour Law – I","Law of Taxation","Criminal Law – II: Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023"],"4":["Public International Law","Optional I: Human Rights Law and Practice / Insurance Law","Optional II: Banking Law / Right to Information","Clinical I: Professional Ethics and Professional Accounting System","Clinical II: Alternative Dispute Resolution Systems"],"5":["Company Law","Civil Procedure Code and Limitation Act","Optional III: Intellectual Property Rights I / Penology & Victimology","Optional IV: Interpretation of Statutes and Principles of Legislation / Competition Law","Clinical III: Drafting, Pleading and Conveyance"],"6":["Bharatiya Sakshya Adhiniyam (BSA), 2023","Environmental Law","Optional V: Intellectual Property Rights II / White Collar Crimes","Optional VI: Land Law / Law relating to International Trade Economics","Clinical IV: Moot Court Exercise and Internship"]};
/* Case story scrolls by subject, then unit (ids are LESSON_SCROLLS keys without "case-").
   A case that matters in two units is listed in both. Every new case story should be added here. */
var caseUnits=[
 [
  ["kesavananda"],
  ["con-ajayhasia","con-bhikaji","con-golaknath","kesavananda","con-minerva","anwarali","con-dalmia","royappa","maneka","con-nargesh","navtej","con-josephshine","shayara","con-veeraswamy"],
  ["champakam","con-indra","shreya"],
  ["con-selvi","maneka","puttaswamy","con-shirurmutt","con-sabarimala"],
  ["con-tmapai","con-admjabalpur","con-vidyadevi","champakam","con-minerva"]
 ],
 [
  ["carlill","lalman","harvey","boots","hydewrench","adamslindsell","byrnevantienhoven","felthouse","bhagwandas","chinnaya","ctr-durga","ctr-tweddle"],
  ["mohori","ctr-chikham","ctr-derry"],
  ["taylor","satyabrata","ctr-hochster"],
  ["hadley","fatehchand","bkmondal"],
  ["lumleywagner"]
 ],
 [
  ["ashby","gloucester","bhimsingh","bradford"],
  ["hall","smithbaker","haynes","nichols","stanley","vaughan","century","limpus","lloyd","vidyawati","kasturilal","rudulsah","nilabati"],
  ["donoghue","byrne","subhagwanti","polemis","wagonmound","rylands","mcmehta"],
  ["stephens","bird","meering","lumley","quinn"],
  ["ima"]
 ],
 [
  ["fam-yagna"],
  ["sarla","fam-seema","sarojrani","fam-dastane","amardeep","shilpa"],
  ["vineeta"],
  ["vineeta","fam-tulasamma"],
  ["githa"]
 ],
 [
  ["bns-mayer","bns-chirangi","bns-khora","bns-sitaram","bns-dudley","bns-mnaghten","bns-kanbi","bns-ulla","bns-tunda","bns-yogendra","bns-jamesmartin","bns-bhimdeo"],
  ["bns-sanju","bns-abhayanand","bns-arnesh"],
  ["bns-govinda","bns-nanavati","bns-varadarajan"],
  ["bns-kedarnath","bns-mohdibrahim"],
  ["bns-pyarelal","bns-pratibharani","bns-subramanian"]
 ]
];
/* Contract–I sections to know by number, grouped by Act. Each row: section, name, simple meaning, story or case. */
var contractSections=[
 ["Section 2(h)","What a contract is","An agreement enforceable by law is a contract.","Learn this line word for word."],
 ["Section 10","Essentials of a valid contract","Free consent, competent parties, lawful consideration, lawful object, and not declared void.","Mohori Bibee: a minor is not competent."],
 ["Section 13","Consent","Both sides agree on the same thing in the same sense.","Same thing, same sense."],
 ["Section 14","Free consent","Consent not caused by coercion, undue influence, fraud, misrepresentation or mistake.","Five things spoil consent."],
 ["Section 15","Coercion","Getting consent by doing or threatening an act forbidden by the penal law, or by unlawfully holding property.","\u201cSign, or I will beat you.\u201d"],
 ["Section 56","Frustration","A contract becomes void when performing it later becomes impossible or unlawful.","Taylor v Caldwell: the burnt music hall. Also Satyabrata Ghose v Mugneeram Bangur: the Calcutta land"],
 ["Section 65","Return of advance","When a contract becomes void, or is found to be void, the benefit received must be returned.","The hall burns down, so the advance comes back."],
 ["Section 70","Quasi contract: benefit taken","You lawfully do something for a person, not as a gift, and they enjoy the benefit. They must pay.","State of West Bengal v B.K. Mondal: the shed built for the government."],
 ["Section 72","Quasi contract: mistake","Money paid or goods delivered by mistake or under coercion must be returned.","The neighbour\u2019s parcel left at your door."],
 ["Section 73","Damages","Pay for loss that follows naturally from the breach, or that both sides knew was likely. Not remote loss.","Hadley v Baxendale: the broken mill shaft."]
];
/* Specific Relief Act, 1963, as amended in 2018. */
var specificReliefSections=[
 ["Section 10","Specific performance","The court makes the person do what the contract promised, subject to sections 11(2), 14 and 16.","Not money. \u201cDo what you promised.\u201d"],
 ["Section 14","Contracts the court will not enforce","For example, work needing personal skill, work the court cannot keep supervising, or a contract that can be ended at any time.","A court cannot force a painter to paint."],
 ["Section 16","Who cannot get specific performance","For example, a person who broke the contract, or who cannot prove they were ready and willing to do their part.","Ready and willing."],
 ["Section 37","Temporary and perpetual injunctions","Temporary: for a fixed time or until the court\u2019s next order. Perpetual: given in the final decree after hearing the case.","Temporary = for now. Perpetual = for good."],
 ["Section 38","When a perpetual injunction is given","To stop a person from breaking a duty they owe to the plaintiff.","The court says, \u201cStop.\u201d"],
 ["Section 39","Mandatory injunction","The court orders a person to do an act needed to undo or prevent the breach of a duty.","The court says, \u201cDo it.\u201d Like removing a wall that blocks your way."],
 ["Section 41","When an injunction is refused","For example, when another remedy works equally well, or when the plaintiff\u2019s own conduct is unfair.","Come to court with clean hands."],
 ["Section 42","Promise not to do something","The court can stop a person from breaking a promise not to do something, even if it cannot force the main work. The plaintiff must have done their own part.","Lumley v Wagner (1852): the singer who was stopped."]
];
var sectionGroups=[["Indian Contract Act, 1872",contractSections],["Specific Relief Act, 1963",specificReliefSections]];
var sectionTotal=contractSections.length+specificReliefSections.length;
var topicsCache=[];
var courseIndex=0,unitIndex=0,topicIndex=0;
function E(box,tag,text,cls){
 var n=window.LawAppCore.ui.node(document,tag,text,cls);box.appendChild(n);return n;
}
function B(box,title,caption,go){
 var button=E(box,"button",undefined,"sf-choice");button.type="button";
 var left=E(button,"span");E(left,"strong",title);if(caption)E(left,"small",caption);
 E(button,"span","›");button.addEventListener("click",go);return button;
}
function push(level,value){statePath.push({level:level,value:value});direction="forward";render();}
function back(){if(statePath.length){statePath.pop();direction="backward";render();}else location.hash="home";}
function active(level){var f=statePath.find(function(x){return x.level===level;});return f?f.value:null;}
function currentCourses(sem){
 if(sem===1)return KSLU_FIRST_SEMESTER.courses.map(function(c){return c.name;});
 return otherSemesters[sem]||[];
}
function splitTopics(unit){
 return String(unit.text||"").split(/;\s*/).map(function(t){return t.trim().replace(/\.\s*$/,"");}).filter(Boolean);
}
var explanations=[
[/preamble/i,"The Preamble expresses the foundational constitutional ideals. Explain its objectives and role in constitutional interpretation."],
[/article 12|state action/i,"Article 12 identifies bodies treated as State for Part III. Apply the constitutional tests to the institution in question."],
[/article 13|judicial review/i,"Judicial review permits courts to examine laws and governmental actions for inconsistency with the Constitution."],
[/severability/i,"Severability asks whether the valid part of legislation can continue when an unconstitutional part is removed."],
[/eclipse/i,"The doctrine of eclipse addresses the operation of pre-Constitution laws inconsistent with Fundamental Rights."],
[/article 14|equality/i,"Study equality before law, equal protection, and constitutionally valid classification."],
[/article 19|speech|reasonable restrictions/i,"Identify the precise Article 19 freedom and the applicable constitutional limits before assessing a restriction."],
[/article 20|double jeopardy|self-incrimination/i,"Distinguish retrospective criminal punishment, double jeopardy and compelled self-incrimination."],
[/article 21|life and personal liberty/i,"Article 21 protects life and personal liberty according to procedure established by law, as judicially interpreted."],
[/articles? 32|articles? 226|writ/i,"Match the right and wrong to the correct writ remedy and court jurisdiction."],
[/acceptance|offer/i,"For contract formation, check proposal, knowledge, unconditional assent, communication, timing and permitted mode."],
[/consideration|nudum pactum/i,"Identify the act, abstinence or promise at the promisor's desire and any relevant statutory exception."],
[/fraud|coercion|undue influence|free consent/i,"Identify the relevant reason consent may be defective, its essential elements and the effect on enforceability."],
[/negligence|duty of care/i,"Identify duty, breach, causation and legally recognised damage before applying possible defences."],
[/strict liability|absolute liability/i,"Distinguish the ordinary strict-liability rule from the Indian absolute-liability principle."],
[/mens rea|actus reus/i,"Separate prohibited conduct from the mental element required for the offence."],
[/murder|culpable homicide/i,"Compare the statutory ingredients, relevant mental states and applicable exceptions."],
[/theft|robbery|extortion|dacoity/i,"Identify the elements of each property offence under the applicable BNS provisions."]
];
function explain(course,topic){
 for(var i=0;i<explanations.length;i++)if(explanations[i][0].test(topic))return explanations[i][1];
 if(/Contract/i.test(course))return "Identify the governing Contract Act provision, essential conditions, exceptions and resulting remedy.";
 if(/Torts/i.test(course))return "Identify the protected legal interest, wrong, defence and possible remedy.";
 if(/Criminal/i.test(course))return "Locate the applicable BNS provision, its physical and mental elements, statutory exceptions and punishment.";
 if(/Family/i.test(course))return "Identify the governing personal law, qualifying relationship, statutory conditions and legal consequence.";
 if(/Constitutional/i.test(course))return "Identify the relevant constitutional provision, competing rights or powers, limits and available remedy.";
 return "Define the central concept, explain its essential components and practise applying it to a short example.";
}
function legalWords(text){
 if(typeof WORDS==="undefined")return [];
 var val=String(text).toLowerCase();
 return WORDS.filter(function(w){return w.term.length>4&&val.includes(w.term.toLowerCase());}).slice(0,5);
}
function screen(title,kicker,summary){
 var box=E(host,"section",undefined,"sf-screen "+direction);
 var top=E(box,"div",undefined,"sf-top");
 if(statePath.length){var bb=E(top,"button","←","sf-back");bb.setAttribute("aria-label","Back to previous syllabus screen");bb.addEventListener("click",back);}
 var head=E(top,"div",undefined,"sf-headings");
 E(head,"p",kicker||"3-Year LL.B","sf-eyebrow");E(head,"h2",title,"sf-title");
 if(summary)E(box,"p",summary,"sf-sub");return box;
}

function sourceCourseSummary(){
 var ledger=window.LawContentLedger;
 if(!ledger)return "Official source ledger is unavailable.";
 var n=ledger.data.units.filter(function(u){return u.outlineAudit&&u.outlineAudit.status==="published-outline-compared";}).length;
 return n+"/"+ledger.data.units.length+" published-edition outlines compared · current cohort unconfirmed";
}
function sourceLink(parent,item){
 var a=E(parent,"a",item.title+" ↗","sf-source-link");
 a.href=item.url;a.target="_blank";a.rel="noopener noreferrer";
}
function openSourceUnit(subject,unit){push("sourceUnit",unit);}
function sourceUnitPage(subject,unitIndex){
 var c=KSLU_FIRST_SEMESTER.courses[subject],u=c.units[unitIndex],ledger=window.LawContentLedger;
 var f=screen(u.title,c.name+" · "+u.unit,"Official reference links and review status.");
 var record=ledger&&ledger.getUnit(subject,unitIndex);
 var box=E(f,"div",undefined,"sf-info");
 E(box,"h3","Source status");
 E(box,"p",record&&record.syllabusStatus==="verified"?"Checked against the applicable official university syllabus.":"Current admission-year scheme: not yet confirmed. The published-edition outline comparison below is narrower than full syllabus or lesson verification.");
 if(record&&record.outlineAudit){
  var audit=record.outlineAudit,proof=ledger.data.sources[audit.sourceId];
  var evidence=E(f,"div",undefined,"sf-audit-proof");
  E(evidence,"strong","Published topic outline compared","sf-audit-head");
  E(evidence,"p",audit.scope);
  E(evidence,"p","KSLU official document · printed page "+audit.printedPage+" · checked "+audit.checkedOn,"sf-source-small");
  if(proof){
   var page=proof.url+"#page="+(audit.printedPage+(audit.sourceId==="kslu-2024-criminal"?1:0));
   var link=E(evidence,"a","View corresponding KSLU PDF page ↗","sf-source-link");
   link.href=page;link.target="_blank";link.rel="noopener noreferrer";
  }
  E(evidence,"p",audit.caution,"sf-source-small");
 }
 if(record){
  record.warnings.forEach(function(warning){
   var n=E(f,"div",warning,"sf-source-warning");
   n.setAttribute("role","note");
  });
  var list=E(f,"div",undefined,"sf-info");
  E(list,"h3","Official references");
  ledger.getSources(record).forEach(function(item){sourceLink(list,item);});
  E(list,"p","A source-page match does not verify case law, updated sections, current cohort rules or every teaching note.","sf-source-small");
  if(record&&(subject===4||(subject===2&&unitIndex===4))){
   var cta=E(f,"div",undefined,"sf-footer");
   if(subject===4){
    B(cta,"Law Updates · BNS","Offence sections and commencement →",function(){if(window.LawAccuracyUI)window.LawAccuracyUI.open("bns");});
   }else{
    B(cta,"Law Updates · Consumer","2019 Act and 2021 rules →",function(){if(window.LawAccuracyUI)window.LawAccuracyUI.open("consumer");});
    B(cta,"Law Updates · Motor Vehicles","Compensation, insurance and amended timelines →",function(){if(window.LawAccuracyUI)window.LawAccuracyUI.open("motor");});
   }
  }
 }
 var foot=E(f,"div",undefined,"sf-footer");
 B(foot,"Study this unit","Continue to topics →",function(){
  statePath=[{level:"year",value:1},{level:"semester",value:1},{level:"subject",value:subject},{level:"unit",value:unitIndex}];
  direction="forward";render();
 });
}
function caseCount(lists){var ids={};lists.forEach(function(list){list.forEach(function(id){ids[id]=true;});});return Object.keys(ids).length;}
function countLabel(n){return n+(n===1?" case":" cases")+" told as short stories \u2192";}
/* The list stays where it is while a story is open, so closing returns to the same place. */
function caseButtons(box,ids){
 var data=window.LESSON_SCROLLS||{},rows={};
 function caption(id){var L=data["case-"+id],S=window.LessonScroll;return (S&&S.seen("case-"+id)?"\u2713 Read \u00b7 ":"")+(L.year?L.year+" \u00b7 ":"")+"Read the story \u2192";}
 function refresh(){Object.keys(rows).forEach(function(id){rows[id].textContent=caption(id);});}
 function play(list,at){
  var S=window.LessonScroll,id=list[at],next=list[at+1];if(!S)return;
  S.open("case-"+id,{onClose:refresh,doneLabel:next?"Next: "+data["case-"+next].title+" \u2192":"Done \u2713",onDone:function(){refresh();if(next)setTimeout(function(){play(list,at+1);},0);}});
 }
 var list=ids.filter(function(id){return data["case-"+id];});
 list.forEach(function(id,i){rows[id]=B(box,data["case-"+id].title,caption(id),function(){play(list,i);}).querySelector("small");});
}
function caseStoriesPage(subject,unit){
 var course=KSLU_FIRST_SEMESTER.courses[subject],lists=caseUnits[subject];
 if(unit!==null){
  var one=screen("Case stories",course.name+" \u00b7 "+course.units[unit].unit,course.units[unit].title+". Tap a case to read its story.");
  caseButtons(one,lists[unit]);return;
 }
 var all=screen("Case stories",course.name,caseCount(lists)+" cases, grouped by unit. Tap a case to read its story.");
 course.units.forEach(function(u,i){
  E(all,"h3",u.unit+" \u2014 "+u.title,"sf-act");
  if(lists[i].length)caseButtons(all,lists[i]);else E(all,"p","No case stories for this unit yet.","sf-sub");
 });
}
function render(){
 host.replaceChildren();
 var year=active("year"),sem=active("semester"),subject=active("subject"),unit=active("unit"),topic=active("topic");
 var source=active("source"),sourceCourse=active("sourceCourse"),sourceUnit=active("sourceUnit");
 var guided=active("guided"),guide=[window.ContractUnitOneUI,window.ContractUnitTwoUI,window.ContractUnitThreeUI,window.ContractUnitFourUI,window.ContractUnitFiveUI][unit]||null;
 if(guided!==null&&subject===1&&guide){
   guide.render(host,{
    index:guided,direction:direction,
    onBack:function(){back();},
    onMove:function(next,dir){
     statePath[statePath.length-1].value=next;direction=dir;render();
    }
   });
   return;
 }

 if(source!==null){
  if(sourceCourse===null){
   var sc=screen("Syllabus source audit","KSLU · FIRST YEAR",sourceCourseSummary());
   var explanation=E(sc,"div",undefined,"sf-info");
   E(explanation,"h3","What is actually checked?");
   E(explanation,"p","The imported topic summaries were compared with KSLU's official 2018–19 three-year LL.B. syllabus and the 2024–25 BNS amendment. This does not confirm the university scheme for your particular admission year, or certify every legal explanation.");
   E(explanation,"p","The sixth listed paper, English, is intended for students writing examinations in Kannada.","sf-source-small");
   KSLU_FIRST_SEMESTER.courses.forEach(function(course,i){
    var matched=window.LawContentLedger.data.units.filter(function(u){return u.courseIndex===i&&u.outlineAudit&&u.outlineAudit.status==="published-outline-compared";}).length;
    B(sc,course.name,matched+"/5 outlines compared · admission scheme pending",function(){push("sourceCourse",i);});
   });
  } else if(sourceUnit===null){
   var course=KSLU_FIRST_SEMESTER.courses[sourceCourse];
   var cs=screen(course.name,"SOURCES & REVIEW","Select a unit to inspect its official references.");
   course.units.forEach(function(u,i){
    B(cs,u.unit+" — "+u.title,"Published outline compared · open KSLU evidence →",function(){openSourceUnit(sourceCourse,i);});
   });
  }else sourceUnitPage(sourceCourse,sourceUnit);
  window.scrollTo({top:0,behavior:"auto"});return;
 }

 if(year===null){
  var a=screen("Syllabus","KSLU · 3-Year LL.B","Choose a year to begin.");
  ["First Year","Second Year","Third Year"].forEach(function(name,i){B(a,name,"Semesters "+(i*2+1)+"–"+(i*2+2),function(){push("year",i+1);});});
  var info=E(a,"div",undefined,"sf-source-entry");
  E(info,"p","SOURCE TRANSPARENCY","sf-eyebrow");
  B(info,"Sources & review",sourceCourseSummary(),function(){push("source",true);});

 }else if(sem===null){
  var b=screen(["","First Year","Second Year","Third Year"][year],"Syllabus","Choose a semester.");
  [year*2-1,year*2].forEach(function(s){B(b,"Semester "+s,currentCourses(s).length+" subjects",function(){push("semester",s);});});
 }else if(subject===null){
  var c=screen("Semester "+sem,"Year "+year,"Choose a subject.");
  currentCourses(sem).forEach(function(name,i){
   B(c,name,sem===1?"5 units available":"Subject outline · unit details pending",function(){push("subject",i);});
  });
 }else if(active("cases")!==null&&sem===1&&caseUnits[subject]){
  caseStoriesPage(subject,unit);
 }else if(active("sections")!==null&&sem===1&&subject===1){
  var sl=screen("Sections to remember",currentCourses(1)[1],sectionTotal+" sections from two Acts. In your exam, write the section number and the name of the Act.");
  sectionGroups.forEach(function(group){E(sl,"h3",group[0],"sf-act");group[1].forEach(function(row){
   var card=E(sl,"div",undefined,"sf-info");
   E(card,"p",row[0],"sf-eyebrow");E(card,"h3",row[1]);E(card,"p",row[2]);
   var hook=E(card,"p");E(hook,"strong","Remember: ");hook.appendChild(document.createTextNode(row[3]));
  });});
 }else if(unit===null){
  var currentName=currentCourses(sem)[subject],d=screen(currentName,"Semester "+sem,"Select a unit to learn.");
  if(sem===1){
   var course=KSLU_FIRST_SEMESTER.courses[subject];
   course.units.forEach(function(u,i){
    var meta=window.LawContentLedger&&window.LawContentLedger.getUnit(subject,i);
    B(d,u.unit+" — "+u.title,meta&&meta.outlineAudit?"Published outline compared · scheme pending":"Learn topics →",function(){push("unit",i);});
   });
   if(caseUnits[subject])B(d,"Case stories",countLabel(caseCount(caseUnits[subject])),function(){push("cases",true);});
   if(subject===1)B(d,"Sections to remember",sectionTotal+" key sections \u00b7 simple meanings \u2192",function(){push("sections",true);});
   if(subject===0){
    B(d,"Constitutional Law Case Practice","15 original problems · rights, citizenship and remedies · written IRAC →",function(){
     if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("constitution");
    });
   }
   if(subject===3){
    B(d,"Hindu Law Case Practice","15 original problems · marriage, succession, adoption and remedies →",function(){
     if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("hindu");
    });
   }
   if(subject===2){
    B(d,"Torts Case Practice","15 original problems · five mixed units · written IRAC feedback →",function(){
     if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("torts");
    });
   }
   if(subject===4){
    B(d,"BNS Case Practice","15 original criminal-law problems · offences, defences and IRAC reasoning →",function(){
     if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("bns");
    });
   }
  }else{
   var msg=E(d,"div",undefined,"sf-info");E(msg,"h3","Detailed unit outline not imported");
   E(msg,"p","The subject title is shown from the 2024–25 KSLU programme listing. The detailed units for this semester have not been added or verified.");
   E(msg,"p","Return to select a subject or semester.");
  }
 }else if(topic===null){
  var course=KSLU_FIRST_SEMESTER.courses[subject],u=course.units[unit];
  topicsCache=splitTopics(u);
  var e=screen(u.title,course.name+" · "+u.unit,"Choose one core topic.");
  var notesFolder=sem===1?["Constitutional-Law-I","Contract-I","Law-of-Torts","Family-Law-I---Hindu-Law","Criminal-Law-I---BNS-2023","English-For-Kannada-Medium"][subject]:null;
  if(notesFolder&&window.LawNotes)B(e,"Read your notes for this unit","Law Notes · "+u.unit+" →",function(){window.LawNotes.openUnit(notesFolder,unit+1);});
  if(sem===1&&caseUnits[subject]&&caseUnits[subject][unit].length)B(e,"Case stories for this unit",countLabel(caseUnits[subject][unit].length),function(){push("cases",true);});
  if(sem===1&&subject===3){
    B(e,"Hindu Law Case Practice","15 problems · independent legal reasoning and self-check →",function(){
     if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("hindu");
    });
  }
  if(sem===1&&subject===0){
    B(e,"Constitutional Law Case Practice","15 problems · independent issue spotting · self-check →",function(){
     if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("constitution");
    });
  }
  if(sem===1&&subject===1&&unit>=0&&unit<=4){
    var courseUI=[window.ContractUnitOneUI,window.ContractUnitTwoUI,window.ContractUnitThreeUI,window.ContractUnitFourUI,window.ContractUnitFiveUI][unit];
    if(courseUI)B(e,"Start guided lessons",courseUI.lessons.length+" short lessons · examples · practice",function(){push("guided",0);});
  }

  if(sem===1&&subject===2){
   B(e,"Practice Law of Torts","Five unseen questions per set · analysis first · sourced model answers →",function(){
    if(window.LawCasePracticeUI)window.LawCasePracticeUI.open("torts");
   });
  }
  /* Modern statutory corrections are separate from the original university outline. */
  if(sem===1&&subject===4){
   B(e,"Law Updates · BNS","Selected section mappings, commencement and exam traps →",function(){if(window.LawAccuracyUI)window.LawAccuracyUI.open("bns");});
  }
  if(sem===1&&subject===2&&unit===4){
   B(e,"Law Updates · Consumer","2019 Act, 2021 rules and exam traps →",function(){if(window.LawAccuracyUI)window.LawAccuracyUI.open("consumer");});
   B(e,"Law Updates · Motor Vehicles","No-fault claims, insurance, 2022–26 reforms →",function(){if(window.LawAccuracyUI)window.LawAccuracyUI.open("motor");});
  }
  topicsCache.forEach(function(t,i){B(e,t,"Study this topic →",function(){push("topic",i);});});
  E(e,"p","The topic divisions are study aids based on the imported course outline.","sf-note");
 }else{
  var course=KSLU_FIRST_SEMESTER.courses[subject],u=course.units[unit],t=splitTopics(u)[topic];
  var f=screen(t,u.unit+" · "+course.name);
  var core=E(f,"div",undefined,"sf-info");E(core,"h3","Core understanding");E(core,"p",explain(course.name,t));
  if(t.includes(",")){
   var sub=E(f,"div",undefined,"sf-info");E(sub,"h3","Break it down");
   var parts=t.split(/,\s*/).map(function(x){return x.trim();}).filter(Boolean);
   var ul=E(sub,"ul");parts.forEach(function(p){E(ul,"li",p);});
  }
  var exam=E(f,"div",undefined,"sf-info");E(exam,"h3","Check your understanding");
  E(exam,"p","Can you define this concept, explain its essential requirements, identify exceptions and apply the rule to a practical example?");
  E(exam,"p","For exam answers, connect the definition to the relevant statutory text or leading authority.");

  var ledger=window.LawContentLedger;
  var unitSource=ledger&&ledger.getUnit(subject,unit);
  if(unitSource){
    unitSource.warnings.forEach(function(message){
      var warning=E(f,"p",message,"sf-source-warning");warning.setAttribute("role","note");
    });
    var sources=E(f,"details",undefined,"sf-sources");
    E(sources,"summary","Sources and review status");
    var body=E(sources,"div",undefined,"sf-sources-body");
    E(body,"p","Syllabus wording: not yet independently verified against the applicable KSLU unit PDF.");
    ledger.getSources(unitSource).forEach(function(source){
      var link=E(body,"a",source.title+" ↗");
      link.href=source.url;link.target="_blank";link.rel="noopener noreferrer";
    });
    E(body,"p","Official links are for verification. Confirm amendments and applicable course requirements.");
  }
  var words=legalWords(t);
  if(words.length){
   E(f,"p","Related vocabulary","sf-eyebrow");
   words.forEach(function(w){
    var btn=E(f,"button",w.term+" ↗","sf-learnword");
    btn.addEventListener("click",function(){if(window.openLawWord)window.openLawWord(w.term,"game");else location.hash="words";});
   });
  }
  var next=topic+1;
  if(next<splitTopics(u).length){
   var footer=E(f,"div",undefined,"sf-footer");
   B(footer,"Next topic","Continue learning →",function(){statePath[statePath.length-1].value=next;direction="forward";render();});
  }
 }
 window.scrollTo({top:0,behavior:"auto"});
}
var navigatingFromSubject=false;
window.openContractGuidedUnit=function(index){
 if(!Number.isInteger(index)||index<0||index>4)return false;
 var ui=[window.ContractUnitOneUI,window.ContractUnitTwoUI,window.ContractUnitThreeUI,window.ContractUnitFourUI,window.ContractUnitFiveUI][index];
 if(!ui)return false;
 statePath=[{level:"year",value:1},{level:"semester",value:1},{level:"subject",value:1},{level:"unit",value:index},{level:"guided",value:0}];
 direction="forward";
 navigatingFromSubject=location.hash!=="#syllabus";
 if(navigatingFromSubject)window.LawAppCore.router.navigate("syllabus");
 render();return true;
};
window.openContractUnitOne=function(){return window.openContractGuidedUnit(0);};
window.openContractUnitTwo=function(){return window.openContractGuidedUnit(1);};
window.openContractUnitThree=function(){return window.openContractGuidedUnit(2);};
window.openContractUnitFour=function(){return window.openContractGuidedUnit(3);};
window.openContractUnitFive=function(){return window.openContractGuidedUnit(4);};
var launch=document.getElementById("home-contract-lesson");
if(launch)launch.addEventListener("click",function(){window.openContractUnitFive();});

window.openSyllabusUnit=function(semester,subject,unit){
 if(semester!==1||!KSLU_FIRST_SEMESTER.courses[subject]||!KSLU_FIRST_SEMESTER.courses[subject].units[unit])return false;
 statePath=[{level:"year",value:1},{level:"semester",value:1},{level:"subject",value:subject},{level:"unit",value:unit}];
 direction="forward";navigatingFromSubject=location.hash!=="#syllabus";
 if(navigatingFromSubject)window.LawAppCore.router.navigate("syllabus");
 render();return true;
};
window.LawAppCore.router.subscribe(function(route){
 if(route!=="syllabus")return;
 if(navigatingFromSubject){navigatingFromSubject=false;return;}
 if(statePath.length){statePath=[];direction="forward";render();}
});
render();
})();