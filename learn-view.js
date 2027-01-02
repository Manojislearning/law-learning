/* Learn v108 (v115: each unit has tabs — Learn, Questions, Cases, Sections; v114: a topic with a real paper question shows only the tappable question; v113: practise one real question with the scanned paper; v112: concepts and cases linked under each repeated topic; v111: each subject also lists repeated exam questions and timelines after its units) — one page for the KSLU Semester I syllabus.
   Subjects → units as levels (one below the other) → each level plays that unit's scrolls in order,
   then a short 5-question quiz. 3 or more right clears the level (v109: all units open).
   Uses LESSON_SCROLLS (via window.LessonScroll) and the quiz questions in the path data files.
   Saves only level results: law-learning-learn-v1 = {done:{"subject:unit":stars}}. Text-only rendering. */
(function(root){
"use strict";
var doc=root.document,view=doc.getElementById("learn-view");
if(!view)return;
var KEY="law-learning-learn-v1";

function pathById(id){var P=root.LAW_PATHS||[];for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i].data||P[i];return null;}
function unitsOf(data){return data&&Array.isArray(data.units)?data.units:[];}
function lessonsOf(data,unitIds,lessonIds){
 var out=[];
 unitsOf(data).forEach(function(u){
  (u.lessons||[]).forEach(function(l){
   if((unitIds&&unitIds.indexOf(u.id)>=0)||(lessonIds&&lessonIds.indexOf(l.id)>=0))out.push(l);
  });
 });
 return out;
}

/* Which path lessons belong to which KSLU unit. */
var SUBJECTS=[
 {id:"constitution",name:"Constitutional Law – I",emoji:"🏛️",data:function(){return pathById("constitution-path");},
  units:[["Unit I","Constitution, Preamble & Citizenship",["cu1"]],["Unit II","State, Law, Judicial Review & Equality",["cu2","c1","c2"]],
   ["Unit III","Protective Discrimination & Article 19",["cu3"]],["Unit IV","Rights of Accused, Life & Religion",["cu4"]],["Unit V","Minority Rights, Writs, DPSP & Duties",["cu5"]]]},
 {id:"contract",name:"Contract – I",emoji:"🤝",data:function(){return pathById("contract-path");},
  units:[["Unit I","Formation & Consideration",["k1"]],["Unit II","Capacity, Free Consent & Void Agreements",["k2"]],
   ["Unit III","Performance & Discharge",null,["k3l1"]],["Unit IV","Breach, Damages & Quasi-Contracts",null,["k3l2"]],["Unit V","Specific Relief & Injunctions",["k4"]]]},
 {id:"torts",name:"Law of Torts",emoji:"⚖️",data:function(){return root.TORTS_PATH;},
  units:[["Unit I","Nature & Foundations of Tort",["u1"]],["Unit II","General Defences & Vicarious Liability",["u2"]],
   ["Unit III","Negligence, Nuisance & Liability",["u3"]],["Unit IV","Torts Against Person & Property",["u4"]],["Unit V","Consumer & Motor Vehicle Law",["u5"]]]},
 {id:"family",paper:"hindu",tl:"family",name:"Family Law – I: Hindu Law",emoji:"👪",data:function(){return pathById("family-path");},
  units:[["Unit I","Sources & Schools of Hindu Law",["f1"]],["Unit II","Marriage & Matrimonial Remedies",["f2"]],
   ["Unit III","Hindu Joint Family",null,["f3l1","f3l3"]],["Unit IV","Inheritance & Succession",null,["f3l4"]],["Unit V","Guardianship, Adoption & Maintenance",null,["f3l2"]]]},
 {id:"bns",tl:"criminal",name:"Criminal Law – I: BNS",emoji:"🚔",data:function(){return pathById("bns-path");},
  units:[["Unit I","General Principles, Liability & Punishments",["b1","b2"]],["Unit II","Inchoate Crimes & Offences Against Women/Children",["b3","b4"]],
   ["Unit III","Offences Against the Human Body",["b5"]],["Unit IV","State, Public Tranquility & Public Justice",["b6"]],["Unit V","Property Offences & Other Offences",["b7"]]]}
];

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function load(){try{var v=JSON.parse(root.localStorage.getItem(KEY)||"{}");return {done:v&&typeof v.done==="object"&&v.done?v.done:{}};}catch(e){return {done:{}};}}
function save(){try{root.localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function stars(n){return "★★★".slice(0,n)+"☆☆☆".slice(0,3-n);}
var store=load();
var LS=function(){return root.LessonScroll;};

function lessons(s,i){var u=s.units[i];return lessonsOf(s.data(),u[2],u[3]);}
function scrollIds(s,i){var ls=LS();return lessons(s,i).map(function(l){return l.id;}).filter(function(id){return ls&&ls.has&&ls.has(id);});}
function key(s,i){return s.id+":"+i;}
function open(){return true;} /* v109: every unit is open */
function doneCount(s){var n=0;s.units.forEach(function(_,i){if(store.done[key(s,i)])n++;});return n;}

var state={screen:"subjects",s:null,i:0,quiz:[],pos:0,right:0};
function top(){try{root.scrollTo({top:0,behavior:"instant"});}catch(e){}}
function focusFirst(){var b=view.querySelector("button");if(b)try{b.focus({preventScroll:true});}catch(e){}}
function clear(){view.textContent="";var w=el("div",undefined,"lv",view);return w;}

function subjects(){
 state.screen="subjects";var w=clear();
 el("p","Pick a subject. Each unit is a level.","lv-sub",w);
 var list=el("div",undefined,"lv-list",w);
 SUBJECTS.forEach(function(s){
  if(!s.data())return;
  var b=btn(undefined,"lv-tile",list,function(){units(s);});b.setAttribute("data-subject",s.id);
  el("span",s.emoji,"lv-emoji",b).setAttribute("aria-hidden","true");
  var t=el("span",undefined,"lv-text",b);el("strong",s.name,"",t);el("small",doneCount(s)+" / "+s.units.length+" units done","",t);
  el("span","→","lv-arrow",b).setAttribute("aria-hidden","true");
 });
 top();
}

function units(s){
 state.screen="units";state.s=s;var w=clear();
 el("h2",s.name,"lv-title",w);el("p","Start anywhere. Each unit is a level.","lv-sub",w);
 var list=el("div",undefined,"lv-list",w);
 s.units.forEach(function(u,i){
  var ok=open(s,i),got=store.done[key(s,i)]||0;
  var b=btn(undefined,"lv-tile lv-level"+(ok?"":" is-locked")+(got?" is-done":""),list,ok?function(){level(s,i);}:null);
  b.setAttribute("data-unit",String(i));if(!ok){b.disabled=true;b.setAttribute("aria-label",u[0]+" locked");}
  el("span",ok?String(i+1):"🔒","lv-num",b).setAttribute("aria-hidden","true");
  var t=el("span",undefined,"lv-text",b);el("strong",u[0]+" · "+u[1],"",t);
  el("small",got?stars(got):scrollIds(s,i).length+" scrolls + quiz","",t);
 });
 /* v111: after the units — repeated exam questions and timelines for this subject. */
 var pr=examProblems(s);
 if(pr.length){
  el("h3","Exam","lv-group",w);
  var el2=el("div",undefined,"lv-list",w);
  var b=btn(undefined,"lv-tile lv-extra",el2,function(){exam(s);});b.setAttribute("data-extra","exam");
  el("span","📝","lv-emoji",b).setAttribute("aria-hidden","true");
  var t=el("span",undefined,"lv-text",b);el("strong","Problem questions","",t);el("small",pr.length+" from past papers · repeated questions are inside each unit","",t);
  el("span","→","lv-arrow",b).setAttribute("aria-hidden","true");
 }
 var tls=timelines(s);
 if(tls.length){
  el("h3","Timelines","lv-group",w);
  var tl=el("div",undefined,"lv-list",w);
  tls.forEach(function(x){
   var b=btn(undefined,"lv-tile lv-extra",tl,function(){timeline(s,x);});b.setAttribute("data-timeline",x.id);
   el("span",x.kind==="steps"?"🪜":"🕰️","lv-emoji",b).setAttribute("aria-hidden","true");
   var t=el("span",undefined,"lv-text",b);el("strong",x.title,"",t);el("small",(x.events||[]).length+(x.kind==="steps"?" steps":" events"),"",t);
   el("span","→","lv-arrow",b).setAttribute("aria-hidden","true");
  });
 }
 top();
}

var ROMAN=["","Unit I","Unit II","Unit III","Unit IV","Unit V"];
function paperData(){return root.KSLU_PAPER_ANALYSIS||null;}
function examTopics(s){var A=paperData();if(!A||!Array.isArray(A.topics))return [];var id=s.paper||s.id;
 return A.topics.filter(function(t){return t.subject===id&&t.count>=2;}).sort(function(a,b){return b.count-a.count||a.unit-b.unit;});}
function examProblems(s){var A=paperData();if(!A||!A.problems)return [];var list=A.problems[s.paper||s.id];
 return Array.isArray(list)?list.slice().sort(function(a,b){return (b.sessions||[]).length-(a.sessions||[]).length;}):[];}
function timelines(s){var T=root.LAW_TIMELINES;if(!T||!Array.isArray(T.list))return [];var id=s.tl||s.id;
 return T.list.filter(function(x){return x.subject===id;}).sort(function(a,b){return (a.sem||1)-(b.sem||1);});}
function month(x){var m=String(x).split("-"),names=["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return (names[+m[1]]||"")+" "+m[0];}

/* v112: concepts (open the lesson scroll) and cases (Case Book, case story, or an Indian Kanoon search). */
function openCaseRef(name,ref){
 var book=root.LawCaseBook,ls=LS();
 if(ref&&book&&book.cases&&book.cases.some(function(c){return c.id===ref;})){book.open(ref);return;}
 if(ref&&ls&&ls.has&&ls.has(ref)){ls.open(ref,{doneLabel:"Back to the questions"});return;}
 root.open("https://indiankanoon.org/search/?formInput="+encodeURIComponent(name.replace(/\s*\(\d{4}\)\s*$/,"")),"_blank","noopener,noreferrer");
}
function links(card,id){
 var L=root.LAW_EXAM_LINKS&&root.LAW_EXAM_LINKS[id];if(!L)return;var ls=LS();
 if(L.concepts&&L.concepts.length){
  el("p","Concepts to name","lv-link-h",card);var row=el("div",undefined,"lv-chips",card);
  L.concepts.forEach(function(x){var b=btn("💡 "+x[0],"lv-chip lv-chip-concept",row,function(){if(ls&&ls.has&&ls.has(x[1]))ls.open(x[1],{doneLabel:"Back to the questions"});});b.setAttribute("data-scroll",x[1]);});
 }
 if(L.cases&&L.cases.length){
  el("p","Cases to use","lv-link-h",card);var row2=el("div",undefined,"lv-chips",card);
  L.cases.forEach(function(x){
   var book=root.LawCaseBook,inBook=x[1]&&book&&book.cases&&book.cases.some(function(c){return c.id===x[1];}),story=x[1]&&ls&&ls.has&&ls.has(x[1]);
   var b=btn((inBook?"⚖️ ":story?"▶ ":"↗ ")+x[0],"lv-chip lv-chip-case"+(inBook||story?"":" is-ext"),row2,function(){openCaseRef(x[0],x[1]);});
   b.setAttribute("data-case-ref",x[1]||"");if(!inBook&&!story)b.setAttribute("aria-label",x[0]+" — opens Indian Kanoon search");
  });
 }
}
/* v113: practise a real question — see the scanned question, search and add concepts and cases, then check. */
function bare(n){return low(String(n).replace(/\s*\(\d{4}\)\s*$/,""));}
function low(x){return String(x||"").toLowerCase().replace(/[‘’']/g,"'").replace(/\s+/g," ").trim();}
function practisePool(s){
 var L=root.LAW_EXAM_LINKS||{},pool=[],seen={};
 function add(kind,name,topic){var k=kind+":"+bare(name);if(seen[k]){if(topic&&seen[k].topics.indexOf(topic)<0)seen[k].topics.push(topic);return;}var o={kind:kind,name:name,topics:topic?[topic]:[]};seen[k]=o;pool.push(o);}
 examTopics(s).forEach(function(t){var x=L[t.id];if(!x)return;(x.concepts||[]).forEach(function(c){add("concept",c[0],t.id);});(x.cases||[]).forEach(function(c){add("case",c[0],t.id);});});
 var id=s.paper||s.id,book=root.LawCaseBook;
 if(book&&book.cases)book.cases.forEach(function(c){if(c.subject===id)add("case",c.name+(c.year?" ("+c.year+")":""),null);});
 var S=root.LESSON_SCROLLS||{};Object.keys(S).forEach(function(k){if(/^case-/.test(k)&&S[k]&&new RegExp(s.name.split(" ")[0],"i").test(S[k].subject||""))add("case",S[k].title+(parseInt(S[k].year,10)?" ("+parseInt(S[k].year,10)+")":""),null);});
 return pool;
}
function practise(s,t){
 state.screen="practise";state.s=s;var w=clear(),P=root.LAW_EXAM_PRACTICE[t.id],KEY=root.LAW_EXAM_LINKS[t.id],pool=practisePool(s),picked=[];
 var topicName={};examTopics(s).forEach(function(x){topicName[x.id]=x.topic;});
 el("p",s.name+" · Practise","lv-kicker",w);el("h2","Real exam question","lv-title",w);
 var fig=el("figure",undefined,"lv-qimg",w);var img=el("img",undefined,"",fig);img.src=P.img;img.alt=P.text;img.loading="lazy";
 var sw=el("div",undefined,"lv-qimg-scroll",fig);sw.appendChild(img);sw.tabIndex=0;sw.setAttribute("aria-label","Question image — swipe sideways to read");
 el("p","Swipe sideways to read ↔","lv-qimg-hint",fig);el("p",P.text,"lv-qimg-text",fig);
 var cap=el("figcaption",P.paper+" · ","",fig);var a=el("a","Full paper ↗","",cap);a.href=P.url;a.target="_blank";a.rel="noopener noreferrer";el("span"," · "+P.source,"",cap);
 el("h3","Your answer plan","lv-group",w);
 el("p","Search and add the concepts and cases you would write. Then tap Check.","lv-sub",w);
 var mine=el("div",undefined,"lv-mine",w);
 var f=el("form",undefined,"lv-search",w);f.setAttribute("role","search");f.addEventListener("submit",function(e){e.preventDefault();});
 var input=el("input",undefined,"",f);input.type="search";input.placeholder="Search concepts and cases…";input.setAttribute("aria-label","Search concepts and cases");
 var res=el("div",undefined,"lv-results",w);
 var check=btn("Check my answer","lv-go lv-check",w,doCheck);
 var out=el("div",undefined,"lv-out",w);out.setAttribute("aria-live","polite");
 function drawMine(){
  mine.textContent="";
  [["concept","My concepts"],["case","My cases"]].forEach(function(g){
   var list=picked.filter(function(x){return x.kind===g[0];});
   el("p",g[1]+" ("+list.length+")","lv-link-h",mine);
   var row=el("div",undefined,"lv-chips",mine);
   if(!list.length)el("span","None yet","lv-none",row);
   list.forEach(function(x){var b=btn((x.kind==="concept"?"💡 ":"⚖️ ")+x.name+"  ✕","lv-chip lv-chip-"+x.kind,row,function(){picked.splice(picked.indexOf(x),1);drawMine();drawRes();});b.setAttribute("aria-label","Remove "+x.name);});
  });
  check.disabled=!picked.length;
 }
 function drawRes(){
  res.textContent="";var q=low(input.value);if(!q)return;
  var hits=pool.filter(function(x){return picked.indexOf(x)<0&&low(x.name).indexOf(q)>=0;}).slice(0,8);
  if(!hits.length){el("p","Nothing found. Try another word.","lv-none",res);return;}
  hits.forEach(function(x){var b=btn(undefined,"lv-result",res,function(){picked.push(x);input.value="";drawMine();drawRes();input.focus();});b.setAttribute("data-kind",x.kind);
   el("span",x.kind==="concept"?"💡":"⚖️","",b).setAttribute("aria-hidden","true");el("span",x.name,"lv-result-t",b);el("strong","+ Add","",b);});
 }
 input.addEventListener("input",drawRes);
 function doCheck(){
  out.textContent="";
  var key=[].concat((KEY.concepts||[]).map(function(c){return {kind:"concept",name:c[0],ref:c[1]};}),(KEY.cases||[]).map(function(c){return {kind:"case",name:c[0],ref:c[1]};}));
  var keyNames={};key.forEach(function(k){keyNames[k.kind+":"+bare(k.name)]=k;});
  var right=[],wrong=[],pickedKeys={};
  picked.forEach(function(x){var k=keyNames[x.kind+":"+bare(x.name)];if(k){right.push(k);pickedKeys[x.kind+":"+bare(x.name)]=1;}else wrong.push(x);});
  var missed=key.filter(function(k){return !pickedKeys[k.kind+":"+bare(k.name)];});
  var score=el("div",undefined,"lv-score",out);
  el("strong",right.length+" of "+key.length+" right","",score);
  el("span",right.length===key.length&&!wrong.length?"Full marks plan! 🎉":right.length>=Math.ceil(key.length/2)?"Good plan. Add what you missed.":"Read the notes below and try again.","",score);
  function section(title,cls,items,note){
   if(!items.length)return;var sec=el("section",undefined,"lv-res-sec "+cls,out);el("h3",title,"",sec);
   items.forEach(function(x){var c=el("div",undefined,"lv-res-item",sec);
    var nameBtn=btn((x.kind==="concept"?"💡 ":"⚖️ ")+x.name,"lv-res-name",c,function(){if(x.kind==="concept"){var ls=LS();if(x.ref&&ls&&ls.has(x.ref))ls.open(x.ref,{doneLabel:"Back to the question"});}else if(x.ref!==undefined)openCaseRef(x.name,x.ref);else{var c2=findRef(x.name);openCaseRef(x.name,c2);}});
    var n=note(x);if(n)el("p",n,"",c);});
  }
  section("✓ Right","is-right",right,function(x){return P.why[x.name]||"";});
  section("✗ Not for this question","is-wrong",wrong,function(x){var other=x.topics.filter(function(id){return id!==t.id;}).map(function(id){return topicName[id];}).filter(Boolean);return other.length?"This belongs to: "+other.join("; ")+".":"Not needed in this answer.";});
  section("You missed","is-missed",missed,function(x){return P.why[x.name]||"";});
  var nav=el("div",undefined,"lv-nav lv-nav-col",out);
  btn("Try again","lv-back",nav,function(){practise(s,t);});
  btn("Back to the questions","lv-back",nav,function(){if(state.fromUnit)level(s,state.i,"questions");else exam(s);});
  try{out.scrollIntoView({behavior:"smooth",block:"start"});}catch(e){}
 }
 function findRef(name){var book=root.LawCaseBook,b=bare(name),hit="";if(book&&book.cases)book.cases.forEach(function(c){if(bare(c.name)===b)hit=c.id;});if(hit)return hit;var S=root.LESSON_SCROLLS||{};Object.keys(S).forEach(function(k){if(/^case-/.test(k)&&bare(S[k].title)===b)hit=k;});return hit;}
 drawMine();top();
}
function topicCard(list,s,t){
  /* v114: a topic with a real paper question shows only that question; tap it to practise. */
  var PQ=root.LAW_EXAM_PRACTICE&&root.LAW_EXAM_PRACTICE[t.id];
  if(PQ){var qb=btn(undefined,"lv-card lv-qcard",list,function(){state.fromUnit=true;state.i=t.unit-1;practise(s,t);});qb.setAttribute("data-topic",t.id);qb.setAttribute("data-practise",t.id);
   el("span",PQ.text,"lv-qcard-t",qb);el("span","→","lv-arrow",qb).setAttribute("aria-hidden","true");return;}
  var c=el("article",undefined,"lv-card",list);c.setAttribute("data-topic",t.id);
  el("small","Asked in "+t.count+" of "+t.of+" papers","lv-card-k",c);
  el("strong",t.topic,"lv-card-t",c);
  links(c,t.id);
 
}
function exam(s){
 state.screen="exam";state.s=s;state.fromUnit=false;var w=clear();
 el("p",s.name,"lv-kicker",w);el("h2","Problem questions","lv-title",w);
 el("p","Fact problems from past KSLU papers, with how to answer.","lv-sub",w);
 var pr=examProblems(s);
 if(pr.length){
  var pl=el("div",undefined,"lv-list",w);
  pr.forEach(function(p){
   var c=el("article",undefined,"lv-card",pl);
   el("small",(p.sessions&&p.sessions.length>1?"Asked "+p.sessions.length+" times · ":"")+(p.sessions||[]).map(month).join(" · "),"lv-card-k",c);
   el("strong",p.facts,"lv-card-t",c);
   if(p.apply)el("p","How to answer: "+p.apply,"lv-card-a",c);
   if(p.cite)el("p","Case: "+p.cite,"lv-card-s",c);
  });
 }
 top();
}

function timeline(s,x){
 state.screen="timeline";state.s=s;var w=clear();
 el("p",s.name+" · Timeline","lv-kicker",w);el("h2",x.title,"lv-title",w);if(x.intro)el("p",x.intro,"lv-sub",w);
 var ol=el("ol",undefined,"lv-tl",w);
 (x.events||[]).forEach(function(e){
  var li=el("li",undefined,"lv-tl-item",ol);
  el("span",e.when,"lv-tl-when",li);
  var d=el("div",undefined,"lv-tl-body",li);el("strong",e.title,"",d);if(e.text)el("p",e.text,"",d);if(e.why)el("p",e.why,"lv-tl-why",d);
 });
 top();
}

/* v115: a unit is a page with tabs — Learn, Questions, Cases, Sections. */
var TABS=[["learn","Learn"],["questions","Questions"],["cases","Cases"],["sections","Sections"],["words","Words"]];
function unitTopics(s,i){return examTopics(s).filter(function(t){return t.unit===i+1;});}
function unitSections(s,i){var S=root.LAW_UNIT_SECTIONS;return S&&S[s.id+":"+i]||null;}
function unitText(s,i){var S=root.LESSON_SCROLLS||{};return lessons(s,i).map(function(l){try{return JSON.stringify(l)+JSON.stringify(S[l.id]||{});}catch(e){return "";}}).join(" ");}
function unitCases(s,i){
 var out=[],seen={},S=root.LESSON_SCROLLS||{},book=root.LawCaseBook,L=root.LAW_EXAM_LINKS||{};
 function add(name,ref,line){var k=bare(name);if(!k||seen[k])return;seen[k]=1;out.push({name:name,ref:ref,line:line||""});}
 lessons(s,i).forEach(function(l){((S[l.id]||{}).cards||[]).forEach(function(c){if(c.k==="casecard"&&S["case-"+c.id]){var st=S["case-"+c.id];add(st.title+(parseInt(st.year,10)?" ("+parseInt(st.year,10)+")":""),"case-"+c.id,c.line);}});});
 unitTopics(s,i).forEach(function(t){var x=L[t.id];if(x)(x.cases||[]).forEach(function(c){var line="";if(c[1]&&book&&book.cases){var bc=book.cases.filter(function(y){return y.id===c[1];})[0];if(bc)line=bc.rule;}if(!line&&c[1]&&S[c[1]]&&S[c[1]].cards&&S[c[1]].cards[0])line=S[c[1]].cards[0].p||"";add(c[0],c[1],line);});});
 if(book&&book.cases){var text=unitText(s,i),id=s.paper||s.id;
  book.cases.forEach(function(c){if(c.subject!==id)return;var first=String(c.name).split(/ v\.? /)[0];
   if(first.length<8||/^(State|Union|The|In re)\b/.test(first)){if(text.indexOf(c.name)<0)return;}else if(text.indexOf(first)<0)return;
   add(c.name+(c.year?" ("+c.year+")":""),c.id,c.rule);});}
 return out;
}
function level(s,i,tab){
 state.screen="level";state.s=s;state.i=i;state.tab=tab=tab||state.tab||"learn";
 if(state.lastUnit!==s.id+":"+i){state.lastUnit=s.id+":"+i;if(!arguments[2])state.tab=tab="learn";}
 var w=clear(),u=s.units[i];
 el("p",s.name+" · "+u[0],"lv-kicker",w);el("h2",u[1],"lv-title",w);
 var counts={learn:1,questions:unitTopics(s,i).length,cases:unitCases(s,i).length,sections:(unitSections(s,i)||{rows:[]}).rows.length,words:unitWords(s,i).length};
 var bar=el("div",undefined,"lv-tabs",w);bar.setAttribute("role","tablist");
 TABS.forEach(function(t){if(!counts[t[0]])return;var b=btn(t[1],"lv-tab"+(t[0]===tab?" is-on":""),bar,function(){level(s,i,t[0]);});b.setAttribute("role","tab");b.setAttribute("aria-selected",t[0]===tab?"true":"false");b.setAttribute("data-tab",t[0]);});
 var body=el("div",undefined,"lv-tabbody",w);
 if(tab==="questions")tabQuestions(body,s,i);else if(tab==="cases")tabCases(body,s,i);else if(tab==="sections")tabSections(body,s,i);else if(tab==="words")tabWords(body,s,i);else tabLearn(body,s,i);
 top();var on=bar.querySelector(".is-on");if(on&&on.scrollIntoView)try{on.scrollIntoView({block:"nearest",inline:"center"});}catch(e){}
}
function tabLearn(w,s,i){
 var ls=LS(),ids=scrollIds(s,i),all=lessons(s,i);
 var steps=el("ol",undefined,"lv-steps",w);
 var next=-1;
 all.forEach(function(l){
  var has=ids.indexOf(l.id)>=0,seen=has&&ls.seen&&ls.seen(l.id);
  if(has&&!seen&&next<0)next=ids.indexOf(l.id);
  var li=el("li",undefined,"lv-step"+(seen?" is-seen":""),steps);
  var b=btn(undefined,"lv-step-btn",li,has?function(){play(s,i,ids.indexOf(l.id),false);}:null);
  el("span",seen?"✓":"📜","lv-mark",b).setAttribute("aria-hidden","true");el("span",l.title,"",b);
 });
 var q=el("li",undefined,"lv-step lv-step-quiz",steps);
 var qb=btn(undefined,"lv-step-btn",q,function(){quizStart(s,i);});
 el("span",store.done[key(s,i)]?"★":"❓","lv-mark",qb).setAttribute("aria-hidden","true");el("span","Quick quiz · 5 questions","",qb);
 var nav=el("div",undefined,"lv-nav",w);
 if(next>=0)btn(next===0?"Start ▶":"Continue ▶","lv-go",nav,function(){play(s,i,next,true);});
 else btn("Take the quiz →","lv-go",nav,function(){quizStart(s,i);});
}
function tabQuestions(w,s,i){
 el("p","Asked again and again in past KSLU papers.","lv-sub",w);
 var list=el("div",undefined,"lv-list",w);
 unitTopics(s,i).forEach(function(t){topicCard(list,s,t);});
}
function caseRow(list,s,c){
 var ls=LS(),book=root.LawCaseBook,F=root.LAW_CASE_FILMS||{};
 var inBook=c.ref&&book&&book.cases&&book.cases.some(function(y){return y.id===c.ref;}),story=c.ref&&ls&&ls.has&&ls.has(c.ref);
 var film=c.ref&&F[c.ref];
 if(film){
  var card=el("div",undefined,"lv-film-card",list);card.setAttribute("data-case-ref",c.ref);
  el("strong",c.name,"lv-film-name",card);if(c.line)el("p",c.line,"lv-film-line",card);
  var row=el("div",undefined,"lv-film-btns",card);
  btn("🎬 Story","lv-film-btn",row,function(){filmStory(s,c.ref);}).setAttribute("data-film","story");
  btn("📝 Revise","lv-film-btn",row,function(){filmRevise(s,c.ref);}).setAttribute("data-film","revise");
  return;
 }
 var b=btn(undefined,"lv-tile lv-case",list,function(){openCaseRef(c.name,c.ref);});b.setAttribute("data-case-ref",c.ref||"");
 el("span",story?"▶":inBook?"⚖️":"↗","lv-emoji lv-case-e",b).setAttribute("aria-hidden","true");
 var t=el("span",undefined,"lv-text",b);el("strong",c.name,"",t);if(c.line)el("small",c.line,"",t);
}
function mustCases(s,i){
 var M=root.LAW_UNIT_CASES&&root.LAW_UNIT_CASES[s.id+":"+i];if(!M)return null;
 var all=unitCases(s,i),byRef={},byName={};all.forEach(function(c){if(c.ref)byRef[c.ref]=c;byName[bare(c.name)]=c;});
 var book=root.LawCaseBook,S=root.LESSON_SCROLLS||{};
 return M.map(function(r){var hit=(r[1]&&byRef[r[1]])||byName[bare(r[0])];var line=hit?hit.line:"";
  if(!line&&r[1]){if(book&&book.cases){var bc=book.cases.filter(function(y){return y.id===r[1];})[0];if(bc)line=bc.rule;}if(!line&&S[r[1]]&&S[r[1]].cards&&S[r[1]].cards[0])line=S[r[1]].cards[0].p||"";}
  return {name:r[0],ref:r[1],spell:r[2],line:line};});
}
function tabCases(w,s,i){
 var must=mustCases(s,i),all=unitCases(s,i);
 if(!must){var l0=el("div",undefined,"lv-list",w);all.forEach(function(c){caseRow(l0,s,c);});return;}
 el("h3","Must know","lv-group",w);
 var list=el("div",undefined,"lv-list",w);must.forEach(function(c){caseRow(list,s,c);});
 var mr={},mn={};must.forEach(function(c){if(c.ref)mr[c.ref]=1;mn[bare(c.name)]=1;});
 var seenRef={},more=all.filter(function(c){if(mr[c.ref]||mn[bare(c.name)])return false;if(c.ref){if(seenRef[c.ref])return false;seenRef[c.ref]=1;}return true;});
 if(more.length){
  var d=el("details",undefined,"lv-more",w);el("summary","More cases ("+more.length+")","",d);
  var l2=el("div",undefined,"lv-list",d);more.forEach(function(c){caseRow(l2,s,c);});
 }
}

/* 🎬 Story: full-screen scenes like a film script. 📝 Revise: the points to write in the exam. */
var filmShell=null;
function closeFilm(){if(filmShell){filmShell.remove();filmShell=null;doc.documentElement.style.overflow="";doc.removeEventListener("keydown",filmKey,true);}}
function filmKey(e){if(e.key==="Escape"){e.preventDefault();closeFilm();}}
function filmFrame(label){
 closeFilm();doc.documentElement.style.overflow="hidden";
 filmShell=el("div",undefined,"lvf",doc.body);filmShell.setAttribute("role","dialog");filmShell.setAttribute("aria-modal","true");filmShell.setAttribute("aria-label",label);
 var top=el("div",undefined,"lvf-top",filmShell);btn("✕","lvf-x",top,closeFilm).setAttribute("aria-label","Close");
 var prog=el("div",undefined,"lvf-prog",top);var fill=el("span",undefined,"",prog);
 doc.addEventListener("keydown",filmKey,true);
 return {shell:filmShell,set:function(f){fill.style.width=Math.round(Math.max(0,Math.min(1,f))*100)+"%";}};
}
function filmStory(s,ref){
 var F=root.LAW_CASE_FILMS[ref],f=filmFrame("Story: "+F.title),sc=el("div",undefined,"lvf-scroll",f.shell);sc.tabIndex=0;
 var first=el("section",undefined,"lvf-card lvf-title",sc);el("div","🎬","lvf-e",first);el("h2",F.title,"lvf-h",first);el("p",F.cite,"lvf-cite",first);el("p",F.note,"lvf-note",first);el("p","Swipe up ↑","lvf-hint",first);
 F.scenes.forEach(function(sn){
  var c=el("section",undefined,"lvf-card",sc);
  el("div",sn.e,"lvf-e",c);el("p",sn.slug,"lvf-slug",c);el("p",sn.where,"lvf-where",c);
  if(sn.dir)el("p","🎥 "+sn.dir,"lvf-dir",c);
  var ls=el("div",undefined,"lvf-lines",c);sn.lines.forEach(function(l){var r=el("p",undefined,"lvf-line",ls);el("span",l[0],"lvf-who",r);el("span",l[1],"lvf-say",r);});
 });
 var end=el("section",undefined,"lvf-card",sc);el("div","📝","lvf-e",end);el("h2","Now revise it","lvf-h",end);el("p","The points to write in your exam.","lvf-where",end);
 btn("Open Revise →","lvf-go",end,function(){filmRevise(s,ref);});
 sc.addEventListener("scroll",function(){var m=sc.scrollHeight-sc.clientHeight;f.set(m>0?sc.scrollTop/m:1);},{passive:true});
 try{sc.focus({preventScroll:true});}catch(e){}
}
function filmRevise(s,ref){
 var F=root.LAW_CASE_FILMS[ref],R=F.revise,f=filmFrame("Revise: "+F.title);f.set(1);
 var b=el("div",undefined,"lvf-rev",f.shell);
 el("p","📝 Revise","lvf-slug",b);el("h2",F.title,"lvf-h",b);el("p",F.cite,"lvf-cite",b);
 function block(t,items,cls){var d=el("section",undefined,"lvf-block "+(cls||""),b);el("h3",t,"",d);if(typeof items==="string"){el("p",items,"",d);return;}var ul=el(cls==="is-tests"?"ol":"ul",undefined,"",d);items.forEach(function(x){el("li",x,"",ul);});}
 block("Facts",R.facts);block("Issues",R.issue);block("Held",R.held);block("The six tests",R.tests,"is-tests");
 block("✍️ Write this in the exam",R.write,"is-write");
 el("p",R.link,"lvf-link",b);
 var nav=el("div",undefined,"lvf-nav",b);btn("🎬 Watch the story","lvf-go lvf-go2",nav,function(){filmStory(s,ref);});btn("Done","lvf-go",nav,closeFilm);
}

/* v116: unit words — hard words from the unit's lessons + the must-know case names (to spell). */
function unitWords(s,i){
 var S=root.LESSON_SCROLLS||{},out=[],seen={};
 function add(w){var k=low(w.w);if(!k||seen[k])return;seen[k]=1;out.push(w);}
 lessons(s,i).forEach(function(l){((S[l.id]||{}).cards||[]).forEach(function(c){
  if(c.k==="word"&&c.w&&c.means)add({w:c.w,m:c.means,parts:Array.isArray(c.parts)?c.parts.map(function(p){return p[0]+" — "+p[1];}).join(" · "):"",hook:c.hook||"",e:"📘"});
 });});
 (mustCases(s,i)||[]).forEach(function(c){if(!c.spell)return;var masked=c.name.split(c.spell).join(c.spell.replace(/[A-Za-z]/g,"_"));add({w:c.spell,m:"Case: "+(c.line||masked),fact:masked+(c.line?" — "+c.line:""),e:"⚖️",kind:"case"});});
 return out;
}
function tabWords(w,s,i){
 var ws=unitWords(s,i),cases=ws.filter(function(x){return x.kind==="case";}).length;
 el("p",(ws.length-cases)+" words and "+cases+" case names from this unit.","lv-sub",w);
 var go=btn("Play unit words →","lv-go lv-words-go",w,function(){var back=function(){state.pending=[s,i,"words"];if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.navigate("learn");if(state.pending&&location.hash==="#learn"){var pd=state.pending;state.pending=null;state.restoredAt=Date.now();level(pd[0],pd[1],pd[2]);}};if(root.LawWordCourse&&root.LawWordCourse.openUnit)root.LawWordCourse.openUnit(s.id+":"+i,back);});go.setAttribute("data-words-go",s.id+":"+i);
 el("p","📖 Learn · 🎯 Practice · 🔗 Match · ✍️ Spell · 🏆 Test","lv-sub",w);
 var list=el("div",undefined,"lv-chips lv-word-chips",w);
 ws.forEach(function(x){el("span",(x.kind==="case"?"⚖️ ":"")+x.w,"lv-chip lv-wchip",list);});
}
function tabSections(w,s,i){
 var S=unitSections(s,i);if(!S)return;
 el("p",S.act,"lv-sub",w);
 var list=el("div",undefined,"lv-secs",w);
 S.rows.forEach(function(r){var d=el("div",undefined,"lv-sec",list);el("strong",r[0],"lv-sec-k",d);el("span",r[1],"lv-sec-t",d);});
}

/* Play scrolls one after another; after the last one go to the quiz. */
function play(s,i,k,chain){
 var ids=scrollIds(s,i),ls=LS();if(!ls||!ids[k])return;
 var last=k+1>=ids.length;
 ls.open(ids[k],{
  doneLabel:chain?(last?"Start the quiz →":"Next scroll →"):"Back to the level",
  onClose:function(){if(state.screen==="level"&&state.s===s&&state.i===i)level(s,i,"learn");},
  onDone:function(){if(!chain)return;if(last)quizStart(s,i);else play(s,i,k+1,true);}
 });
}

function questions(s,i){
 var pool=[];
 lessons(s,i).forEach(function(l){(l.qs||[]).forEach(function(q){
  if((q.t==="mcq"||q.t==="fill")&&Array.isArray(q.o)&&typeof q.a==="number"&&q.o[q.a]!==undefined)pool.push({q:q.q,o:q.o,a:q.a,why:q.why});
  else if(q.t==="tf"&&typeof q.a==="boolean")pool.push({q:q.q,o:["True","False"],a:q.a?0:1,why:q.why,tf:true});
 });});
 return shuffle(pool).slice(0,5).map(function(q){
  if(q.tf)return q;
  var order=shuffle(q.o.map(function(_,k){return k;}));
  return {q:q.q,o:order.map(function(k){return q.o[k];}),a:order.indexOf(q.a),why:q.why};
 });
}

function quizStart(s,i){state.quiz=questions(s,i);state.pos=0;state.right=0;state.s=s;state.i=i;if(!state.quiz.length){finish();return;}ask();}
function ask(){
 state.screen="quiz";var w=clear(),q=state.quiz[state.pos],s=state.s;
 var head=el("div",undefined,"lv-qhead",w);el("span",s.units[state.i][0]+" quiz","",head);el("span",(state.pos+1)+" / "+state.quiz.length,"",head);
 el("p",q.q,"lv-q",w);
 var opts=el("div",undefined,"lv-opts",w),fb=el("div",undefined,"lv-fb",w);fb.setAttribute("aria-live","polite");
 q.o.forEach(function(o,k){
  btn(o,"lv-opt",opts,function(){
   if(opts.dataset.done)return;opts.dataset.done="1";
   var good=k===q.a;if(good)state.right++;
   Array.prototype.forEach.call(opts.children,function(b,j){b.disabled=true;if(j===q.a)b.classList.add("is-right");else if(j===k)b.classList.add("is-wrong");});
   el("strong",good?"Right ✓":"Not quite","",fb);if(q.why)el("p",q.why,"",fb);
   btn(state.pos+1<state.quiz.length?"Next →":"See result","lv-go",fb,function(){state.pos++;if(state.pos<state.quiz.length)ask();else finish();}).focus();
  });
 });
 top();focusFirst();
}

function finish(){
 state.screen="result";var s=state.s,i=state.i,n=state.quiz.length,r=state.right;
 var got=!n?3:r===n?3:r>=Math.ceil(n*0.6)?2:r>0?1:0,pass=got>=2;
 var k=key(s,i);
 if(pass){
  if(!store.done[k]&&root.LawPoints&&root.LawPoints.award)try{root.LawPoints.award("learn:"+k,30);}catch(e){}
  store.done[k]=Math.max(store.done[k]||0,got);save();
 }
 var w=clear();
 el("div",stars(got),"lv-stars",w).setAttribute("aria-label",got+" of 3 stars");
 el("h2",n?r+" / "+n:"Level done","lv-title",w);
 el("p",pass?(i+1<s.units.length?"Level cleared.":"Subject finished!"):"Get 3 right to clear it. Read the scrolls again, then retry.","lv-sub",w);
 var nav=el("div",undefined,"lv-nav lv-nav-col",w);
 if(pass&&i+1<s.units.length)btn("Next level →","lv-go",nav,function(){level(s,i+1);});
 btn("Try the quiz again","lv-back",nav,function(){quizStart(s,i);});
 btn("Back to units","lv-back",nav,function(){units(s);});
 top();focusFirst();
}

/* Back button goes up one step inside Learn. */
doc.addEventListener("click",function(e){
 if(!e.target.closest("#back-home")||location.hash!=="#learn"||state.screen==="subjects")return;
 e.preventDefault();e.stopImmediatePropagation();
 if(state.screen==="practise"){if(state.fromUnit)level(state.s,state.i,"questions");else exam(state.s);return;}
 if(state.screen==="units")subjects();else if(state.screen==="level"||state.screen==="exam"||state.screen==="timeline")units(state.s);else level(state.s,state.i);
},true);
if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.subscribe(function(r,prior){if(r==="learn"&&prior!=="learn"){if(state.pending){var pd=state.pending;state.pending=null;state.restoredAt=Date.now();level(pd[0],pd[1],pd[2]);}else if(Date.now()-(state.restoredAt||0)>1500)subjects();}});

root.LawLearn={subjects:SUBJECTS,unitWords:function(id,i){var s=SUBJECTS.filter(function(x){return x.id===id;})[0];return s?unitWords(s,i):[];},open:function(subjectId,unit){
 var s=SUBJECTS.filter(function(x){return x.id===subjectId;})[0];if(!s)return false;
 if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.navigate("learn");
 if(typeof unit==="number"&&open(s,unit))level(s,unit);else units(s);return true;
}};
subjects();

var css=doc.createElement("style");
css.textContent=".lv-words-go{margin:6px 0 10px}.lv-wchip{background:#fff;border:1px solid var(--line,#e2ddd2);cursor:default;font-weight:650}"+
".lv-film-card{background:#fff;border:2px solid #1b2a47;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:8px}.lv-film-name{font-size:1.08rem;line-height:1.35}.lv-film-line{margin:0;font-size:1rem;line-height:1.45;color:#3d4452}.lv-film-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}.lv-film-btn{min-height:52px;border-radius:14px;border:0;background:#1b2a47;color:#fff;font:inherit;font-size:1.02rem;font-weight:800;cursor:pointer}.lv-film-btn[data-film=revise]{background:#fff;color:#1b2a47;border:2px solid #1b2a47}.lv-more{margin-top:16px}.lv-more summary{cursor:pointer;min-height:48px;display:flex;align-items:center;font-weight:800;font-size:1rem;padding:0 4px;color:#1b2a47}.lv-more .lv-list{margin-top:8px}"+
".lvf{position:fixed;inset:0;z-index:2100;background:#101521;color:#f4f1ea;display:flex;flex-direction:column}.lvf-top{display:flex;align-items:center;gap:12px;padding:12px 14px;padding-top:max(12px,env(safe-area-inset-top))}.lvf-x{width:44px;height:44px;border:0;background:none;color:#9aa3b5;font-size:1.3rem;cursor:pointer}.lvf-prog{flex:1;height:8px;border-radius:9px;background:#2a3246;overflow:hidden}.lvf-prog span{display:block;height:100%;width:0;background:#ffc800;transition:width .2s}"+
".lvf-scroll{flex:1;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;display:flex;flex-direction:column;outline:none;overscroll-behavior:contain}.lvf-card{flex:0 0 100%;height:100%;box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;justify-content:center;padding:24px 24px 40px;max-width:640px;width:100%;margin:0 auto}.lvf-title{text-align:center;align-items:center}.lvf-e{font-size:3.6rem;line-height:1.1}.lvf .lvf-h{font-size:1.9rem;line-height:1.25;margin:12px 0 6px;color:#fff!important}.lvf-cite{margin:0;color:#ffc800;font-weight:700}.lvf-note{margin:14px 0 0;color:#9aa3b5;font-size:.95rem}.lvf-hint{margin-top:30px;color:#9aa3b5;font-weight:800}"+
".lvf-slug{margin:12px 0 0;font-size:.9rem;font-weight:900;letter-spacing:.14em;color:#ffc800}.lvf-where{margin:4px 0 0;font-size:1.15rem;font-weight:800;color:#fff}.lvf-dir{margin:12px 0 0;font-size:1rem;font-style:italic;color:#9aa3b5;line-height:1.5}.lvf-lines{margin-top:18px;display:flex;flex-direction:column;gap:14px}.lvf-line{margin:0;display:flex;flex-direction:column;gap:3px}.lvf-who{font-size:.9rem;font-weight:850;color:#8fc2ff}.lvf-say{font-size:1.3rem;line-height:1.45;color:#fff}.lvf-go{min-height:54px;border-radius:16px;border:0;background:#ffc800;color:#1b1b1b;font:inherit;font-size:1.05rem;font-weight:900;cursor:pointer;margin-top:20px;width:100%}.lvf-go2{background:#2a3246;color:#fff}"+
".lvf-rev{flex:1;overflow-y:auto;padding:8px 20px 40px;max-width:640px;width:100%;margin:0 auto;box-sizing:border-box}.lvf-block{background:#1a2131;border-radius:16px;padding:14px 16px;margin:12px 0}.lvf .lvf-block h3{margin:0 0 8px;font-size:.9rem;letter-spacing:.08em;text-transform:uppercase;color:#ffc800!important}.lvf-block p,.lvf-block li{font-size:1.1rem;line-height:1.55;margin:4px 0;color:#fff}.lvf-block ul,.lvf-block ol{padding-left:22px;margin:0}.lvf-block.is-write{background:#f4f1ea}.lvf .lvf-block.is-write h3{color:#1b2a47!important}.lvf-block.is-write li{color:#1b2a47;font-family:Georgia,serif}.lvf-link{color:#8fc2ff;font-size:1rem;line-height:1.5}.lvf-nav{display:grid;gap:10px}"+
".lv-tabs{display:flex;gap:8px;overflow-x:auto;margin:12px -4px 14px;padding:2px 4px 6px;position:sticky;top:0;z-index:2;background:var(--bg,#faf7f0);scrollbar-width:none}.lv-tabs::-webkit-scrollbar{display:none}.lv-tab{flex:1 0 auto;min-height:46px;padding:0 11px;border-radius:999px;border:2px solid var(--line,#e2ddd2);background:#fff;font:inherit;font-size:.97rem;font-weight:800;color:inherit;cursor:pointer}.lv-tab.is-on{background:#1b2a47;border-color:#1b2a47;color:#fff}"+
".lv .lv-case .lv-text strong{font-size:1.05rem}.lv .lv-case .lv-text small{font-size:1rem!important;line-height:1.45;color:#3d4452}.lv .lv-chip{font-size:.98rem}.lv .lv-link-h{font-size:.82rem}.lv .lv-sub{font-size:1rem}.lv-case-e{font-size:1.3rem;flex:0 0 28px;text-align:center}.lv-secs{display:flex;flex-direction:column;gap:10px}.lv-sec{display:flex;flex-direction:column;gap:4px;background:#fff;border:1px solid var(--line,#e2ddd2);border-radius:16px;padding:14px 16px}.lv-sec-k{font-size:1.1rem;color:#1b2a47}.lv-sec-t{font-size:1.02rem;line-height:1.5}.lv-card-k{font-size:.9rem!important}.lv-card-t{font-size:1.08rem!important}"+
".lv-card.lv-qcard{flex-direction:row;align-items:center;gap:12px;text-align:left;width:100%;font:inherit;color:inherit;cursor:pointer;border:2px solid #1b2a47}.lv-qcard-t{flex:1;font-size:1.05rem;font-weight:700;line-height:1.45}.lv-card-q{margin:2px 0;font-size:.95rem;line-height:1.45;font-style:italic}.lv-practise{margin-top:4px}.lv-qimg{margin:12px 0;background:#fff;border:1px solid var(--line,#e2ddd2);border-radius:14px;padding:10px;overflow:hidden}.lv-qimg-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:8px;background:#f4f4f4}.lv-qimg img{display:block;width:900px;max-width:none;height:auto}.lv-qimg-hint{margin:6px 0 0;font-size:.78rem;font-weight:800;color:var(--muted,#5b6472)}.lv-qimg-text{margin:8px 0 0;font-weight:750;line-height:1.45}.lv-qimg figcaption{margin-top:8px;font-size:.8rem;color:var(--muted,#5b6472);line-height:1.4}.lv-mine{background:#fff;border:1px solid var(--line,#e2ddd2);border-radius:14px;padding:6px 14px 12px;margin-bottom:10px}.lv-none{font-size:.88rem;color:var(--muted,#5b6472)}"+
".lv-search input{width:100%;box-sizing:border-box;min-height:50px;padding:10px 14px;border:2px solid var(--line,#e2ddd2);border-radius:14px;font:inherit;font-size:1rem;background:#fff}.lv-results{display:flex;flex-direction:column;gap:6px;margin:8px 0}.lv-result{display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-height:48px;padding:8px 12px;border:1px solid var(--line,#e2ddd2);border-radius:12px;background:#fff;font:inherit;font-size:.92rem;color:inherit;cursor:pointer}.lv-result-t{flex:1}.lv-result strong{font-size:.8rem;color:#2b70c9;white-space:nowrap}.lv-check{margin:12px 0}.lv-check:disabled{background:#cfd3da;cursor:default}"+
".lv-score{display:flex;flex-direction:column;gap:2px;text-align:center;padding:16px;border-radius:16px;background:#1b2a47;color:#fff;margin:8px 0 12px}.lv .lv-score strong,.lv .lv-score span{color:#fff}.lv-score strong{font-size:1.5rem}.lv-res-sec{border-radius:14px;padding:6px 14px 10px;margin:10px 0;border:1px solid}.lv-res-sec h3{font-size:.9rem;margin:8px 0}.lv-res-sec.is-right{background:#eefaf0;border-color:#9fd3aa}.lv-res-sec.is-wrong{background:#fdeeee;border-color:#e6a9a9}.lv-res-sec.is-missed{background:#fff8e6;border-color:#ecd6a4}.lv-res-item{padding:6px 0;border-top:1px solid rgba(0,0,0,.06)}.lv-res-item:first-of-type{border-top:0}.lv-res-name{background:none;border:0;padding:4px 0;font:inherit;font-weight:750;text-align:left;color:inherit;cursor:pointer;text-decoration:underline;text-decoration-color:rgba(0,0,0,.25)}.lv-res-item p{margin:2px 0 4px;font-size:.9rem;line-height:1.45}"+
".lv-link-h{margin:8px 0 0;font-size:.74rem;font-weight:850;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#5b6472)}.lv-chips{display:flex;flex-wrap:wrap;gap:7px}.lv-chip{text-align:left;min-height:40px;padding:8px 12px;border-radius:12px;font:inherit;font-size:.88rem;line-height:1.3;cursor:pointer;color:inherit}.lv-chip-concept{background:#eef5ff;border:1px solid #c5dbf5}.lv-chip-case{background:#fff7e6;border:1px solid #ecd6a4;font-weight:650}.lv-chip-case.is-ext{background:#fff;border-style:dashed}"+
".lv-group{margin:22px 2px 8px;font-size:.8rem;font-weight:850;text-transform:uppercase;letter-spacing:.07em;color:var(--muted,#5b6472)}.lv-card{background:#fff;border:1px solid var(--line,#e2ddd2);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:6px}.lv-card-k{font-size:.78rem;font-weight:800;color:#8a6a10}.lv-card-t{font-size:1rem;line-height:1.4}.lv-card-s{margin:0;font-size:.82rem;color:var(--muted,#5b6472)}.lv-card-a{margin:0;font-size:.93rem;line-height:1.5}.lv-card-go{align-self:flex-start;margin-top:4px;min-height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--line,#e2ddd2);background:#faf8f3;font:inherit;font-weight:800;font-size:.88rem;color:inherit;cursor:pointer}"+
".lv-tl{list-style:none;padding:0;margin:14px 0;border-left:3px solid #e2ddd2;margin-left:8px}.lv-tl-item{position:relative;padding:0 0 18px 20px}.lv-tl-item:before{content:\"\";position:absolute;left:-9px;top:4px;width:15px;height:15px;border-radius:50%;background:#1b2a47;border:3px solid #fff}.lv-tl-when{display:inline-block;font-size:.8rem;font-weight:850;background:#1b2a47;color:#fff;border-radius:8px;padding:2px 8px;margin-bottom:6px}.lv-tl-body strong{display:block;font-size:1rem;line-height:1.35}.lv-tl-body p{margin:4px 0 0;line-height:1.5;font-size:.95rem}.lv-tl-why{color:var(--muted,#5b6472);font-style:italic}"+
".home-main{display:flex;flex-direction:column;gap:10px}.home-main .home-main-card{display:flex;align-items:center;justify-content:space-between;min-height:64px;padding:16px 20px}.home-main .home-main-card .home-arrow{position:static}.lv{max-width:560px;margin:0 auto;padding-bottom:24px}.lv-title{margin:8px 0 2px;font-size:1.45rem;line-height:1.25}.lv-sub{color:var(--muted,#5b6472);margin:4px 0 14px;font-size:.93rem}.lv-kicker{margin:6px 0 0;font-size:.78rem;font-weight:850;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#5b6472)}"+
".lv-list{display:flex;flex-direction:column;gap:10px}.lv-tile{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 16px;border:1px solid var(--line,#e2ddd2);border-radius:16px;background:#fff;font:inherit;color:inherit;cursor:pointer;min-height:64px}"+
".lv-tile.is-done{border-color:#c9b47a;background:#fffbef}.lv-tile.is-locked{opacity:.55;cursor:default}.lv-emoji{font-size:1.6rem}.lv-text{display:flex;flex-direction:column;gap:3px;flex:1}.lv-text strong{font-size:1rem;line-height:1.3}.lv-text small{color:var(--muted,#5b6472);font-size:.84rem}.lv-level.is-done .lv-text small{color:#b08a1c;letter-spacing:2px;font-size:1rem}.lv-arrow{color:var(--muted,#5b6472)}"+
".lv-num{flex:0 0 38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1b2a47;color:#fff;font-weight:850}.lv-level.is-locked .lv-num{background:#e9e4d8;color:inherit}"+
".lv-steps{list-style:none;padding:0;margin:14px 0;display:flex;flex-direction:column;gap:8px}.lv-step-btn{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border:1px solid var(--line,#e2ddd2);border-radius:14px;background:#fff;font:inherit;font-size:.97rem;color:inherit;cursor:pointer;min-height:52px}.lv-step.is-seen .lv-step-btn{background:#f3f7f1}.lv-mark{flex:0 0 24px;text-align:center}.lv-step-quiz .lv-step-btn{border-style:dashed}"+
".lv-nav{display:flex;gap:10px;margin:16px 0}.lv-nav-col{flex-direction:column}.lv-go,.lv-back{min-height:52px;border-radius:14px;font:inherit;font-weight:800;font-size:1rem;cursor:pointer;width:100%}.lv-go{background:#1b2a47;color:#fff;border:0}.lv-back{background:#fff;border:1px solid var(--line,#e2ddd2);color:inherit}"+
".lv-qhead{display:flex;justify-content:space-between;font-size:.82rem;font-weight:800;color:var(--muted,#5b6472);margin-top:8px}.lv-q{font-size:1.2rem;line-height:1.45;margin:12px 0}.lv-opts{display:grid;gap:9px}.lv-opt{text-align:left;padding:14px;border:1px solid var(--line,#e2ddd2);border-radius:14px;background:#fff;min-height:52px;font:inherit;font-size:1rem;line-height:1.4;color:inherit;cursor:pointer}.lv-opt.is-right{background:#e6f3e6;border-color:#5b9a5b}.lv-opt.is-wrong{background:#fbe9e7;border-color:#c0625a}.lv-opt:disabled{cursor:default;color:inherit}"+
".lv-fb{margin-top:12px}.lv-fb p{margin:6px 0 12px;line-height:1.5}.lv-stars{font-size:2.6rem;color:#c99a1d;letter-spacing:4px;text-align:center;margin-top:18px}.lv-nav-col+*{}.lv button:focus-visible{outline:3px solid #7691b3;outline-offset:2px}";
doc.head.appendChild(css);
})(window);
