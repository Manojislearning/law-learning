/* Lesson Scroll v94 — full-screen, swipe-up stories for lessons and cases.
   Data: lesson-scroll-*.js (lessons keyed by lesson id; case stories keyed "case-<Case Book id>").
   One idea per screen with scroll snap. Text appears as each screen comes into view.
   Teaching screens: word (say it, split it, remember it), compare (side-by-side table), think (guess first),
   bucket (sort small stories), trap (common mix-up), casecard (open a case story and come back).
   Extras: read aloud (speechSynthesis), resume where you stopped, Scrolls hub in Games.
   Text only (textContent); no HTML injection. Motion is turned off for "reduce motion" users.
   API: LessonScroll.has(id), seen(id), attach(parent,id,opts), open(id,{onDone,onClose,doneLabel}), hub(), words(), review().
   v94: Word Bank tab (all word screens, search, subjects, daily Leitner review) and a Story button in the Case Book. */
(function(root){
"use strict";
var doc=root.document,DATA=root.LESSON_SCROLLS||{},KEY="law-learning-scroll-seen-v1",POS="law-learning-scroll-pos-v1";
if(!Object.keys(DATA).length)return;

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function getJSON(k){try{var v=JSON.parse(root.localStorage.getItem(k)||"{}");return v&&typeof v==="object"?v:{};}catch(e){return {};}}
function setJSON(k,v){try{root.localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function seenAll(){return getJSON(KEY);}
function markSeen(id){var v=seenAll();v[id]=new Date().toISOString().slice(0,10);setJSON(KEY,v);}
function savePos(id,i){var v=getJSON(POS);if(i>0)v[id]=i;else delete v[id];setJSON(POS,v);}
function minutes(id){var L=DATA[id];return L?Math.max(2,Math.round(L.cards.length*12/60)):2;}
function isCase(id){return /^case-/.test(id);}
/* Only some case stories have a Case Book summary to link to. */
function inBook(cid){return [].concat(root.LAW_CASES_A||[],root.LAW_CASES_B||[]).some(function(c){return c&&c.id===cid;});}

/* ───── Read aloud ───── */
var synth=root.speechSynthesis||null;
function speak(text,onEnd){
 if(!synth||!root.SpeechSynthesisUtterance)return false;
 try{synth.cancel();var u=new root.SpeechSynthesisUtterance(text);u.lang="en-IN";u.rate=0.92;
  var vs=synth.getVoices?synth.getVoices():[];var v=vs.filter(function(x){return /en-IN/i.test(x.lang);})[0]||vs.filter(function(x){return /^en/i.test(x.lang);})[0];if(v)u.voice=v;
  if(onEnd)u.onend=onEnd;synth.speak(u);return true;}catch(e){return false;}
}
function hush(){try{if(synth)synth.cancel();}catch(e){}}
function cardText(c){
 /* What a screen says when read aloud: visible text only, emoji and symbols left out. */
 var parts=[];
 Array.prototype.forEach.call(c.querySelectorAll(".ls-say-me"),function(n){if(!n.closest(".ls-mean")||n.closest(".is-open"))parts.push(n.textContent);});
 return parts.join(". ").replace(/[←-⇿☀-➿\ud83c-􏰀-\udfff️]/g," ").replace(/\s+/g," ").trim();
}

var shell=null,lastFocus=null,prevOverflow="",onClose=null,stack=[];

function close(keepStack){
 if(!shell)return;
 hush();
 shell.remove();shell=null;
 doc.documentElement.style.overflow=prevOverflow;
 doc.removeEventListener("keydown",onKey,true);
 if(!keepStack){
  var cb=onClose;onClose=null;
  if(stack.length){var back=stack.pop(),lf=lastFocus;open(back.id,back.opts,back.at);lastFocus=lf;return;}
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true});}catch(e){}
  if(cb)cb();
 }
}
function onKey(e){
 if(!shell)return;
 var track=shell.querySelector(".ls-track");
 if(e.key==="Escape"){e.preventDefault();close();}
 else if(!track)return;
 else if(e.key==="ArrowDown"||e.key==="PageDown"){e.preventDefault();track.scrollBy({top:track.clientHeight,behavior:"smooth"});}
 else if(e.key==="ArrowUp"||e.key==="PageUp"){e.preventDefault();track.scrollBy({top:-track.clientHeight,behavior:"smooth"});}
}

/* Tap cards work like an accordion: opening one closes the others, so a screen never overflows. */
function toggle(scope,b){
 var open=!b.classList.contains("is-open");
 Array.prototype.forEach.call(scope.querySelectorAll(".ls-tap"),function(x){x.classList.remove("is-open");x.setAttribute("aria-expanded","false");});
 if(open){b.classList.add("is-open");b.setAttribute("aria-expanded","true");}
}
function say(tag,text,cls,parent){return el(tag,text,(cls?cls+" ":"")+"ls-say-me",parent);}
function goNext(s){setTimeout(function(){var t=s.parentNode,n=s.nextElementSibling;if(t&&n&&shell&&s.classList.contains("is-now"))t.scrollTo({top:n.offsetTop,behavior:"smooth"});},1500);}
function pop(s,text){var p=el("span",text,"ls-pop",s);setTimeout(function(){p.remove();},1400);}

/* ───── Screens ───── */
function card(c,i,total,id,ctx){
 var s=el("section",undefined,"ls-card ls-k-"+c.k);s.setAttribute("aria-label","Screen "+(i+1)+" of "+total);
 var w=el("div",undefined,"ls-in",s);
 if(c.tag)say("p",c.tag,"ls-tag ls-a",w);
 if(c.e&&c.k!=="word")el("p",c.e,"ls-emoji ls-a",w).setAttribute("aria-hidden","true");
 if(c.h&&c.k!=="casehead"&&c.k!=="chapter")say("h2",c.h,"ls-h ls-a",w);
 var K=c.k;
 if(K==="big"){
  (c.p||[]).forEach(function(t){say("p",t,"ls-p ls-a",w);});
  if(i===0){var sw=el("p","↑","ls-swipe",s);sw.setAttribute("aria-hidden","true");}
 }
 else if(K==="story"){c.lines.forEach(function(t){say("p",t,"ls-line ls-a",w);});}
 else if(K==="chapter"){
  el("p",c.n,"ls-chapter-n ls-a",w);say("h2",c.h,"ls-h ls-chapter-h ls-a",w);
  if(c.p)say("p",c.p,"ls-p ls-small ls-a",w);
 }
 else if(K==="casehead"){
  el("p","📖 Case story","ls-tag ls-a",w);
  say("h2",c.name,"ls-h ls-case-name ls-a",w);
  var meta=el("div",undefined,"ls-case-meta ls-a",w);
  [["Year",c.year],["Court",c.court],["Subject",c.subject]].forEach(function(m){if(!m[1])return;var r=el("p",undefined,"",meta);el("span",m[0],"",r);say("strong",m[1],"",r);});
  if(c.p)say("p",c.p,"ls-p ls-a",w);
  if(i===0){var sw2=el("p","↑","ls-swipe",s);sw2.setAttribute("aria-hidden","true");}
 }
 else if(K==="word"){
  el("p","New word","ls-tag ls-a",w);
  var head=el("div",undefined,"ls-word-head ls-a",w);
  say("h2",c.w,"ls-wordname",head);
  if(c.say){
   var row=el("p",undefined,"ls-say",w);row.classList.add("ls-a");
   el("span","Say it: ","",row);say("strong",c.say,"",row);
   if(synth){var sb=btn("🔊","ls-say-btn",row,function(){speak(c.w+". "+c.say.replace(/-/g," "));});sb.setAttribute("aria-label","Hear "+c.w);}
  }
  if(c.parts&&c.parts.length){
   var pr=el("div",undefined,"ls-parts ls-a",w);
   c.parts.forEach(function(p,k){if(k)el("span","+","ls-plus",pr).setAttribute("aria-hidden","true");var chip=el("span",undefined,"ls-part",pr);say("b",p[0],"",chip);say("small",p[1],"",chip);});
  }
  var mm=el("p",undefined,"ls-means ls-a",w);el("span","Means: ","",mm);say("strong",c.means,"",mm);
  if(c.ex)say("p",c.ex,"ls-p ls-small ls-a",w);
  if(c.hook){var hk=el("div",undefined,"ls-hook ls-a",w);el("span","💡 Remember","",hk);say("p",c.hook,"",hk);}
 }
 else if(K==="reveal"||K==="sort"){
  if(c.hint)el("p",c.hint,"ls-hint ls-a",w);
  var g=K==="sort"?el("div",undefined,"ls-sort",w):w;
  c.items.forEach(function(it){
   var b=btn(undefined,"ls-tap ls-a"+(K==="sort"?" ls-sortcard":""),g,function(){toggle(w,b);});b.setAttribute("aria-expanded","false");
   if(K==="sort"){el("span",it[0],"ls-sort-e",b).setAttribute("aria-hidden","true");say("strong",it[1],"",b);say("span",it[2],"ls-mean",b);}
   else{say("strong",it[0],"",b);say("span",it[1],"ls-mean",b);}
  });
 }
 else if(K==="compare"){
  var cols=c.cols.length,tb=el("div",undefined,"ls-cmp ls-cmp-"+cols+" ls-a",w);tb.setAttribute("role","table");
  var hr=el("div",undefined,"ls-cmp-head",tb);hr.setAttribute("role","row");
  c.cols.forEach(function(t){var x=say("span",t,"",hr);x.setAttribute("role","columnheader");});
  /* A row is either [label, cell, cell…] (label shown above the cells) or, for a two-column
     key–value table, [cell, cell] with no separate label. */
  c.rows.forEach(function(r){
   var rr=el("div",undefined,"ls-cmp-row",tb);rr.setAttribute("role","row");
   var plain=r.length===cols;
   if(!plain){var lab=say("p",r[0],"ls-cmp-label",rr);lab.setAttribute("role","rowheader");}
   var cells=el("div",undefined,"ls-cmp-cells"+(plain?" ls-cmp-plain":""),rr);
   (plain?r:r.slice(1)).forEach(function(t,ti){var x=say("span",t,"",cells);x.setAttribute("role",plain&&ti===0?"rowheader":"cell");});
  });
  if(c.tip){var tp=el("div",undefined,"ls-hook ls-a",w);el("span","💡 Trick","",tp);say("p",c.tip,"",tp);}
 }
 else if(K==="think"){
  el("p","🤔 Think first","ls-tag ls-a",w);
  say("p",c.q,"ls-q ls-a",w);
  var ans=el("div",undefined,"ls-answer",w);ans.hidden=true;say("p",c.a,"",ans);
  var tb2=btn(c.btn||"Show the answer","ls-opt ls-reveal-btn ls-a",w,function(){ans.hidden=false;tb2.hidden=true;ans.classList.add("is-shown");});
 }
 else if(K==="trap"){
  el("p","⚠️ Don't get confused","ls-tag ls-a",w);
  var bad=el("div",undefined,"ls-trap-bad ls-a",w);el("span","✗ Wrong","",bad);say("p",c.wrong,"",bad);
  var good=el("div",undefined,"ls-trap-good ls-a",w);el("span","✓ Right","",good);say("p",c.right,"",good);
 }
 else if(K==="bucket"){
  /* One small story at a time: answer, read why, then Next. Fits any phone. */
  el("p",c.hint||"Tap where each one belongs","ls-hint ls-a",w);
  var step=el("p","","ls-bk-step ls-a",w),score=0,boxes=[];
  var stage=el("div",undefined,"ls-a",w),sc=el("p","","ls-fb",w);sc.setAttribute("role","status");
  var nextB=btn("Next →","ls-opt ls-bk-next",w,function(){show(cur+1);});nextB.hidden=true;
  var again=btn("Try again ↺","ls-opt ls-bk-next",w,function(){score=0;boxes.forEach(function(x){x.reset();});sc.textContent="";sc.className="ls-fb";show(0);});again.hidden=true;
  var cur=0;
  c.items.forEach(function(it,ii){
   var box=el("div",undefined,"ls-bk",stage);box.hidden=ii>0;say("p",it[0],"ls-bk-q",box);
   var bs=el("div",undefined,"ls-bk-bins",box),why=el("p","","ls-bk-why",box);why.setAttribute("role","status");
   var buttons=c.bins.map(function(bn,bi){return btn(bn,"ls-chip",bs,function(){
    var ok=bi===it[1];buttons.forEach(function(x){x.disabled=true;});
    buttons[it[1]].classList.add("is-right");if(!ok)buttons[bi].classList.add("is-wrong");
    why.textContent=(ok?"✓ ":"✗ ")+(it[2]||"");why.className="ls-bk-why "+(ok?"is-good":"is-bad");
    if(ok)score++;
    if(ii<c.items.length-1){nextB.hidden=false;try{nextB.focus({preventScroll:true});}catch(e){}}
    else{
     sc.textContent=score+" of "+c.items.length+" right"+(score===c.items.length?" — perfect! ⭐":". Try again to fix the ✗ ones.");
     sc.className="ls-fb "+(score===c.items.length?"is-good":"");if(score===c.items.length){pop(s,"⭐⭐⭐");goNext(s);}else again.hidden=false;
    }
   });});
   box.reset=function(){buttons.forEach(function(x){x.disabled=false;x.classList.remove("is-right","is-wrong");});why.textContent="";why.className="ls-bk-why";};
   boxes.push(box);
  });
  function show(k){cur=k;boxes.forEach(function(x,xi){x.hidden=xi!==k;});nextB.hidden=true;again.hidden=true;step.textContent=(k+1)+" of "+c.items.length;}
  show(0);
 }
 else if(K==="check"){
  el("p","Quick check","ls-hint ls-a",w);
  say("p",c.q,"ls-q ls-a",w);
  var opts=el("div",undefined,"ls-opts ls-a"+(c.o.length>2||c.o.some(function(o){return String(o).length>20;})?" ls-opts-col":""),w),fb=el("p","","ls-fb",w);fb.setAttribute("role","status");
  var bl=c.o.map(function(o,oi){
   return btn(o,"ls-opt",opts,function(){
    var right=oi===c.a,me=bl[oi];
    bl.forEach(function(x,xi){x.classList.toggle("is-right",right&&xi===c.a);x.classList.toggle("is-wrong",!right&&x===me);});
    fb.textContent=right?"✓ "+c.yes:c.no;fb.className="ls-fb "+(right?"is-good":"is-bad");
    if(right){bl.forEach(function(x){x.disabled=true;});pop(s,"+1 ⭐");goNext(s);}
   });
  });
 }
 else if(K==="casecard"){
  var L=DATA["case-"+c.id];
  el("p","📖 Case","ls-tag ls-a",w);
  if(L)say("h2",L.title,"ls-h ls-a",w);
  say("p",c.line,"ls-p ls-a",w);
  if(L){
   var cb=btn(undefined,"ls-casebtn ls-a",w,function(){
    stack.push({id:id,opts:ctx.opts,at:i});close(true);open("case-"+c.id,{doneLabel:"Back to the lesson ↩"});
   });
   el("span","▶","tp-scroll-play",cb).setAttribute("aria-hidden","true");
   var ct=el("span",undefined,"",cb);el("span",seen("case-"+c.id)?"Watch the story again":"Watch the full story","",ct);el("small",minutes("case-"+c.id)+" min · comes back here","",ct);
  }
 }
 else if(K==="exam"){
  el("p","✍","ls-emoji ls-a",w).setAttribute("aria-hidden","true");
  w.insertBefore(w.lastChild,w.firstChild);
  say("blockquote",c.line,"ls-exam ls-a"+(String(c.line).split(/\s+/).length>50?" ls-exam-long":""),w);
  if(c.tip)say("p",c.tip,"ls-p ls-small ls-a",w);
 }
 else if(K==="end"){
  el("p","🎉","ls-emoji ls-a",w).setAttribute("aria-hidden","true");
  w.insertBefore(w.lastChild,w.firstChild);
  say("p",c.line,"ls-sum ls-a",w);
  var r=el("div",undefined,"ls-end-row ls-a",w);
  btn(ctx.opts.doneLabel||c.btn||(isCase(id)?"Done ✓":"Start the quiz →"),"ls-go",r,function(){markSeen(id);savePos(id,0);close();if(ctx.opts.onDone)ctx.opts.onDone();});
  var cid=isCase(id)&&DATA[id].caseId;
  if(cid&&!inBook(cid))cid=null;
  if(cid&&root.LawCaseBook&&root.LawCaseBook.open)btn("Open the exam summary","ls-again",r,function(){markSeen(id);savePos(id,0);stack=[];close();root.LawCaseBook.open(cid);});
  btn("Read again ↑","ls-again",r,function(){var t=s.parentNode;if(t)t.scrollTo({top:0,behavior:"smooth"});});
 }
 /* Stagger the parts so they come in one after another. */
 Array.prototype.forEach.call(w.querySelectorAll(".ls-a"),function(n,k){n.style.transitionDelay=Math.min(k*120,900)+"ms";});
 return s;
}

function open(id,opts,at){
 var L=DATA[id];if(!L||!Array.isArray(L.cards))return false;
 if(shell)close(true);
 opts=opts||{};if(!stack.length)onClose=typeof opts.onClose==="function"?opts.onClose:null;
 if(!stack.length)lastFocus=doc.activeElement;
 prevOverflow=doc.documentElement.style.overflow;doc.documentElement.style.overflow="hidden";
 shell=el("div",undefined,"ls"+(isCase(id)?" ls-is-case":""),doc.body);shell.setAttribute("role","dialog");shell.setAttribute("aria-modal","true");
 shell.setAttribute("aria-label",(isCase(id)?"Case story: ":"Lesson scroll: ")+L.title);
 var top=el("div",undefined,"ls-top",shell);
 var x=btn(stack.length?"↩":"✕","ls-x",top,function(){close();});x.setAttribute("aria-label",stack.length?"Back to the lesson":"Close scroll");
 var bar=el("div",undefined,"ls-bar",top);bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Scroll progress");
 bar.setAttribute("aria-valuemin","1");bar.setAttribute("aria-valuemax",String(L.cards.length));
 var fill=el("span",undefined,"",bar);
 var count=el("span","1/"+L.cards.length,"ls-count",top);
 var reading=false,current=0,aloud=null;
 if(synth){
  aloud=btn("🔊","ls-x ls-aloud",top,function(){
   reading=!reading;aloud.classList.toggle("is-on",reading);aloud.setAttribute("aria-pressed",reading?"true":"false");
   if(reading)readNow();else hush();
  });
  aloud.setAttribute("aria-label","Read aloud");aloud.setAttribute("aria-pressed","false");
 }
 function readNow(){if(!reading||!shell)return;var c=cards[current];if(c)speak(cardText(c));}
 var track=el("div",undefined,"ls-track",shell);track.tabIndex=-1;
 var ctx={opts:opts};
 var cards=L.cards.map(function(c,i){return track.appendChild(card(c,i,L.cards.length,id,ctx));});
 /* Tapping inside a screen (opening a word, showing an answer) reads the new text too. */
 track.addEventListener("click",function(e){if(reading&&e.target.closest(".ls-tap,.ls-reveal-btn"))setTimeout(readNow,60);});
 function setActive(i){
  var changed=i!==current;current=i;
  cards.forEach(function(c,k){c.classList.toggle("is-on",k<=i);c.classList.toggle("is-now",k===i);});
  fill.style.width=Math.round((i+1)/cards.length*100)+"%";bar.setAttribute("aria-valuenow",String(i+1));count.textContent=(i+1)+"/"+cards.length;
  if(i===cards.length-1){markSeen(id);savePos(id,0);}else savePos(id,i);
  if(changed)readNow();
 }
 /* Resume where you stopped, unless a start screen was asked for. */
 var start=typeof at==="number"?at:(getJSON(POS)[id]||0);
 if(start>=cards.length-1)start=0;
 current=-1;setActive(start);
 if(start>0){
  track.style.scrollSnapType="none";track.scrollTop=cards[start].offsetTop;track.style.scrollSnapType="";
  if(typeof at!=="number"){
   var toast=el("div",undefined,"ls-toast",shell);toast.setAttribute("role","status");
   el("span","Continuing from screen "+(start+1),"",toast);
   btn("↺ Start over","",toast,function(){track.scrollTo({top:0});toast.remove();});
   setTimeout(function(){if(toast.parentNode)toast.remove();},5000);
  }
 }
 var tick=null;
 track.addEventListener("scroll",function(){
  if(tick)return;
  tick=root.requestAnimationFrame(function(){tick=null;var h=track.clientHeight||1;setActive(Math.max(0,Math.min(cards.length-1,Math.round(track.scrollTop/h))));});
 },{passive:true});
 doc.addEventListener("keydown",onKey,true);
 setTimeout(function(){try{x.focus({preventScroll:true});}catch(e){}},0);
 return true;
}

function has(id){return !!(DATA[id]&&Array.isArray(DATA[id].cards));}
function seen(id){return !!seenAll()[id];}

/* Button on a lesson's notes screen. Opens the scroll by itself the first time. */
function attach(parent,id,opts){
 if(!has(id)||!parent)return null;opts=opts||{};
 var active=typeof opts.isActive==="function"?opts.isActive:function(){return true;};
 var startQuiz=function(){if(active()&&opts.startQuiz)opts.startQuiz();};
 var label,relabel=function(){label.textContent=seen(id)?"Watch the scroll again":"New to law? Start with the scroll";};
 var openIt=function(){stack=[];open(id,{onDone:startQuiz,onClose:relabel});};
 var b=btn(undefined,"tp-scroll-btn",parent,openIt);
 el("span","▶","tp-scroll-play",b).setAttribute("aria-hidden","true");
 var st=el("span",undefined,"",b);label=el("span","","",st);relabel();
 el("small",minutes(id)+" min · swipe up, one idea at a time","",st);
 if(!seen(id)&&opts.auto!==false)setTimeout(function(){if(active())openIt();},0);
 return b;
}

/* ───── Scrolls hub in Games: every lesson scroll and case story, open without unlocking. ───── */
function lessonGroups(){
 var out=[];
 function add(name,data){
  if(!data||!Array.isArray(data.units))return;
  var ids=[];data.units.forEach(function(u){(u.lessons||[]).forEach(function(l){if(has(l.id))ids.push({id:l.id,title:l.title});});});
  if(ids.length)out.push({name:name,items:ids});
 }
 add("Law of Torts",root.TORTS_PATH);
 (root.LAW_PATHS||[]).forEach(function(P){if(P&&P.data)add(P.name.replace(/ Path$/,""),P.data);});
 return out;
}
function caseGroups(){
 var by={},order=[];
 Object.keys(DATA).forEach(function(id){if(!isCase(id))return;var g=DATA[id].subject||"Cases";if(!by[g]){by[g]=[];order.push(g);}by[g].push({id:id,title:DATA[id].title,sub:DATA[id].year});});
 return order.map(function(g){return {name:g,items:by[g]};});
}
var tab="lessons";
function groups(){return tab==="cases"?caseGroups():lessonGroups();} /* the words tab draws its own list */
function flat(g){var a=[];(g||groups()).forEach(function(x){x.items.forEach(function(y){a.push(y);});});return a;}

var app=doc.querySelector("#words-view .word-v19"),chooser=doc.getElementById("w-chooser"),hub=null;
function hubClose(){if(hub){hub.hidden=true;}if(chooser)chooser.hidden=false;}
function playFrom(id){
 var list=flat(isCase(id)?caseGroups():lessonGroups()),i=-1;list.forEach(function(x,k){if(x.id===id)i=k;});
 var next=i>=0&&i<list.length-1?list[i+1]:null;
 stack=[];
 open(id,{onClose:renderHub,doneLabel:next?"Next: "+next.title+" →":"Back to Scrolls",onDone:function(){if(next)playFrom(next.id);}});
}
function renderHub(){
 if(!hub)return;
 hub.replaceChildren();
 btn("← Games","w-change-level",hub,hubClose);
 el("h2","Scrolls","cw-title",hub);
 el("p","Start here if you are new to law. Lessons explain one topic; case stories tell one case like a story. All are open, no unlocking needed.","cw-lead",hub);
 var tabs=el("div",undefined,"ls-tabs",hub);tabs.setAttribute("role","tablist");
 [["lessons","📜 Lessons"],["cases","📖 Cases"],["words","🔤 Words"]].forEach(function(t){
  var n=t[0]==="words"?wordIndex().length:flat(t[0]==="cases"?caseGroups():lessonGroups()).length;
  var b=btn(t[1]+" ("+n+")","ls-tab"+(tab===t[0]?" is-on":""),tabs,function(){tab=t[0];renderHub();});
  b.setAttribute("role","tab");b.setAttribute("aria-selected",tab===t[0]?"true":"false");b.setAttribute("data-tab",t[0]);
 });
 if(tab==="words"){renderWords(hub);return;}
 var list=flat(),done=list.filter(function(x){return seen(x.id);}).length;
 var bar=el("div",undefined,"cw-bar tp-goal",hub);bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Scrolls finished");
 bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax",String(list.length));bar.setAttribute("aria-valuenow",String(done));
 el("span",undefined,"",bar).style.width=Math.round(done/Math.max(1,list.length)*100)+"%";
 el("p",done+" of "+list.length+(tab==="cases"?" case stories":" scrolls")+" finished","ls-hub-count",hub);
 var nextUp=list.filter(function(x){return !seen(x.id);})[0];
 if(nextUp){var go=btn(undefined,"tp-scroll-btn ls-hub-next",hub,function(){playFrom(nextUp.id);});
  el("span","▶","tp-scroll-play",go).setAttribute("aria-hidden","true");var gs=el("span",undefined,"",go);
  el("span",(done?"Continue: ":"Start: ")+nextUp.title,"",gs);el("small",minutes(nextUp.id)+" min · swipe up","",gs);}
 groups().forEach(function(g){
  var sec=el("section",undefined,"ls-hub-group",hub);sec.setAttribute("aria-label",g.name);
  var gd=g.items.filter(function(x){return seen(x.id);}).length;
  var h=el("div",undefined,"ls-hub-head",sec);el("h3",g.name,"",h);el("span",gd+"/"+g.items.length,"",h);
  var ol=el("ol",undefined,"ls-hub-list",sec);
  g.items.forEach(function(x,k){
   var li=el("li",undefined,"",ol);
   var b=btn(undefined,"ls-hub-item"+(seen(x.id)?" is-seen":""),li,function(){playFrom(x.id);});
   el("span",seen(x.id)?"✓":String(k+1),"ls-hub-mark",b).setAttribute("aria-hidden","true");
   var tt=el("span",undefined,"ls-hub-title",b);el("span",x.title,"",tt);
   el("small",(x.sub?x.sub+" · ":"")+minutes(x.id)+" min","",tt);
   b.setAttribute("aria-label",x.title+(seen(x.id)?", finished":""));
  });
 });
 el("p","Short study stories for beginners, not legal advice. Check the Bare Act before an exam.","cw-note",hub);
}
function hubOpen(which){if(!hub)return;if(which==="cases"||which==="lessons"||which==="words")tab=which;chooser.hidden=true;hub.hidden=false;renderHub();try{root.scrollTo({top:0});}catch(e){}}
if(app&&chooser){
 var entry=btn(undefined,"w-level",null);entry.setAttribute("data-scrolls","1");
 el("strong","📜 Scrolls — start here",undefined,entry);el("span","→",undefined,entry).setAttribute("aria-hidden","true");
 chooser.insertBefore(entry,chooser.firstChild);
 entry.addEventListener("click",function(){hubOpen();});
 hub=el("section",undefined,"cw tp ls-hub");hub.hidden=true;hub.setAttribute("aria-label","Scrolls");
 app.insertBefore(hub,chooser.nextSibling);
 doc.addEventListener("click",function(e){
  if(!e.target.closest("#back-home")||location.hash!=="#words"||hub.hidden)return;
  e.preventDefault();e.stopImmediatePropagation();hubClose();
 },true);
 var R=root.LawAppCore&&root.LawAppCore.router;
 if(R)R.subscribe(function(r){if(r!=="words"&&!shell)hubClose();if(location.hash==="#scrolls"||location.hash==="#casestories"||location.hash==="#wordbank")fromLink();});
}
/* Direct links: #scrolls opens the lesson list; #casestories the case stories; #wordbank the Word Bank. */
function fromLink(){
 var h=location.hash;if((h!=="#scrolls"&&h!=="#casestories"&&h!=="#wordbank")||!hub)return;
 var R=root.LawAppCore&&root.LawAppCore.router;if(R)R.navigate("words");
 if(history.replaceState)history.replaceState(null,"","#words");
 setTimeout(function(){hubOpen(h==="#casestories"?"cases":h==="#wordbank"?"words":"lessons");},0);
}
/* Wait for every path's data to load before opening the hub from a link. */
if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",fromLink);else fromLink();

/* ───── Word Bank: every "word" screen from every scroll, with a short daily review. ─────
   Review uses five boxes (Leitner): a word you know moves up a box and comes back later
   (1, 2, 4, 7, 15, 30 days); a word you miss goes back to box 0 and comes back tomorrow.
   Words join the review once you have finished the scroll that teaches them. */
var WB_KEY="law-learning-words-v1",WB_DAYS=[1,2,4,7,15,30],WB_MAX=10,_words=null,wbQuery="",wbSubject="All",wbOpen=null;
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function wordKey(w){return String(w).toLowerCase().replace(/\s+/g," ").trim();}
function wordIndex(){
 var lg=lessonGroups();
 if(_words&&_words.groups===lg.length)return _words;
 var out=[],by={};
 function scan(id,subject){
  (DATA[id].cards||[]).forEach(function(c,i){
   if(c.k!=="word")return;var k=wordKey(c.w);
   if(by[k]){if(by[k].also.indexOf(id)<0&&by[k].id!==id)by[k].also.push(id);return;}
   by[k]={key:k,c:c,id:id,at:i,subject:subject,also:[]};out.push(by[k]);
  });
 }
 lg.forEach(function(g){g.items.forEach(function(x){scan(x.id,g.name);});});
 caseGroups().forEach(function(g){g.items.forEach(function(x){scan(x.id,g.name.replace(/ \(.*\)$/,""));});});
 out.groups=lg.length;_words=out;return out;
}
function wbState(){return getJSON(WB_KEY);}
function wbSave(v){setJSON(WB_KEY,v);}
/* Words that are ready to review today: due words first, then new words from finished scrolls. */
function wbDue(){
 var st=wbState(),t=today(),all=wordIndex();
 var due=all.filter(function(w){return st[w.key]&&st[w.key].d<=t;}).sort(function(a,b){return st[a.key].d<st[b.key].d?-1:1;});
 var fresh=all.filter(function(w){return !st[w.key]&&(seen(w.id)||w.also.some(seen));});
 return due.concat(fresh).slice(0,WB_MAX);
}
function wbLearned(){var st=wbState();return wordIndex().filter(function(w){return st[w.key]&&st[w.key].b>=3;}).length;}
function wbMark(w,knew){
 var st=wbState(),e=st[w.key]||{b:0,n:0};
 e.n=(e.n||0)+1;e.b=knew?Math.min((e.b||0)+1,WB_DAYS.length-1):0;e.d=addDays(knew?WB_DAYS[e.b]:1);
 st[w.key]=e;wbSave(st);
}
function wordDetail(parent,w){
 var c=w.c,d=el("div",undefined,"wb-detail",parent);
 if(c.say){var r=el("p",undefined,"ls-say",d);el("span","Say it: ","",r);el("strong",c.say,"",r);
  if(synth){var sb=btn("🔊","ls-say-btn",r,function(){speak(c.w+". "+c.say.replace(/-/g," "));});sb.setAttribute("aria-label","Hear "+c.w);}}
 if(c.parts&&c.parts.length){var pr=el("div",undefined,"ls-parts",d);c.parts.forEach(function(p,k){if(k)el("span","+","ls-plus",pr).setAttribute("aria-hidden","true");var chip=el("span",undefined,"ls-part",pr);el("b",p[0],"",chip);el("small",p[1],"",chip);});}
 var m=el("p",undefined,"ls-means",d);el("span","Means: ","",m);el("strong",c.means,"",m);
 if(c.ex)el("p",c.ex,"ls-p ls-small",d);
 if(c.hook){var hk=el("div",undefined,"ls-hook",d);el("span","💡 Remember","",hk);el("p",c.hook,"",hk);}
 var acts=el("div",undefined,"wb-acts",d);
 btn("▶ Open its "+(isCase(w.id)?"case story":"lesson"),"ls-again",acts,function(){stack=[];open(w.id,{onClose:renderHub},w.at);});
 var CB=root.LawCaseBook;
 if(CB&&CB.words&&CB.words[w.key])btn("Cases that use this word","ls-again",acts,function(){CB.word(w.key);});
 return d;
}
function renderWords(hub){
 var all=wordIndex(),due=wbDue(),learned=wbLearned();
 el("p",all.length+" words from all scrolls · "+learned+" learned","ls-hub-count",hub);
 var go=btn(undefined,"tp-scroll-btn ls-hub-next wb-review",hub,function(){if(due.length)review(due);});
 el("span","🔁","tp-scroll-play",go).setAttribute("aria-hidden","true");var gs=el("span",undefined,"",go);
 if(due.length){el("span","Review today: "+due.length+" word"+(due.length>1?"s":""),"",gs);el("small","About "+Math.max(1,Math.round(due.length*15/60))+" min · tap to start","",gs);}
 else{go.disabled=true;el("span",Object.keys(wbState()).length?"All done for today ✓":"Finish a scroll to start reviewing","",gs);el("small",Object.keys(wbState()).length?"Come back tomorrow":"Its new words join your daily review","",gs);}
 var row=el("div",undefined,"wb-search",hub);
 var lab=el("label","Search words","wb-label",row);lab.htmlFor="wb-q";
 var q=el("input",undefined,"wb-q",row);q.id="wb-q";q.type="search";q.placeholder="Search words…";q.value=wbQuery;q.autocomplete="off";
 var subs=["All"];all.forEach(function(w){if(subs.indexOf(w.subject)<0)subs.push(w.subject);});
 var chips=el("div",undefined,"wb-chips",hub);chips.setAttribute("role","group");chips.setAttribute("aria-label","Subject");
 subs.forEach(function(sname){var b=btn(sname,"wb-chip"+(wbSubject===sname?" is-on":""),chips,function(){wbSubject=sname;wbOpen=null;renderHub();});b.setAttribute("aria-pressed",wbSubject===sname?"true":"false");});
 var list=el("ol",undefined,"ls-hub-list wb-list",hub),count=el("p","","wb-count",hub);count.setAttribute("aria-live","polite");
 var st=wbState();
 function draw(){
  list.replaceChildren();var needle=wbQuery.toLowerCase().trim(),n=0;
  all.forEach(function(w){
   if(wbSubject!=="All"&&w.subject!==wbSubject)return;
   if(needle&&w.key.indexOf(needle)<0&&String(w.c.means).toLowerCase().indexOf(needle)<0)return;
   n++;var li=el("li",undefined,"",list);
   var e=st[w.key],lv=e?(e.b>=3?"is-seen":"is-mid"):"";
   var b=btn(undefined,"ls-hub-item wb-item "+lv,li,function(){wbOpen=wbOpen===w.key?null:w.key;draw();});
   b.setAttribute("aria-expanded",wbOpen===w.key?"true":"false");
   el("span",e&&e.b>=3?"✓":(e?"…":"Aa"),"ls-hub-mark",b).setAttribute("aria-hidden","true");
   var tt=el("span",undefined,"ls-hub-title",b);el("span",w.c.w,"",tt);el("small",w.subject+" · "+DATA[w.id].title,"",tt);
   if(wbOpen===w.key)wordDetail(li,w);
  });
  count.textContent=n?"":"No words match.";
 }
 q.addEventListener("input",function(){wbQuery=q.value;wbOpen=null;draw();});
 draw();
 el("p","✓ = learned (known 3 times in a row). Words from a scroll join your daily review after you finish it.","cw-note",hub);
}
/* Review: one flashcard per screen in the same full-screen shell as the scrolls. */
function review(words){
 if(shell)close(true);
 var queue=words.slice(),missed={},total=words.length,doneN=0,knewN=0;
 lastFocus=doc.activeElement;prevOverflow=doc.documentElement.style.overflow;doc.documentElement.style.overflow="hidden";
 shell=el("div",undefined,"ls wb-shell",doc.body);shell.setAttribute("role","dialog");shell.setAttribute("aria-modal","true");shell.setAttribute("aria-label","Word review");
 onClose=renderHub;stack=[];
 var top=el("div",undefined,"ls-top",shell);
 var x=btn("✕","ls-x",top,function(){close();});x.setAttribute("aria-label","Close review");
 var bar=el("div",undefined,"ls-bar",top),fill=el("span",undefined,"",bar);
 var count=el("span","","ls-count",top);
 var stage=el("div",undefined,"ls-card wb-card",shell);
 doc.addEventListener("keydown",onKey,true);
 function next(){
  stage.replaceChildren();
  fill.style.width=Math.round(doneN/total*100)+"%";count.textContent=Math.min(doneN+1,total)+"/"+total;
  var w=queue.shift(),inn=el("div",undefined,"ls-in",stage);
  if(!w){
   count.textContent=total+"/"+total;
   el("p","🎉","ls-emoji",inn);el("h2","Review done","ls-h",inn);
   el("p",knewN+" of "+total+" known first time.","ls-sum",inn);
   el("p","Known words come back in a few days; missed ones come back tomorrow.","ls-p ls-small",inn);
   btn("Back to Words","ls-go",el("div",undefined,"ls-end-row",inn),function(){close();});
   return;
  }
  el("p","Do you know this word?","ls-tag",inn);
  el("h2",w.c.w,"ls-wordname wb-word",inn);
  if(synth)btn("🔊 Hear it","ls-again wb-hear",inn,function(){speak(w.c.w+(w.c.say?". "+w.c.say.replace(/-/g," "):""));});
  var ans=el("div",undefined,"wb-answer",inn);ans.hidden=true;
  var m=el("p",undefined,"ls-means",ans);el("span","Means: ","",m);el("strong",w.c.means,"",m);
  if(w.c.hook){var hk=el("div",undefined,"ls-hook",ans);el("span","💡 Remember","",hk);el("p",w.c.hook,"",hk);}
  var show=btn("Show the meaning","ls-opt ls-reveal-btn",inn,function(){
   ans.hidden=false;show.hidden=true;row.hidden=false;try{knew.focus({preventScroll:true});}catch(e){}
  });
  var row=el("div",undefined,"ls-opts wb-grade",inn);row.hidden=true;
  btn("✗ Didn't know","ls-opt wb-miss",row,function(){wbMark(w,false);if(!missed[w.key]){missed[w.key]=1;queue.push(w);total++;}doneN++;next();});
  var knew=btn("✓ Knew it","ls-opt wb-knew",row,function(){if(!missed[w.key]){wbMark(w,true);knewN++;}doneN++;next();});
  try{show.focus({preventScroll:true});}catch(e){}
 }
 next();
 return true;
}

/* Case Book hook: a "▶ Story" button on every case that has a case story. */
(root.LAW_CASE_HOOKS=root.LAW_CASE_HOOKS||[]).push(function(c,w){
 var id="case-"+c.id;if(!has(id))return;
 var b=btn(undefined,"tp-scroll-btn cb-story-btn",null,function(){stack=[];open(id,{doneLabel:"Back to the Case Book"});});
 el("span","▶","tp-scroll-play",b).setAttribute("aria-hidden","true");
 var st=el("span",undefined,"",b);el("span",seen(id)?"Watch the story again":"Watch it as a story","",st);el("small",minutes(id)+" min · swipe up","",st);
 var rule=w.querySelector(".cb-rule");if(rule&&rule.nextSibling)w.insertBefore(b,rule.nextSibling);else w.appendChild(b);
});

root.LessonScroll={
 has:has,seen:seen,attach:attach,
 info:function(id){var L=DATA[id];return L?{title:L.title,minutes:minutes(id),cards:L.cards.length}:null;},
 ids:function(){return flat(lessonGroups()).concat(flat(caseGroups())).map(function(x){return x.id;});},
 words:function(){return wordIndex().map(function(w){return {key:w.key,word:w.c.w,id:w.id,subject:w.subject};});},
 review:function(){var d=wbDue();return d.length?review(d):false;},
 open:function(id,opts){stack=[];return open(id,opts);},close:function(){stack=[];close();},hub:hubOpen
};
})(window);
