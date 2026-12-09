/* Scroll list v91 — shared page for a list of summary cards that open full-screen scrolls.
   Used by Updates & Rules (#updates) and Law Guide (#guide).
   LawScrollList.mount({host,data,route,kicker,lead,foot,extra}) — data.list items: {id,tag,when?,title,summary,source?}.
   Each id is a key in LESSON_SCROLLS. "Read all" plays the unread ones in order. Text only (textContent). */
(function(root){
"use strict";
var doc=root.document;
function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function LS(){return root.LessonScroll&&typeof root.LessonScroll.open==="function"?root.LessonScroll:null;}
function seen(id){var s=LS();return !!(s&&s.seen(id));}
function go(route){var r=root.LawAppCore&&root.LawAppCore.router;if(r)r.navigate(route);else root.location.hash="#"+route;}

function mount(o){
 var host=o.host,DATA=o.data;
 if(!host||!DATA||!Array.isArray(DATA.list))return null;
 var extra=o.extra||{};
 function play(id,queue){
  var s=LS();if(!s)return;
  var rest=(queue||[]).filter(function(x){return x!==id;}),next=rest[0];
  var item=DATA.list.find(function(u){return u.id===next;});
  s.open(id,{onClose:render,doneLabel:next?"Next: "+item.title+" →":"Done ✓",onDone:function(){if(next)setTimeout(function(){play(next,rest);},0);else render();}});
 }
 function render(){
  host.textContent="";
  var wrap=el("div",null,"upd",host);
  if(o.kicker)el("p",o.kicker,"upd-kicker",wrap);
  if(o.lead)el("p",o.lead,"upd-lead",wrap);
  var unread=DATA.list.filter(function(u){return !seen(u.id);}).map(function(u){return u.id;});
  var top=el("div",null,"upd-top",wrap);
  el("p",(DATA.list.length-unread.length)+" of "+DATA.list.length+" read","upd-count",top);
  if(LS())btn(unread.length?"▶ Read "+(unread.length===DATA.list.length?"all":"the unread "+unread.length):"▶ Read all again","upd-all",top,function(){var q=unread.length?unread:DATA.list.map(function(u){return u.id;});play(q[0],q);});
  var list=el("ol",null,"upd-list",wrap);list.setAttribute("aria-label",o.label||"Scrolls");
  DATA.list.forEach(function(u,i){
   var li=el("li",null,"upd-item"+(seen(u.id)?" is-read":""),list);
   var head=el("div",null,"upd-head",li);
   el("span",u.tag||("Part "+(i+1)),"upd-tag",head);
   if(u.when)el("span",u.when,"upd-when",head);
   if(u.minutes)el("span",u.minutes+" min","upd-when",head);
   if(seen(u.id))el("span","✓ Read","upd-read",head);
   el("h3",u.title,"upd-title",li);
   el("p",u.summary,"upd-summary",li);
   if(u.source)el("p","Source: "+u.source,"upd-source",li);
   var row=el("div",null,"upd-row",li);
   if(LS()&&LS().has(u.id))btn(seen(u.id)?"▶ Read the scroll again":"▶ Read the scroll","upd-go",row,function(){play(u.id,[u.id]);});
   if(extra[u.id])btn(extra[u.id][0],"upd-link",row,function(){go(extra[u.id][1]);});
  });
  if(o.foot)el("p",o.foot,"upd-foot",wrap);
 }
 render();
 var router=root.LawAppCore&&root.LawAppCore.router;
 if(router&&typeof router.subscribe==="function")router.subscribe(function(next){if(next===o.route)render();});
 return {render:render,count:DATA.list.length};
}
root.LawScrollList={mount:mount};
})(window);
