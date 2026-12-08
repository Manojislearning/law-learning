/* Lesson Scroll v84 — full-screen, swipe-up story for a lesson (data: lesson-scroll-data.js).
   One idea per screen with scroll snap. Text appears as each screen comes into view.
   Text only (textContent); no HTML injection. Motion is turned off for "reduce motion" users.
   API: LessonScroll.has(id), LessonScroll.seen(id), LessonScroll.open(id,{onDone,onClose}). */
(function(root){
"use strict";
var doc=root.document,DATA=root.LESSON_SCROLLS||{},KEY="law-learning-scroll-seen-v1";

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
function card(c,i,total,lesson,done){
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
   b.addEventListener("click",function(){var o=b.classList.toggle("is-open");b.setAttribute("aria-expanded",o?"true":"false");});
   m.setAttribute("aria-live","polite");
  });
 }
 else if(c.k==="sort"){
  el("p",c.hint,"ls-hint ls-a",w);
  var g=el("div",undefined,"ls-sort",w);
  c.items.forEach(function(it){
   var b=btn(undefined,"ls-tap ls-sortcard ls-a",g);b.setAttribute("aria-expanded","false");
   el("span",it[0],"ls-sort-e",b).setAttribute("aria-hidden","true");el("strong",it[1],"",b);el("span",it[2],"ls-mean",b);
   b.addEventListener("click",function(){var o=b.classList.toggle("is-open");b.setAttribute("aria-expanded",o?"true":"false");});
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
  btn(c.btn||"Start the quiz →","ls-go",r,function(){markSeen(lesson);close();if(done)done();});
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
 var cards=L.cards.map(function(c,i){return track.appendChild(card(c,i,L.cards.length,id,opts.onDone));});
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

root.LessonScroll={
 has:function(id){return !!(DATA[id]&&Array.isArray(DATA[id].cards));},
 seen:function(id){return !!seenAll()[id];},
 info:function(id){var L=DATA[id];return L?{title:L.title,minutes:L.minutes,cards:L.cards.length}:null;},
 open:open,close:close
};
})(window);
