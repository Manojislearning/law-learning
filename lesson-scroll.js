/* Lesson Scroll v84 — full-screen, swipe-up story for a lesson (data: lesson-scroll-data.js).
   One idea per screen with scroll snap. Text appears as each screen comes into view.
   Text only (textContent); no HTML injection. Motion is turned off for "reduce motion" users.
   API: LessonScroll.has(id), LessonScroll.seen(id), LessonScroll.open(id,{onDone,onClose}). */
(function(root){
"use strict";
var doc=root.document,DATA=root.LESSON_SCROLLS||{},KEY="law-learning-scroll-seen-v1";
if(!Object.keys(DATA).length)return;

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function seenAll(){try{var v=JSON.parse(root.localStorage.getItem(KEY)||"{}");return v&&typeof v==="object"?v:{};}catch(e){return {};}}
function markSeen(id){var v=seenAll();v[id]=new Date().toISOString().slice(0,10);try{root.localStorage.setItem(KEY,JSON.stringify(v));}catch(e){}}

var shell=null,lastFocus=null,prevOverflow="",onClose=null;

function close(){
 if(!shell)return;
 shell.remove();shell=null;
 doc.documentElement.style.overflow=prevOverflow;
 doc.removeEventListener("keydown",onKey,true);
 if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true});}catch(e){}
 var cb=onClose;onClose=null;if(cb)cb();
}
function onKey(e){
 if(!shell)return;
 var track=shell.querySelector(".ls-track");
 if(e.key==="Escape"){e.preventDefault();close();}
 else if(e.key==="ArrowDown"||e.key==="PageDown"){e.preventDefault();track.scrollBy({top:track.clientHeight,behavior:"smooth"});}
 else if(e.key==="ArrowUp"||e.key==="PageUp"){e.preventDefault();track.scrollBy({top:-track.clientHeight,behavior:"smooth"});}
}

/* ───── Cards ───── */
/* Tap cards work like an accordion: opening one closes the others, so a screen never overflows. */
function toggle(scope,b){
 var open=!b.classList.contains("is-open");
 Array.prototype.forEach.call(scope.querySelectorAll(".ls-tap"),function(x){x.classList.remove("is-open");x.setAttribute("aria-expanded","false");});
 if(open){b.classList.add("is-open");b.setAttribute("aria-expanded","true");}
}
function card(c,i,total,lesson,done,endLabel){
 var s=el("section",undefined,"ls-card ls-"+c.k);s.setAttribute("aria-label","Screen "+(i+1)+" of "+total);
 var w=el("div",undefined,"ls-in",s);
 if(c.e)el("p",c.e,"ls-emoji ls-a",w).setAttribute("aria-hidden","true");
 if(c.h)el("h2",c.h,"ls-h ls-a",w);
 if(c.k==="big"){
  (c.p||[]).forEach(function(t){el("p",t,"ls-p ls-a",w);});
  if(i===0){var sw=el("p","↑","ls-swipe",s);sw.setAttribute("aria-hidden","true");}
 }
 else if(c.k==="story"){
  c.lines.forEach(function(t){el("p",t,"ls-line ls-a",w);});
 }
 else if(c.k==="reveal"){
  el("p",c.hint,"ls-hint ls-a",w);
  c.items.forEach(function(it){
   var b=btn(undefined,"ls-tap ls-a",w);b.setAttribute("aria-expanded","false");
   el("strong",it[0],"",b);var m=el("span",it[1],"ls-mean",b);
   b.addEventListener("click",function(){toggle(w,b);});
   m.setAttribute("aria-live","polite");
  });
 }
 else if(c.k==="sort"){
  el("p",c.hint,"ls-hint ls-a",w);
  var g=el("div",undefined,"ls-sort",w);
  c.items.forEach(function(it){
   var b=btn(undefined,"ls-tap ls-sortcard ls-a",g);b.setAttribute("aria-expanded","false");
   el("span",it[0],"ls-sort-e",b).setAttribute("aria-hidden","true");el("strong",it[1],"",b);el("span",it[2],"ls-mean",b);
   b.addEventListener("click",function(){toggle(w,b);});
  });
 }
 else if(c.k==="check"){
  el("p","Quick check","ls-hint ls-a",w);
  el("p",c.q,"ls-q ls-a",w);
  var row=el("div",undefined,"ls-opts ls-a",w),fb=el("p","","ls-fb",w);fb.setAttribute("role","status");
  var bs=c.o.map(function(o,oi){
   return btn(o,"ls-opt",row,function(){
    var right=oi===c.a;
    var me=bs[oi];
    bs.forEach(function(x,xi){x.classList.toggle("is-right",right&&xi===c.a);x.classList.toggle("is-wrong",!right&&x===me);});
    fb.textContent=right?"✓ "+c.yes:c.no;fb.className="ls-fb "+(right?"is-good":"is-bad");
    if(right){bs.forEach(function(x){x.disabled=true;});var pop=el("span","+1 ⭐","ls-pop",s);setTimeout(function(){pop.remove();},1400);
     setTimeout(function(){var t=s.parentNode,n=s.nextElementSibling;if(t&&n&&shell)t.scrollTo({top:n.offsetTop,behavior:"smooth"});},1500);}
   });
  });
 }
 else if(c.k==="exam"){
  el("p","✍","ls-emoji ls-a",w).setAttribute("aria-hidden","true");
  w.insertBefore(w.lastChild,w.firstChild);
  el("blockquote",c.line,"ls-exam ls-a",w);
  if(c.tip)el("p",c.tip,"ls-p ls-small ls-a",w);
 }
 else if(c.k==="end"){
  el("p","🎉","ls-emoji ls-a",w).setAttribute("aria-hidden","true");
  w.insertBefore(w.lastChild,w.firstChild);
  el("p",c.line,"ls-sum ls-a",w);
  var r=el("div",undefined,"ls-end-row ls-a",w);
  btn(endLabel||c.btn||"Start the quiz →","ls-go",r,function(){markSeen(lesson);close();if(done)done();});
  btn("Read again ↑","ls-again",r,function(){var t=s.parentNode;if(t)t.scrollTo({top:0,behavior:"smooth"});});
 }
 /* Stagger the parts so they come in one after another. */
 Array.prototype.forEach.call(w.querySelectorAll(".ls-a"),function(n,k){n.style.transitionDelay=(k*140)+"ms";});
 return s;
}

function open(id,opts){
 var L=DATA[id];if(!L||!Array.isArray(L.cards))return false;
 close();opts=opts||{};onClose=typeof opts.onClose==="function"?opts.onClose:null;
 lastFocus=doc.activeElement;prevOverflow=doc.documentElement.style.overflow;doc.documentElement.style.overflow="hidden";
 shell=el("div",undefined,"ls",doc.body);shell.setAttribute("role","dialog");shell.setAttribute("aria-modal","true");shell.setAttribute("aria-label","Lesson scroll: "+L.title);
 var top=el("div",undefined,"ls-top",shell);
 var x=btn("✕","ls-x",top,close);x.setAttribute("aria-label","Close scroll");
 var bar=el("div",undefined,"ls-bar",top);bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Scroll progress");
 bar.setAttribute("aria-valuemin","1");bar.setAttribute("aria-valuemax",String(L.cards.length));
 var fill=el("span",undefined,"",bar);
 var count=el("span","1/"+L.cards.length,"ls-count",top);
 var track=el("div",undefined,"ls-track",shell);track.tabIndex=-1;
 var cards=L.cards.map(function(c,i){return track.appendChild(card(c,i,L.cards.length,id,opts.onDone,opts.doneLabel));});
 function setActive(i){
  cards.forEach(function(c,k){c.classList.toggle("is-on",k<=i);c.classList.toggle("is-now",k===i);});
  fill.style.width=Math.round((i+1)/cards.length*100)+"%";bar.setAttribute("aria-valuenow",String(i+1));count.textContent=(i+1)+"/"+cards.length;
  if(i===cards.length-1)markSeen(id);
 }
 setActive(0);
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
 var openIt=function(){open(id,{onDone:startQuiz,onClose:relabel});};
 var b=btn(undefined,"tp-scroll-btn",parent,openIt);
 el("span","▶","tp-scroll-play",b).setAttribute("aria-hidden","true");
 var st=el("span",undefined,"",b);label=el("span","","",st);relabel();
 el("small",(DATA[id].minutes||2)+" min · swipe up, one idea at a time","",st);
 if(!seen(id)&&opts.auto!==false)setTimeout(function(){if(active())openIt();},0);
 return b;
}

/* ───── Scrolls hub in Games: every lesson's scroll, open without unlocking. ───── */
function groups(){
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
function flat(){var a=[];groups().forEach(function(g){g.items.forEach(function(x){a.push(x);});});return a;}

var app=doc.querySelector("#words-view .word-v19"),chooser=doc.getElementById("w-chooser"),hub=null;
function hubClose(){if(hub){hub.hidden=true;}if(chooser)chooser.hidden=false;}
function playFrom(id){
 var list=flat(),i=-1;list.forEach(function(x,k){if(x.id===id)i=k;});
 var next=i>=0&&i<list.length-1?list[i+1]:null;
 open(id,{onClose:renderHub,doneLabel:next?"Next scroll: "+next.title+" →":"Back to Scrolls",onDone:function(){if(next)playFrom(next.id);}});
}
function renderHub(){
 if(!hub)return;
 hub.replaceChildren();
 btn("← Games","w-change-level",hub,hubClose);
 el("h2","Scrolls","cw-title",hub);
 el("p","Start here if you are new to law. Each scroll is a short story, one idea per screen. All are open, no unlocking needed.","cw-lead",hub);
 var list=flat(),done=list.filter(function(x){return seen(x.id);}).length;
 var bar=el("div",undefined,"cw-bar tp-goal",hub);bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Scrolls finished");
 bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax",String(list.length));bar.setAttribute("aria-valuenow",String(done));
 el("span",undefined,"",bar).style.width=Math.round(done/Math.max(1,list.length)*100)+"%";
 el("p",done+" of "+list.length+" scrolls finished","ls-hub-count",hub);
 var nextUp=list.filter(function(x){return !seen(x.id);})[0];
 if(nextUp){var go=btn(undefined,"tp-scroll-btn ls-hub-next",hub,function(){playFrom(nextUp.id);});
  el("span","▶","tp-scroll-play",go).setAttribute("aria-hidden","true");var gs=el("span",undefined,"",go);
  el("span",done?"Continue: "+nextUp.title:"Start: "+nextUp.title,"",gs);el("small","2 min · swipe up","",gs);}
 groups().forEach(function(g){
  var sec=el("section",undefined,"ls-hub-group",hub);sec.setAttribute("aria-label",g.name);
  var gd=g.items.filter(function(x){return seen(x.id);}).length;
  var h=el("div",undefined,"ls-hub-head",sec);el("h3",g.name,"",h);el("span",gd+"/"+g.items.length,"",h);
  var ol=el("ol",undefined,"ls-hub-list",sec);
  g.items.forEach(function(x,k){
   var li=el("li",undefined,"",ol);
   var b=btn(undefined,"ls-hub-item"+(seen(x.id)?" is-seen":""),li,function(){playFrom(x.id);});
   el("span",seen(x.id)?"✓":String(k+1),"ls-hub-mark",b).setAttribute("aria-hidden","true");
   el("span",x.title,"ls-hub-title",b);
   b.setAttribute("aria-label",x.title+(seen(x.id)?", finished":""));
  });
 });
 el("p","Short study stories for beginners, not legal advice. Check the Bare Act before an exam.","cw-note",hub);
}
function hubOpen(){if(!hub)return;chooser.hidden=true;hub.hidden=false;renderHub();try{root.scrollTo({top:0});}catch(e){}}
if(app&&chooser){
 var entry=btn(undefined,"w-level",null);entry.setAttribute("data-scrolls","1");
 el("strong","📜 Scrolls — start here",undefined,entry);el("span","→",undefined,entry).setAttribute("aria-hidden","true");
 chooser.insertBefore(entry,chooser.firstChild);
 entry.addEventListener("click",hubOpen);
 hub=el("section",undefined,"cw tp ls-hub");hub.hidden=true;hub.setAttribute("aria-label","Scrolls");
 app.insertBefore(hub,chooser.nextSibling);
 doc.addEventListener("click",function(e){
  if(!e.target.closest("#back-home")||location.hash!=="#words"||hub.hidden)return;
  e.preventDefault();e.stopImmediatePropagation();hubClose();
 },true);
 var R=root.LawAppCore&&root.LawAppCore.router;
 if(R)R.subscribe(function(r){if(r!=="words"&&!shell)hubClose();if(location.hash==="#scrolls")fromLink();});
}
/* Direct link: …/law-learning/#scrolls opens the Scrolls list. */
function fromLink(){
 if(location.hash!=="#scrolls"||!hub)return;
 var R=root.LawAppCore&&root.LawAppCore.router;if(R)R.navigate("words");
 if(history.replaceState)history.replaceState(null,"","#words");
 setTimeout(hubOpen,0);
}
fromLink();

root.LessonScroll={
 has:has,seen:seen,attach:attach,
 info:function(id){var L=DATA[id];return L?{title:L.title,minutes:L.minutes,cards:L.cards.length}:null;},
 ids:function(){return flat().map(function(x){return x.id;});},
 open:open,close:close,hub:hubOpen
};
})(window);
