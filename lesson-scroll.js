/* Lesson Scroll v86 — full-screen, swipe-up stories for lessons and cases.
   Data: lesson-scroll-*.js (lessons keyed by lesson id; case stories keyed "case-<Case Book id>").
   One idea per screen with scroll snap. Text appears as each screen comes into view.
   Teaching screens: word (say it, split it, remember it), compare (side-by-side table), think (guess first),
   bucket (sort small stories), trap (common mix-up), casecard (open a case story and come back).
   Extras: read aloud (speechSynthesis), resume where you stopped, Scrolls hub in Games.
   Text only (textContent); no HTML injection. Motion is turned off for "reduce motion" users.
   API: LessonScroll.has(id), seen(id), attach(parent,id,opts), open(id,{onDone,onClose,doneLabel}), hub(). */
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
function groups(){return tab==="cases"?caseGroups():lessonGroups();}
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
 [["lessons","📜 Lessons"],["cases","📖 Case stories"]].forEach(function(t){
  var n=flat(t[0]==="cases"?caseGroups():lessonGroups()).length;
  var b=btn(t[1]+" ("+n+")","ls-tab"+(tab===t[0]?" is-on":""),tabs,function(){tab=t[0];renderHub();});
  b.setAttribute("role","tab");b.setAttribute("aria-selected",tab===t[0]?"true":"false");b.setAttribute("data-tab",t[0]);
 });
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
function hubOpen(which){if(!hub)return;if(which==="cases"||which==="lessons")tab=which;chooser.hidden=true;hub.hidden=false;renderHub();try{root.scrollTo({top:0});}catch(e){}}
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
 if(R)R.subscribe(function(r){if(r!=="words"&&!shell)hubClose();if(location.hash==="#scrolls"||location.hash==="#casestories")fromLink();});
}
/* Direct links: #scrolls opens the lesson list; #casestories opens the case stories. */
function fromLink(){
 var h=location.hash;if((h!=="#scrolls"&&h!=="#casestories")||!hub)return;
 var R=root.LawAppCore&&root.LawAppCore.router;if(R)R.navigate("words");
 if(history.replaceState)history.replaceState(null,"","#words");
 setTimeout(function(){hubOpen(h==="#casestories"?"cases":"lessons");},0);
}
fromLink();

root.LessonScroll={
 has:has,seen:seen,attach:attach,
 info:function(id){var L=DATA[id];return L?{title:L.title,minutes:minutes(id),cards:L.cards.length}:null;},
 ids:function(){return flat(lessonGroups()).concat(flat(caseGroups())).map(function(x){return x.id;});},
 open:function(id,opts){stack=[];return open(id,opts);},close:function(){stack=[];close();},hub:hubOpen
};
})(window);
