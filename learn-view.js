/* Learn v108 (v112: concepts and cases linked under each repeated topic; v111: each subject also lists repeated exam questions and timelines after its units) — one page for the KSLU Semester I syllabus.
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
 var ex=examTopics(s),pr=examProblems(s);
 if(ex.length||pr.length){
  el("h3","Exam","lv-group",w);
  var el2=el("div",undefined,"lv-list",w);
  var b=btn(undefined,"lv-tile lv-extra",el2,function(){exam(s);});b.setAttribute("data-extra","exam");
  el("span","📝","lv-emoji",b).setAttribute("aria-hidden","true");
  var t=el("span",undefined,"lv-text",b);el("strong","Repeated exam questions","",t);el("small",ex.length+" topics · "+pr.length+" problems, from past KSLU papers","",t);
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
function exam(s){
 state.screen="exam";state.s=s;var w=clear(),A=paperData();
 el("p",s.name,"lv-kicker",w);el("h2","Repeated exam questions","lv-title",w);
 el("p","Topics asked most often in past KSLU papers"+(A&&A.range?" ("+A.range+")":"")+". This shows the past, not a guarantee for your paper.","lv-sub",w);
 if(root.LAW_EXAM_LINKS&&examTopics(s).some(function(t){return root.LAW_EXAM_LINKS[t.id];}))el("p","💡 opens the lesson · ⚖️ case summary · ▶ case story · ↗ Indian Kanoon","lv-sub",w);
 var list=el("div",undefined,"lv-list",w);
 examTopics(s).forEach(function(t){
  var c=el("article",undefined,"lv-card",list);c.setAttribute("data-topic",t.id);
  el("small",(ROMAN[t.unit]||"")+" · asked in "+t.count+" of "+t.of+" papers","lv-card-k",c);
  el("strong",t.topic,"lv-card-t",c);
  if(t.sessions&&t.sessions.length)el("p",t.sessions.map(month).join(" · "),"lv-card-s",c);
  links(c,t.id);
  if(t.unit>=1&&t.unit<=s.units.length)btn("Study "+ROMAN[t.unit]+" →","lv-card-go",c,function(){level(s,t.unit-1);});
 });
 var pr=examProblems(s);
 if(pr.length){
  el("h3","Problem questions","lv-group",w);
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

function level(s,i){
 state.screen="level";state.s=s;state.i=i;var w=clear(),ls=LS();
 var u=s.units[i],ids=scrollIds(s,i),all=lessons(s,i);
 el("p",s.name+" · "+u[0],"lv-kicker",w);el("h2",u[1],"lv-title",w);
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
 top();focusFirst();
}

/* Play scrolls one after another; after the last one go to the quiz. */
function play(s,i,k,chain){
 var ids=scrollIds(s,i),ls=LS();if(!ls||!ids[k])return;
 var last=k+1>=ids.length;
 ls.open(ids[k],{
  doneLabel:chain?(last?"Start the quiz →":"Next scroll →"):"Back to the level",
  onClose:function(){if(state.screen==="level"&&state.s===s&&state.i===i)level(s,i);},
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
 if(state.screen==="units")subjects();else if(state.screen==="level"||state.screen==="exam"||state.screen==="timeline")units(state.s);else level(state.s,state.i);
},true);
if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.subscribe(function(r,prior){if(r==="learn"&&prior!=="learn")subjects();});

root.LawLearn={subjects:SUBJECTS,open:function(subjectId,unit){
 var s=SUBJECTS.filter(function(x){return x.id===subjectId;})[0];if(!s)return false;
 if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.navigate("learn");
 if(typeof unit==="number"&&open(s,unit))level(s,unit);else units(s);return true;
}};
subjects();

var css=doc.createElement("style");
css.textContent=".lv-link-h{margin:8px 0 0;font-size:.74rem;font-weight:850;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#5b6472)}.lv-chips{display:flex;flex-wrap:wrap;gap:7px}.lv-chip{text-align:left;min-height:40px;padding:8px 12px;border-radius:12px;font:inherit;font-size:.88rem;line-height:1.3;cursor:pointer;color:inherit}.lv-chip-concept{background:#eef5ff;border:1px solid #c5dbf5}.lv-chip-case{background:#fff7e6;border:1px solid #ecd6a4;font-weight:650}.lv-chip-case.is-ext{background:#fff;border-style:dashed}"+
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
