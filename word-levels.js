/* Legal Words v109 (v116: unit words sections + ✍️ Spell puzzle stage; v110: no voice; Learn is one full screen per card; the quiz button stays in one place) — a Duolingo-style word course (Games → Legal Words).
   Sections → units → stages on a winding path. All stages are open.
   Stage types and how to clear them:
     📖 Learn    — scroll down through the word cards (meaning, parts, hook, opposite, don't-mix-up, example, fact) to the end.
     🎯 Practice — answer with 3 hearts; a wrong answer costs a heart and comes back at the end. Finish with a heart left.
     🔗 Match    — match every word to its meaning.
     🏆 Unit test — 10 questions on the whole unit; 8 right to pass.
   Words: word-levels-data.js (basic + subject levels), exam-words-1..4.js, advanced-english-words.js (difficult words)
   and confusing-pairs-data.js (words people mix up). Text-only rendering.
   Saves only progress: law-learning-word-course-v1 = {stars:{"unit:stage":1-3}, xp, streak:{day,count}, missed:{word:n}}. */
(function(root){
"use strict";
var doc=root.document;
var app=doc.querySelector("#words-view .word-v19"),chooser=doc.getElementById("w-chooser");
if(!app||!chooser||!Array.isArray(root.LAW_WORD_LEVELS)||!root.LAW_WORD_LEVELS.length)return;
var KEY="law-learning-word-course-v1";

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function low(s){return String(s||"").toLowerCase().trim();}
function short(m){m=String(m||"").trim();if(m.length<=90)return m;var cut=m.slice(0,88);var sp=cut.lastIndexOf(" ");return cut.slice(0,sp>40?sp:88).replace(/[,;:]$/,"")+"…";}

/* ───── Build the course from all word sources ───── */
var SECTIONS=[],seen={};
function addSection(id,title,emoji,color,units){units=units.filter(function(u){return u.words.length>=2;});if(units.length)SECTIONS.push({id:id,title:title,e:emoji,color:color,units:units});}
function take(w){var k=low(w.w);if(!k||seen[k])return false;seen[k]=1;return true;}
function chunk(list,n){var out=[];for(var i=0;i<list.length;i+=n)out.push(list.slice(i,i+n));
 if(out.length>1&&out[out.length-1].length<4){var last=out.pop();out[out.length-1]=out[out.length-1].concat(last);}return out;}
function nameUnit(words){return words.slice(0,3).map(function(w){return w.w;}).join(", ")+(words.length>3?"…":"");}

var L=root.LAW_WORD_LEVELS;
function fromLevels(basic){return L.filter(function(l){return !!l.basic===basic;}).map(function(l){
 return {id:l.id,title:l.title,e:l.e,words:l.words.filter(take).map(function(w){var o={};for(var k in w)o[k]=w[k];o.e=o.e||l.e;return o;})};});}
addSection("basic","Basic words","🌱","#58a700",fromLevels(true));
addSection("subject","Subject words","📚","#1cb0f6",fromLevels(false));

var CATS=[["Exam Skills","Exam command words","✍️","#ce82ff"],["General Legal","General legal words","⚖️","#ff9600"],["Constitution & Administrative","Constitution words","🏛️","#2b70c9"],
 ["Contract, Tort & Consumer","Contract, tort & consumer","🤝","#e5a000"],["Criminal, Procedure & Evidence","Criminal, procedure & evidence","🚔","#ea2b2b"],
 ["Family, Property & Civil Procedure","Family, property & civil procedure","👪","#00a2a2"],["Jurisprudence & Other Subjects","Jurisprudence & more","🧠","#8e5cd9"]];
var ROWS=Array.isArray(root.EXAM_WORD_ROWS)?root.EXAM_WORD_ROWS:[];
CATS.forEach(function(c,ci){
 var words=ROWS.filter(function(r){return r&&r[2]===c[0];}).map(function(r){return {w:r[0],m:r[1],e:c[2],fact:"Group: "+c[0]+"."};}).filter(take);
 addSection("ex"+ci,c[1],c[2],c[3],chunk(words,8).map(function(ws,i){return {id:"ex"+ci+"-"+(i+1),title:nameUnit(ws),e:c[2],words:ws};}));
});
var ADV=Array.isArray(root.LAW_ADVANCED_ENGLISH_ROWS)?root.LAW_ADVANCED_ENGLISH_ROWS:[];
(function(){
 var words=ADV.map(function(r){return {w:r[0],m:r[1],ex:r[2],hook:r[3]?"In short: "+r[3]:"",e:"💎"};}).filter(take);
 addSection("adv","Difficult words","💎","#ff4b4b",chunk(words,8).map(function(ws,i){return {id:"adv-"+(i+1),title:nameUnit(ws),e:"💎",words:ws};}));
})();
var CONF=Array.isArray(root.CONFUSING_WORDS)?root.CONFUSING_WORDS:[];
[["law","Confusing law words","🔀","#ff86d0"],["writing","Confusing writing words","✒️","#a5a5a5"]].forEach(function(g){
 var sets=CONF.filter(function(s){return s&&s.group===g[0]&&Array.isArray(s.words);});
 var units=[];
 for(var i=0;i<sets.length;i+=4){
  var group=sets.slice(i,i+4),words=[],pairs=[];
  group.forEach(function(s){
   s.words.forEach(function(w,k){
    var others=s.words.filter(function(_,j){return j!==k;});
    var exq=(s.q||[]).filter(function(q){return q[1]===k;})[0];
    words.push({w:w,m:(s.means||[])[k]||"",e:g[2],hook:s.tip||"",pair:others.map(function(o,j){var oi=s.words.indexOf(o);return o+" — "+((s.means||[])[oi]||"");}).join("; "),ex:exq?exq[0].replace("____",w):"",fact:s.src?"Source: "+s.src:"",set:s.id});
   });
   (s.q||[]).forEach(function(q){pairs.push({q:q[0],o:s.words.slice(),a:q[1],set:s.id});});
  });
  units.push({id:"cf-"+g[0]+"-"+(units.length+1),title:group.map(function(s){return s.words.join(" / ");}).slice(0,2).join(", ")+(group.length>2?"…":""),e:g[2],words:words,pairs:pairs,confusing:true});
 }
 addSection("cf-"+g[0],g[1],g[2],g[3],units);
});

/* Stages of a unit: Learn/Practice for every 4 words, then Match and the Unit test. */
function stagesOf(u){
 if(u.stages)return u.stages;
 var st=[],groups=[];
 for(var i=0;i<u.words.length;i+=4)groups.push(u.words.slice(i,i+4));
 if(groups.length>1&&groups[groups.length-1].length<2){var last=groups.pop();groups[groups.length-1]=groups[groups.length-1].concat(last);}
 groups.forEach(function(g,k){st.push({t:"learn",icon:"📖",name:"Learn "+(k+1),words:g});st.push({t:"practice",icon:"🎯",name:"Practice "+(k+1),words:g});});
 st.push({t:"match",icon:"🔗",name:"Match",words:u.words});
 if(u.spell){var sp=u.words.filter(function(w){return w.kind==="case";}).concat(u.words.filter(function(w){return w.kind!=="case"&&w.w.length<=14;}).slice(0,3)).slice(0,8);if(sp.length)st.push({t:"spell",icon:"✍️",name:"Spell",words:sp});}
 st.push({t:"test",icon:"🏆",name:"Unit test",words:u.words});
 u.stages=st;return st;
}
var UNIT_BY_ID={};SECTIONS.forEach(function(s){s.units.forEach(function(u){u.section=s;UNIT_BY_ID[u.id]=u;});});
/* v116: unit words — one section per subject, one unit per KSLU unit: hard words from the unit's lessons + must-know case names. */
var unitBuilt=false;
function buildUnitWords(){
 if(unitBuilt||!root.LawLearn||!root.LawLearn.unitWords)return;unitBuilt=true;
 var COL={constitution:"#2b70c9",contract:"#e5a000",torts:"#58a700",family:"#00a2a2",bns:"#ea2b2b"};
 var made=[];
 root.LawLearn.subjects.forEach(function(sub){
  if(!sub.data())return;
  var units=sub.units.map(function(uu,i){var ws=root.LawLearn.unitWords(sub.id,i);return {id:"uw-"+sub.id+"-"+i,title:uu[0]+" · "+uu[1],e:sub.emoji,words:ws,spell:true,key:sub.id+":"+i};}).filter(function(u){return u.words.length>=2;});
  if(!units.length)return;
  var sec={id:"uw-"+sub.id,title:sub.name+" — unit words",e:sub.emoji,color:COL[sub.id]||"#1cb0f6",units:units,unitWords:true};
  units.forEach(function(u){u.section=sec;UNIT_BY_ID[u.id]=u;});made.push(sec);
 });
 SECTIONS.unshift.apply(SECTIONS,made);
}
function allWords(){var a=[];SECTIONS.forEach(function(s){s.units.forEach(function(u){a=a.concat(u.words);});});return a;}

/* ───── Progress ───── */
function load(){try{var v=JSON.parse(root.localStorage.getItem(KEY)||"{}")||{};return {stars:v.stars&&typeof v.stars==="object"?v.stars:{},xp:Number.isFinite(v.xp)?v.xp:0,streak:v.streak&&typeof v.streak==="object"?v.streak:{day:"",count:0},missed:v.missed&&typeof v.missed==="object"?v.missed:{}};}catch(e){return {stars:{},xp:0,streak:{day:"",count:0},missed:{}};}}
function save(){try{root.localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
var store=load();
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function yesterday(){var d=new Date(Date.now()-864e5);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function bumpStreak(){var t=today();if(store.streak.day===t)return;store.streak={day:t,count:store.streak.day===yesterday()?store.streak.count+1:1};}
function streakNow(){return store.streak.day===today()||store.streak.day===yesterday()?store.streak.count:0;}
function skey(u,i){return u.id+":"+i;}
function unitDone(u){var st=stagesOf(u),n=0;st.forEach(function(_,i){if(store.stars[skey(u,i)])n++;});return n;}
function sectionDone(s){var d=0,t=0;s.units.forEach(function(u){d+=unitDone(u);t+=stagesOf(u).length;});return [d,t];}
function award(u,i,stars,xp){
 var k=skey(u,i),first=!store.stars[k];
 store.stars[k]=Math.max(store.stars[k]||0,stars);store.xp+=first?xp:Math.ceil(xp/2);bumpStreak();save();
 if(first&&root.LawPoints&&root.LawPoints.award)try{root.LawPoints.award("wordstage:"+k,xp);}catch(e){}
}
function miss(w){store.missed[w.w]=(store.missed[w.w]||0)+1;save();}
function hit(w){if(store.missed[w.w]){delete store.missed[w.w];save();}}

/* ───── Entry in Games ───── */
var entry=doc.createElement("button");entry.type="button";entry.className="w-level wl-entry";entry.setAttribute("data-wordlevels","1");
el("strong","Legal Words",undefined,entry);el("span","→",undefined,entry).setAttribute("aria-hidden","true");
chooser.insertBefore(entry,chooser.firstChild);
Array.prototype.forEach.call(chooser.querySelectorAll("[data-wlevel]"),function(b){b.remove();});
chooser.classList.add("wl-only");

var box=el("section",undefined,"wl");box.hidden=true;box.setAttribute("aria-label","Legal Words");
app.insertBefore(box,chooser.nextSibling);
var view={mode:"home",section:null};
function open(){buildUnitWords();view.returnTo=null;chooser.hidden=true;box.hidden=false;home();}
/* Open one unit's words from a Learn unit; Back returns to that unit. */
function openUnit(key,returnTo){
 buildUnitWords();var u=UNIT_BY_ID["uw-"+String(key).replace(":","-")];if(!u)return false;
 if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.navigate("words");
 chooser.hidden=true;box.hidden=false;path(u.section,u);view.returnTo=returnTo||null;return true;
}
function close(){closeStage();box.hidden=true;chooser.hidden=false;hush();}
function hush(){} /* v110: no voice */
entry.addEventListener("click",open);
doc.addEventListener("click",function(e){if(e.target.closest('[data-open="words"]'))setTimeout(open,0);},true);
doc.addEventListener("click",function(e){
 if(!e.target.closest("#back-home")||location.hash!=="#words"||box.hidden)return;
 if(view.returnTo){var back=view.returnTo;view.returnTo=null;e.preventDefault();e.stopImmediatePropagation();close();back();return;}
 if(view.mode==="home"){close();return;} /* router goes home */
 e.preventDefault();e.stopImmediatePropagation();home();
},true);
if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.subscribe(function(r){if(r!=="words")close();});
function top(){try{root.scrollTo({top:0,behavior:"instant"});}catch(e){}}

/* ───── Home: stats + sections ───── */
function home(){
 view.mode="home";box.textContent="";
 var stats=el("div",undefined,"wl-stats",box);
 var words=0;SECTIONS.forEach(function(s){s.units.forEach(function(u){stagesOf(u).forEach(function(st,i){if(st.t==="learn"&&store.stars[skey(u,i)])words+=st.words.length;});});});
 [["🔥",streakNow(),"day streak"],["⚡",store.xp,"XP"],["📖",words,"words learnt"]].forEach(function(x){var s=el("div",undefined,"wl-stat",stats);el("span",x[0],"",s).setAttribute("aria-hidden","true");el("strong",x[1],"",s);el("small",x[2],"",s);});
 var missedN=Object.keys(store.missed).length;
 if(missedN)btn("🔁 Practise your mistakes ("+missedN+")","wl-review",box,review);
 var list=el("div",undefined,"wl-list",box);
 SECTIONS.forEach(function(s,si){
  var d=sectionDone(s),b=btn(undefined,"wl-tile wl-section",list,function(){path(s);});b.setAttribute("data-section",s.id);
  el("span",s.e,"wl-tile-e",b).setAttribute("aria-hidden","true");
  var t=el("span",undefined,"wl-tile-text",b);el("small","Section "+(si+1)+" · "+s.units.length+" units","",t);el("strong",s.title,"",t);
  var bar=el("span",undefined,"wl-bar",t);var f=el("span",undefined,"",bar);f.style.width=Math.round(100*d[0]/d[1])+"%";f.style.background=s.color;
  el("span",d[0]+"/"+d[1],"wl-tile-n",b);
 });
 top();
}

/* ───── Path: units with winding stage nodes ───── */
var WAVE=[0,44,70,44,0,-44,-70,-44];
function path(s,focus){
 view.mode="path";view.section=s;box.textContent="";
 el("h2",s.e+" "+s.title,"wl-title",box);
 var started=false;
 s.units.forEach(function(u,ui){
  var ban=el("div",undefined,"wl-unit",box);ban.style.background=s.color;ban.setAttribute("data-unit",u.id);
  el("small","Unit "+(ui+1)+" · "+u.words.length+" words","",ban);el("strong",u.title,"",ban);
  var road=el("div",undefined,"wl-road",box);
  stagesOf(u).forEach(function(st,i){
   var got=store.stars[skey(u,i)]||0;
   var wrap=el("div",undefined,"wl-nodewrap",road);wrap.style.transform="translateX("+WAVE[i%WAVE.length]+"px)";
   var now=!got&&!started;if(now)started=true;
   if(now)el("span","START","wl-start",wrap);
   var b=btn(undefined,"wl-node wl-"+st.t+(got?" is-done":"")+(now?" is-now":""),wrap,function(){stage(u,i);});
   b.setAttribute("data-stage",st.t);b.setAttribute("aria-label",u.title+": "+st.name+(got?", "+got+" stars":""));
   if(!got)b.style.background=s.color;
   el("span",got?"✓":st.icon,"",b).setAttribute("aria-hidden","true");
   el("span",st.name+(got?" "+"★★★".slice(0,got):""),"wl-node-name",wrap);
  });
 });
 top();
 var now=focus?box.querySelector('.wl-unit[data-unit="'+focus.id+'"]'):box.querySelector(".wl-node.is-now");if(now&&now.scrollIntoView)try{now.scrollIntoView({block:focus?"start":"center"});}catch(e){}
}

/* ───── Stage overlay ───── */
var shell=null,prevOverflow="";
function closeStage(){if(!shell)return;hush();shell.remove();shell=null;doc.documentElement.style.overflow=prevOverflow;doc.removeEventListener("keydown",onKey,true);}
function onKey(e){if(e.key==="Escape"){e.preventDefault();quit();}}
function quit(){closeStage();if(view.mode==="path"&&view.section)path(view.section);else home();}
function frame(title,withHearts){
 closeStage();prevOverflow=doc.documentElement.style.overflow;doc.documentElement.style.overflow="hidden";
 shell=el("div",undefined,"wlx",doc.body);shell.setAttribute("role","dialog");shell.setAttribute("aria-modal","true");shell.setAttribute("aria-label",title);
 var bar=el("div",undefined,"wlx-top",shell);
 btn("✕","wlx-x",bar,quit).setAttribute("aria-label","Close");
 var prog=el("div",undefined,"wlx-prog",bar);var fill=el("span",undefined,"",prog);
 var hearts=withHearts?el("span","❤️ 3","wlx-hearts",bar):null;
 var body=el("div",undefined,"wlx-body",shell);
 var foot=el("div",undefined,"wlx-foot",shell);foot.hidden=true; /* quiz footer: the button never moves */
 doc.addEventListener("keydown",onKey,true);
 return {body:body,foot:foot,shell:shell,set:function(f){fill.style.width=Math.max(0,Math.min(100,Math.round(f*100)))+"%";},hearts:hearts};
}
function stage(u,i){var st=stagesOf(u)[i];if(st.t==="learn")learn(u,i,st);else if(st.t==="match")match(u,i,st);else if(st.t==="spell")spell(u,i,st);else quiz(u,i,st);}

/* ✍️ Spell: pick letters to build the word or case name; tap a placed letter to take it back. Wrong letters turn red — swap them. */
function spell(u,i,st){
 var f=frame(st.name+": "+u.title,false),list=st.words.slice(),pos=0,checks=0,wrongChecks=0;
 function one(){
  var w=list[pos],target=w.w,b=f.body;b.textContent="";f.foot.hidden=true;f.set(pos/list.length);
  el("p",w.kind==="case"?"Spell the case name":"Spell the word","wlx-kind",b);
  el("div",w.e||"✍️","wlx-spell-e",b).setAttribute("aria-hidden","true");
  el("p",w.kind==="case"?(w.fact||""):w.m,"wlx-q wlx-spell-clue",b);
  var slotsBox=el("div",undefined,"wlx-slots",b),poolBox=el("div",undefined,"wlx-pool",b);
  var slots=[],chars=target.split("");
  chars.forEach(function(ch){
   if(!/[A-Za-z]/.test(ch)){el("span",ch===" "?"\u00a0":ch,"wlx-fixed"+(ch===" "?" is-space":""),slotsBox);return;}
   var sl=btn("","wlx-slot",slotsBox,function(){if(!sl.dataset.tile)return;var t=poolBox.querySelector('[data-id="'+sl.dataset.tile+'"]');if(t){t.disabled=false;t.classList.remove("is-used");}sl.textContent="";delete sl.dataset.tile;sl.classList.remove("is-wrong","is-right");});
   sl.setAttribute("aria-label","Empty letter");slots.push({el:sl,want:ch.toUpperCase()});
  });
  var letters=slots.map(function(x){return x.want;}),ABC="ABCDEFGHIJKLMNOPRSTUVWY";
  for(var d=0;d<Math.min(3,Math.max(2,Math.round(letters.length/4)));d++)letters.push(ABC.charAt(Math.floor(Math.random()*ABC.length)));
  shuffle(letters).forEach(function(L,k){
   var t=btn(L,"wlx-tile-l",poolBox,function(){
    var empty=slots.filter(function(x){return !x.el.dataset.tile;})[0];if(!empty)return;
    empty.el.textContent=L;empty.el.dataset.tile=String(k);empty.el.setAttribute("aria-label","Letter "+L);t.disabled=true;t.classList.add("is-used");
    if(slots.every(function(x){return x.el.dataset.tile;}))check();
   });t.setAttribute("data-id",String(k));
  });
  function check(){
   checks++;var bad=0;
   slots.forEach(function(x){var ok=x.el.textContent===x.want;x.el.classList.toggle("is-right",ok);x.el.classList.toggle("is-wrong",!ok);if(!ok)bad++;});
   if(bad){wrongChecks++;miss(w);var h=b.querySelector(".wlx-spell-msg")||el("p","","wlx-spell-msg",b);h.textContent="Tap the red letters to take them out, then pick again.";return;}
   slotsBox.classList.add("is-done");
   var h2=b.querySelector(".wlx-spell-msg")||el("p","","wlx-spell-msg",b);h2.textContent="✓ "+target;h2.classList.add("is-good");
   f.foot.hidden=false;f.foot.textContent="";f.foot.className="wlx-foot is-good";
   btn(pos+1<list.length?"Continue":"Finish","wlx-go",f.foot,function(){pos++;if(pos<list.length)one();else end();}).focus();
  }
 }
 function end(){
  f.foot.hidden=true;var b=f.body;b.textContent="";f.set(1);var stars=wrongChecks===0?3:wrongChecks<=2?2:1;award(u,i,stars,10);
  el("div","★★★".slice(0,stars)+"☆☆☆".slice(0,3-stars),"wlx-stars",b);el("h2","All spelt!","wlx-w",b);el("p",wrongChecks?wrongChecks+" fix"+(wrongChecks>1?"es":"")+" needed.":"No mistakes!","wlx-m",b);el("p","+10 XP","wlx-xp",b);
  var n=el("div",undefined,"wlx-col",b);var nx=stagesOf(u)[i+1];if(nx)btn("Next: "+nx.name+" →","wlx-go",n,function(){stage(u,i+1);});btn("Back to the path","wlx-back",n,quit);
 }
 one();
}

/* 📖 Learn: one full screen per card — swipe up for the next one (word → break it down → remember it → …). */
var AIDS=[["parts","🧩","Break it down"],["hook","🧠","Remember it"],["opp","↔️","Opposite"],["pair","⚠️","Don't confuse with"],["ex","📝","In a sentence"],["fact","💡","Did you know?"]];
function learn(u,i,st){
 var f=frame(st.name+": "+u.title,false);f.body.classList.add("is-learn");
 var sc=el("div",undefined,"wlx-scroll",f.body);sc.tabIndex=0;
 st.words.forEach(function(w,k){
  var c=el("article",undefined,"wlx-card wlx-word",sc);
  el("div",w.e||u.e||"📘","wlx-e",c).setAttribute("aria-hidden","true");
  el("h2",w.w,"wlx-w",c);
  el("p",w.m,"wlx-m",c);
  if(k===0)el("p","Swipe up ↑","wlx-hint",c);
  AIDS.forEach(function(a){if(!w[a[0]])return;
   var d=el("section",undefined,"wlx-card wlx-aid",sc);
   el("p",w.w,"wlx-aid-word",d);
   el("div",a[1],"wlx-aid-e",d).setAttribute("aria-hidden","true");
   el("p",a[2],"wlx-aid-h",d);
   el("p",w[a[0]],"wlx-aid-t",d);
  });
 });
 var end=el("div",undefined,"wlx-card wlx-end",sc);
 el("div","🎉","wlx-e",end).setAttribute("aria-hidden","true");
 el("h2","Done!","wlx-w",end);
 el("p","You met "+st.words.length+" words. Now test yourself.","wlx-m",end);
 var done=false;
 function finish(){if(done)return;done=true;award(u,i,3,10);}
 btn("Practise them →","wlx-go",end,function(){finish();var next=stagesOf(u)[i+1];if(next&&next.t==="practice")quiz(u,i+1,next);else quit();});
 sc.addEventListener("scroll",function(){var max=sc.scrollHeight-sc.clientHeight;var p=max>0?sc.scrollTop/max:1;f.set(p);if(p>.97)finish();},{passive:true});
 f.set(0);try{sc.focus({preventScroll:true});}catch(e){}
}

/* Questions */
function pool(u){var own=u.words,sec=[];u.section.units.forEach(function(x){if(x!==u)sec=sec.concat(x.words);});return {own:own,sec:sec};}
function others(w,P,n,field){
 var seenV={};seenV[low(w[field])]=1;var out=[];
 shuffle(P.own).concat(shuffle(P.sec)).concat(shuffle(allWords())).forEach(function(x){if(out.length>=n)return;var v=low(x[field]);if(!v||seenV[v]||close2(w,x))return;seenV[v]=1;out.push(x);});
 return out;
}
/* Words named as "very close" or "don't confuse with" each other are never used as each other's wrong options. */
function mentions(a,b){var t=low([a.pair,a.opp,a.hook].join(" "));if(!t)return false;var n=low(b.w);return n.length>2&&new RegExp("(^|[^a-z])"+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)").test(t);}
function close2(a,b){return a!==b&&(mentions(a,b)||mentions(b,a));}
function mcq(prompt,right,wrong,extra){var o=shuffle([right].concat(wrong));var q={q:prompt,o:o,a:o.indexOf(right)};for(var k in extra)q[k]=extra[k];return q;}
function makeQ(w,P,type){
 var ws=others(w,P,3,"w"),ms=others(w,P,3,"m");
 if(type==="fill"&&w.ex){var re=new RegExp("\\b"+w.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i");if(re.test(w.ex))return mcq("Fill the gap: "+w.ex.replace(re,"____"),w.w,ws.map(function(x){return x.w;}),{w:w,kind:"Fill the gap"});}
 if(type==="tf"){var truth=Math.random()<.5,m=truth?w.m:(ms[0]||w).m;return {q:"True or false? ‘"+w.w+"’ means: "+short(m),o:["True","False"],a:truth||m===w.m?0:1,w:w,kind:"True or false",why:w.w+" means: "+w.m};}
 if(type==="word")return mcq("Which word means: "+short(w.m),w.w,ws.map(function(x){return x.w;}),{w:w,kind:"Pick the word"});
 return mcq("What does ‘"+w.w+"’ mean?",short(w.m),ms.map(function(x){return short(x.m);}),{w:w,kind:"Pick the meaning"});
}
function pairQs(u,words){var sets={};words.forEach(function(w){if(w.set)sets[w.set]=1;});return (u.pairs||[]).filter(function(p){return sets[p.set];}).map(function(p){var w=words.filter(function(x){return x.set===p.set&&x.w===p.o[p.a];})[0];return {q:p.q,o:p.o,a:p.a,w:w,kind:"Which word fits?"};});}
function buildQs(u,words,n){
 var P=pool(u),types=["meaning","word","fill","tf"],qs=[];
 words.forEach(function(w,k){qs.push(makeQ(w,P,types[k%types.length]));qs.push(makeQ(w,P,types[(k+2)%types.length]));});
 qs=qs.concat(pairQs(u,words));
 qs=shuffle(qs);return n?qs.slice(0,n):qs;
}

/* 🎯 Practice (hearts, wrong answers come back) and 🏆 Unit test (10 questions, 8 to pass). */
function quiz(u,i,st,custom){
 var test=st.t==="test",qs=custom||(test?buildQs(u,st.words,10):buildQs(u,st.words,0));
 var f=frame(st.name+": "+(u?u.title:"Mistakes"),!test),hearts=3,pos=0,right=0,mistakes=0,total=qs.length;
 function ask(){
  f.set(pos/total);var q=qs[pos],b=f.body;b.textContent="";
  el("p",q.kind||"","wlx-kind",b);
  var qt=el("p",q.q,"wlx-q",b);
  var opts=el("div",undefined,"wlx-opts",b),pick=-1;
  var foot=f.foot;foot.hidden=false;foot.textContent="";foot.className="wlx-foot";
  var msg=el("div",undefined,"wlx-msg",foot);msg.setAttribute("aria-live","polite");
  var check=btn("Check","wlx-go",foot,function(){if(checked)next();else doCheck();}),checked=false;check.disabled=true;
  q.o.forEach(function(o,k){var ob=btn(o,"wlx-opt",opts,function(){pick=k;Array.prototype.forEach.call(opts.children,function(x,j){x.classList.toggle("is-picked",j===k);});check.disabled=false;});ob.setAttribute("data-i",String(k));});
  function doCheck(){
   if(pick<0)return;var good=pick===q.a;
   Array.prototype.forEach.call(opts.children,function(x,j){x.disabled=true;if(j===q.a)x.classList.add("is-right");else if(j===pick)x.classList.add("is-wrong");});
   if(good){right++;if(q.w&&!u)hit(q.w);} /* a word leaves the mistakes list only when you get it right in the review */else{mistakes++;if(q.w)miss(q.w);if(!test){hearts--;if(f.hearts)f.hearts.textContent="❤️ "+Math.max(0,hearts);qs.push(q);}}
   checked=true;foot.className="wlx-foot "+(good?"is-good":"is-bad");
   el("strong",good?["Nice!","Correct!","Well done!","Spot on!"][Math.floor(Math.random()*4)]:"Answer: "+q.o[q.a],"",msg);
   if(q.why&&!good)el("p",q.why,"",msg);else if(q.w&&!good)el("p",q.w.w+" — "+q.w.m,"",msg);
   check.textContent="Continue";check.focus();
  }
  try{qt.focus&&opts.firstChild.focus({preventScroll:true});}catch(e){}
 }
 function next(){
  pos++;
  if(!test&&hearts<=0)return out();
  if(pos>=qs.length)return end();
  ask();
 }
 function out(){f.foot.hidden=true;var b=f.body;b.textContent="";f.set(pos/qs.length);el("div","💔","wlx-big",b);el("h2","Out of hearts","wlx-w",b);el("p","Read the words again, then try once more.","wlx-m",b);
  var n=el("div",undefined,"wlx-col",b);btn("Try again","wlx-go",n,function(){quiz(u,i,st,custom);});if(u&&stagesOf(u)[i-1]&&stagesOf(u)[i-1].t==="learn")btn("Learn the words again","wlx-back",n,function(){learn(u,i-1,stagesOf(u)[i-1]);});btn("Close","wlx-back",n,quit);}
 function end(){
  f.foot.hidden=true;  var b=f.body;b.textContent="";f.set(1);
  var pass=test?right>=Math.ceil(total*.8):true,stars=test?(right===total?3:right>=total-1?2:1):(mistakes===0?3:mistakes<=2?2:1);
  if(pass&&u)award(u,i,stars,test?20:10);
  if(!u){bumpStreak();save();}
  el("div",pass?"★★★".slice(0,stars)+"☆☆☆".slice(0,3-stars):"🏆","wlx-stars",b);
  el("h2",pass?(test?"Unit test passed!":"Stage cleared!"):"Not yet","wlx-w",b);
  el("p",test?right+" / "+total+" right"+(pass?"":" — you need "+Math.ceil(total*.8)+"."):(mistakes?mistakes+" mistake"+(mistakes>1?"s":"")+" fixed.":"No mistakes!"),"wlx-m",b);
  if(pass&&u)el("p","+"+(test?20:10)+" XP","wlx-xp",b);
  var n=el("div",undefined,"wlx-col",b);
  var nx=u&&stagesOf(u)[i+1];
  if(pass&&nx)btn("Next: "+nx.name+" →","wlx-go",n,function(){stage(u,i+1);});
  else if(!pass)btn("Try again","wlx-go",n,function(){quiz(u,i,st);});
  btn("Back to the path","wlx-back",n,quit);
 }
 if(!qs.length){quit();return;}
 ask();
}

/* 🔗 Match: 5 pairs at a time; tap a word, then its meaning. */
function match(u,i,st){
 var f=frame(st.name+": "+u.title,false),rounds=[],list=shuffle(st.words),done=0,mistakes=0;
 for(var k=0;k<list.length;k+=5)rounds.push(list.slice(k,k+5));
 if(rounds.length>1&&rounds[rounds.length-1].length<3){var last=rounds.pop();rounds[rounds.length-1]=rounds[rounds.length-1].concat(last);}
 var r=0;
 function round(){
  var b=f.body;b.textContent="";el("p","Tap the matching pairs","wlx-kind",b);
  var grid=el("div",undefined,"wlx-match",b),colA=el("div",undefined,"wlx-col",grid),colB=el("div",undefined,"wlx-col",grid);
  var sel=null,left=rounds[r].length;
  function tile(w,side,col){
   var t=btn(side==="w"?w.w:short(w.m),"wlx-tile wlx-tile-"+side,col,function(){
    if(t.disabled)return;
    if(!sel||sel.side===side){if(sel)sel.t.classList.remove("is-picked");sel={t:t,w:w,side:side};t.classList.add("is-picked");return;}
    if(sel.w===w){t.disabled=true;sel.t.disabled=true;t.classList.add("is-matched");sel.t.classList.add("is-matched");t.classList.remove("is-picked");sel.t.classList.remove("is-picked");sel=null;done++;left--;f.set(done/st.words.length);
     if(!left){r++;setTimeout(r<rounds.length?round:end,350);}}
    else{mistakes++;miss(w);var a=sel.t;a.classList.remove("is-picked");a.classList.add("is-wrong");t.classList.add("is-wrong");setTimeout(function(){a.classList.remove("is-wrong");t.classList.remove("is-wrong");},500);sel=null;}
   });return t;
  }
  shuffle(rounds[r]).forEach(function(w){tile(w,"w",colA);});
  shuffle(rounds[r]).forEach(function(w){tile(w,"m",colB);});
 }
 function end(){
  var b=f.body;b.textContent="";f.set(1);var stars=mistakes===0?3:mistakes<=2?2:1;award(u,i,stars,10);
  el("div","★★★".slice(0,stars)+"☆☆☆".slice(0,3-stars),"wlx-stars",b);el("h2","All matched!","wlx-w",b);el("p",mistakes?mistakes+" wrong tap"+(mistakes>1?"s":"")+".":"No mistakes!","wlx-m",b);el("p","+10 XP","wlx-xp",b);
  var n=el("div",undefined,"wlx-col",b);var nx=stagesOf(u)[i+1];if(nx)btn("Next: "+nx.name+" →","wlx-go",n,function(){stage(u,i+1);});btn("Back to the path","wlx-back",n,quit);
 }
 f.set(0);round();
}

/* 🔁 Mistakes review: up to 10 missed words, practice rules. */
function review(){
 var by={};allWords().forEach(function(w){by[w.w]=by[w.w]||w;});
 var words=Object.keys(store.missed).map(function(k){return by[k];}).filter(Boolean).slice(0,10);if(!words.length)return;
 var u=null,qs=[];
 words.forEach(function(w,k){var unit=null;SECTIONS.forEach(function(s){s.units.forEach(function(x){if(x.words.indexOf(w)>=0)unit=x;});});qs.push(makeQ(w,pool(unit),["meaning","word","fill","tf"][k%4]));});
 quiz(u,0,{t:"practice",name:"Mistakes"},shuffle(qs));
}

root.LawWordCourse={sections:SECTIONS,stagesOf:stagesOf,unit:function(id){buildUnitWords();return UNIT_BY_ID[id]||null;},open:open,openUnit:openUnit,
 count:function(){return allWords().length;}};

/* Deep link: #wordlevels or #legalwords opens the course. */
function deep(){if(location.hash!=="#wordlevels"&&location.hash!=="#legalwords")return;if(root.LawAppCore&&root.LawAppCore.router){root.LawAppCore.router.navigate("words");}open();}
if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",deep);else deep();

var css=doc.createElement("style");
css.textContent="#w-chooser.wl-only>*:not(.wl-entry){display:none!important}"+
".wl{max-width:560px;margin:0 auto;padding-bottom:40px}.wl-title{margin:10px 0 12px;font-size:1.4rem}"+
".wl-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 12px}.wl-stat{background:#fff;border:1px solid var(--line,#e2ddd2);border-radius:16px;padding:10px 6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1px}.wl-stat span{font-size:1.2rem}.wl-stat strong{font-size:1.15rem}.wl-stat small{font-size:.72rem;color:var(--muted,#5b6472);font-weight:700}"+
".wl-review{width:100%;min-height:50px;margin:0 0 12px;border-radius:14px;border:2px solid #ff9600;background:#fff7ec;font:inherit;font-weight:800;color:#b36200;cursor:pointer}"+
".wl-list{display:flex;flex-direction:column;gap:10px}.wl-tile{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 16px;border:1px solid var(--line,#e2ddd2);border-bottom-width:4px;border-radius:18px;background:#fff;font:inherit;color:inherit;cursor:pointer}.wl-tile-e{font-size:1.8rem}.wl-tile-text{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}.wl-tile-text small{font-size:.74rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--muted,#5b6472)}.wl-tile-text strong{font-size:1.02rem}.wl-tile-n{font-size:.8rem;font-weight:800;color:var(--muted,#5b6472)}"+
".wl-bar{display:block;height:8px;border-radius:9px;background:#ece8df;overflow:hidden;margin-top:4px}.wl-bar span{display:block;height:100%;border-radius:9px}"+
".wl-unit{color:#fff;border-radius:18px;padding:14px 18px;margin:22px 0 8px;display:flex;flex-direction:column;gap:3px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.15)}.wl-unit small{font-size:.76rem;font-weight:850;text-transform:uppercase;letter-spacing:.06em;opacity:.9}.wl-unit strong{font-size:1.05rem;line-height:1.3}"+
".wl-road{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0}.wl-nodewrap{display:flex;flex-direction:column;align-items:center;gap:3px;position:relative}"+
".wl-node{width:68px;height:62px;border-radius:50%;border:0;box-shadow:inset 0 -6px 0 rgba(0,0,0,.2);color:#fff;font-size:1.6rem;cursor:pointer;display:flex;align-items:center;justify-content:center}.wl-node.is-done{background:#ffc800;color:#7a5a00}.wl-node.is-now{outline:5px solid rgba(0,0,0,.12);outline-offset:4px}.wl-node-name{font-size:.78rem;font-weight:750;color:var(--muted,#5b6472)}"+
".wl-start{position:absolute;top:-30px;background:#fff;border:2px solid var(--line,#e2ddd2);border-radius:10px;padding:2px 10px;font-size:.74rem;font-weight:900;color:#58a700;letter-spacing:.06em;z-index:1}"+
".wlx{position:fixed;inset:0;z-index:2000;background:#fff;display:flex;flex-direction:column;color:#1f2430}.wlx-top{display:flex;align-items:center;gap:12px;padding:12px 14px;padding-top:max(12px,env(safe-area-inset-top))}.wlx-x{width:44px;height:44px;border:0;background:none;font-size:1.3rem;color:#8a8f99;cursor:pointer}.wlx-prog{flex:1;height:14px;border-radius:9px;background:#e5e5e5;overflow:hidden}.wlx-prog span{display:block;height:100%;width:0;background:#58cc02;border-radius:9px;transition:width .3s}.wlx-hearts{font-weight:850;color:#ff4b4b;white-space:nowrap}"+
".wlx-body{flex:1;overflow:auto;padding:8px 18px 24px;max-width:600px;width:100%;margin:0 auto;box-sizing:border-box;display:flex;flex-direction:column}"+
".wlx-body.is-learn{padding:0;max-width:none;min-height:0;overflow:hidden}.wlx-scroll{flex:1;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;display:flex;flex-direction:column;outline:none;overscroll-behavior:contain}"+
".wlx-card{flex:0 0 100%;height:100%;box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:24px 26px;max-width:640px;width:100%;margin:0 auto}.wlx-e{font-size:4.2rem;line-height:1.1}.wlx .wlx-w{font-size:2.8rem;font-family:inherit;margin:14px 0 10px;line-height:1.15;word-break:break-word}"+
".wlx-m{font-size:1.45rem;line-height:1.5;margin:6px 0}.wlx-hint{margin-top:34px;color:#8a8f99;font-size:1rem;font-weight:800;animation:wlxUp 1.6s ease-in-out infinite}@keyframes wlxUp{50%{transform:translateY(-8px)}}"+
".wlx-aid-word{font-size:1rem;font-weight:800;color:#8a8f99;margin:0 0 18px}.wlx-aid-e{font-size:3.6rem;line-height:1.1}.wlx-aid-h{margin:12px 0 10px;font-size:.95rem;font-weight:900;text-transform:uppercase;letter-spacing:.08em;color:#1cb0f6}.wlx-aid-t{margin:0;font-size:1.55rem;line-height:1.5;font-weight:600}"+
".wlx-end .wlx-go{max-width:420px;margin-top:22px}"+
".wlx-kind{margin:8px 0 0;font-size:.82rem;font-weight:850;text-transform:uppercase;letter-spacing:.06em;color:#8a8f99}.wlx-q{font-size:1.3rem;line-height:1.45;margin:8px 0 14px;font-weight:700}"+
".wlx-opts{display:grid;gap:10px}.wlx-opt{text-align:left;padding:14px 16px;border:2px solid #e5e5e5;border-bottom-width:4px;border-radius:16px;background:#fff;min-height:54px;font:inherit;font-size:1rem;line-height:1.4;color:inherit;cursor:pointer}.wlx-opt.is-picked{border-color:#84d8ff;background:#ddf4ff}.wlx-opt.is-right{border-color:#58cc02;background:#d7ffb8}.wlx-opt.is-wrong{border-color:#ff4b4b;background:#ffdfe0}.wlx-opt:disabled{color:inherit;cursor:default}"+
".wlx-foot{flex:none;padding:12px 18px;padding-bottom:max(18px,env(safe-area-inset-bottom));border-top:2px solid #e5e5e5;background:#fff}.wlx-foot>*{max-width:600px;margin-left:auto;margin-right:auto}.wlx-msg:empty{display:none}.wlx-msg{padding-bottom:6px}.wlx-msg strong{font-size:1.15rem}.wlx-msg p{margin:6px 0 4px;color:#1f2430;line-height:1.45;max-height:30vh;overflow:auto}.wlx-foot.is-good{background:#d7ffb8;color:#3a7a00;border-top-color:#d7ffb8}.wlx-foot.is-bad{background:#ffdfe0;color:#c62828;border-top-color:#ffdfe0}.wlx-foot.is-bad .wlx-go{background:#ff4b4b}"+
".wlx-go,.wlx-back{width:100%;min-height:52px;border-radius:16px;font:inherit;font-weight:850;font-size:1rem;cursor:pointer;text-transform:uppercase;letter-spacing:.04em;margin-top:8px}.wlx-go{background:#58cc02;color:#fff;border:0;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}.wlx-go:disabled{background:#e5e5e5;color:#afafaf;box-shadow:none;cursor:default}.wlx-back{background:#fff;border:2px solid #e5e5e5;color:#4b4b4b}"+
".wlx-col{display:flex;flex-direction:column;gap:10px}.wlx-match{display:grid;grid-template-columns:1fr 1fr;gap:10px}.wlx-tile{min-height:64px;padding:10px;border:2px solid #e5e5e5;border-bottom-width:4px;border-radius:14px;background:#fff;font:inherit;font-size:.9rem;line-height:1.3;color:inherit;cursor:pointer}.wlx-tile-w{font-weight:800;font-size:1rem}.wlx-tile.is-picked{border-color:#84d8ff;background:#ddf4ff}.wlx-tile.is-matched{opacity:.35;border-color:#58cc02}.wlx-tile.is-wrong{border-color:#ff4b4b;background:#ffdfe0}"+
".wlx-big{font-size:3.4rem;text-align:center;margin-top:20px}.wlx-stars{font-size:2.8rem;color:#ffc800;letter-spacing:4px;text-align:center;margin-top:24px}.wlx-body>.wlx-w,.wlx-body>.wlx-m,.wlx-xp{text-align:center}.wlx-xp{color:#ff9600;font-weight:900;font-size:1.1rem}"+
".wlx-spell-e{font-size:2.6rem;text-align:center;margin-top:6px}.wlx-spell-clue{text-align:center;font-size:1.15rem!important}.wlx-slots{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px 0 18px}.wlx-slot{width:38px;height:48px;border:0;border-bottom:4px solid #c9c9c9;background:#f4f4f4;border-radius:8px 8px 4px 4px;font:inherit;font-size:1.45rem;font-weight:900;color:#1f2430;cursor:pointer;padding:0}.wlx-slot.is-wrong{background:#ffdfe0;border-bottom-color:#ff4b4b;color:#c62828}.wlx-slot.is-right{background:#d7ffb8;border-bottom-color:#58cc02;color:#3a7a00}.wlx-fixed{display:flex;align-items:flex-end;font-size:1.45rem;font-weight:900;height:48px}.wlx-fixed.is-space{width:14px}"+
".wlx-pool{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.wlx-tile-l{width:48px;height:52px;border:2px solid #e5e5e5;border-bottom-width:5px;border-radius:12px;background:#fff;font:inherit;font-size:1.4rem;font-weight:900;color:#1f2430;cursor:pointer}.wlx-tile-l.is-used{visibility:hidden}.wlx-spell-msg{text-align:center;font-weight:800;font-size:1.05rem;color:#c62828;margin:14px 0 0}.wlx-spell-msg.is-good{color:#3a7a00}"+
".wl button:focus-visible,.wlx button:focus-visible{outline:3px solid #1cb0f6;outline-offset:2px}";
doc.head.appendChild(css);
})(window);
