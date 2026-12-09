/* Updates & Rules v88 — Student → Updates & Rules (#updates).
   Short summaries of college notices, KSLU circulars, rules and app changes (updates-data.js).
   Each summary opens a full-screen scroll in simple English (Lesson Scroll engine, "upd-" ids).
   "Read all" plays the unread scrolls one after another. All text is set with textContent. */
(function(root){
"use strict";
var doc=root.document,host=doc.getElementById("updates-view"),DATA=root.LAW_UPDATES;
if(!host||!DATA||!Array.isArray(DATA.list))return;

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function LS(){return root.LessonScroll&&typeof root.LessonScroll.open==="function"?root.LessonScroll:null;}
function seen(id){var s=LS();return !!(s&&s.seen(id));}
function go(route){var r=root.LawAppCore&&root.LawAppCore.router;if(r)r.navigate(route);else root.location.hash="#"+route;}
var EXTRA={"upd-cases":["Open the Case Book →","cases"],"upd-calendar":["Open Law Calendar →","calendar"],"upd-syllabus":["Open Syllabus →","syllabus"]};

function play(id,queue){
 var s=LS();if(!s)return;
 var rest=(queue||[]).filter(function(x){return x!==id;}),next=rest[0];
 var item=DATA.list.find(function(u){return u.id===next;});
 s.open(id,{onClose:render,doneLabel:next?"Next: "+item.title+" →":"Done ✓",onDone:function(){if(next)setTimeout(function(){play(next,rest);},0);else render();}});
}

function render(){
 host.textContent="";
 var wrap=el("div",null,"upd",host);
 el("p","College · KSLU · App","upd-kicker",wrap);
 el("p","Short summaries of instructions and updates. Tap one to read it as a scroll in simple English.","upd-lead",wrap);
 var unread=DATA.list.filter(function(u){return !seen(u.id);}).map(function(u){return u.id;});
 var top=el("div",null,"upd-top",wrap);
 el("p",(DATA.list.length-unread.length)+" of "+DATA.list.length+" read","upd-count",top);
 if(LS())btn(unread.length?"▶ Read "+(unread.length===DATA.list.length?"all":"the unread "+unread.length):"▶ Read all again","upd-all",top,function(){var q=unread.length?unread:DATA.list.map(function(u){return u.id;});play(q[0],q);});
 var list=el("ol",null,"upd-list",wrap);list.setAttribute("aria-label","Updates");
 DATA.list.forEach(function(u){
  var li=el("li",null,"upd-item"+(seen(u.id)?" is-read":""),list);
  var head=el("div",null,"upd-head",li);
  el("span",u.tag,"upd-tag",head);el("span",u.when,"upd-when",head);
  if(seen(u.id))el("span","✓ Read","upd-read",head);
  el("h3",u.title,"upd-title",li);
  el("p",u.summary,"upd-summary",li);
  el("p","Source: "+u.source,"upd-source",li);
  var row=el("div",null,"upd-row",li);
  if(LS()&&LS().has(u.id))btn(seen(u.id)?"▶ Read the scroll again":"▶ Read the scroll","upd-go",row,function(){play(u.id,[u.id]);});
  if(EXTRA[u.id])btn(EXTRA[u.id][0],"upd-link",row,function(){go(EXTRA[u.id][1]);});
 });
 el("p","Study help in simple words, not legal advice. When it matters, check the original notice or ask the college office.","upd-foot",wrap);
}

render();
var router=root.LawAppCore&&root.LawAppCore.router;
if(router&&typeof router.subscribe==="function")router.subscribe(function(next){if(next==="updates")render();});
root.LawUpdates={render:render,count:DATA.list.length};
})(window);
