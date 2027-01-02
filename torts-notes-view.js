/* Torts Notes v108 — the only Notes in the app (Home → Notes, #lawnotes).
   Short notes for the Law of Torts, unit by unit, taken from the app's own checked Torts lessons
   (torts-path-data.js), written in our own simple words. Not copied from any textbook.
   Units open one at a time; search filters the lines. Text-only rendering; saves nothing. */
(function(root){
"use strict";
var doc=root.document,view=doc.getElementById("lawnotes-view"),T=root.TORTS_PATH;
if(!view||!T||!Array.isArray(T.units))return;
var UNITS=["Unit I","Unit II","Unit III","Unit IV","Unit V"];

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}

var w=el("div",undefined,"tn",view);
el("p","Short notes for each unit, in simple words. Check the Bare Act and your textbook before the exam.","tn-sub",w);
var form=el("form",undefined,"tn-search",w);form.setAttribute("role","search");form.addEventListener("submit",function(e){e.preventDefault();});
var input=el("input",undefined,"",form);input.type="search";input.placeholder="Search the notes…";input.setAttribute("aria-label","Search the Torts notes");
var empty=el("p","No notes match.","tn-empty",w);empty.hidden=true;
var list=el("div",undefined,"tn-list",w);

var blocks=[];
T.units.forEach(function(u,i){
 var d=el("details",undefined,"tn-unit",list);d.setAttribute("data-unit",u.id);
 var s=el("summary",undefined,"",d);el("small",UNITS[i]||"","",s);el("strong",u.title,"",s);
 (u.lessons||[]).forEach(function(l){
  if(!Array.isArray(l.notes)||!l.notes.length)return;
  var sec=el("section",undefined,"tn-topic",d);el("h3",l.title,"",sec);
  var ul=el("ul",undefined,"",sec);
  l.notes.forEach(function(n){var li=el("li",n,"",ul);blocks.push({li:li,sec:sec,unit:d,text:String(n).toLowerCase()+" "+String(l.title).toLowerCase()});});
 });
});

input.addEventListener("input",function(){
 var q=input.value.trim().toLowerCase(),units=new Set(),secs=new Set();
 blocks.forEach(function(b){var hit=!q||b.text.indexOf(q)>=0;b.li.hidden=!hit;if(hit){units.add(b.unit);secs.add(b.sec);}});
 Array.prototype.forEach.call(list.querySelectorAll(".tn-topic"),function(s){s.hidden=!secs.has(s);});
 Array.prototype.forEach.call(list.querySelectorAll(".tn-unit"),function(d){d.hidden=!units.has(d);if(q)d.open=units.has(d);});
 empty.hidden=units.size>0;
});

var css=doc.createElement("style");
css.textContent=".tn{max-width:620px;margin:0 auto;padding-bottom:24px}.tn-title{margin:8px 0 2px;font-size:1.45rem}.tn-sub{color:var(--muted,#5b6472);margin:4px 0 12px;font-size:.92rem}"+
".tn-search input{width:100%;box-sizing:border-box;min-height:48px;padding:10px 14px;border:1px solid var(--line,#e2ddd2);border-radius:14px;font:inherit;font-size:1rem;background:#fff}"+
".tn-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}.tn-unit{border:1px solid var(--line,#e2ddd2);border-radius:16px;background:#fff;padding:0 16px}"+
".tn-unit summary{cursor:pointer;padding:14px 0;display:flex;flex-direction:column;gap:2px;list-style:none;min-height:44px}.tn-unit summary::-webkit-details-marker{display:none}.tn-unit summary small{font-size:.76rem;font-weight:850;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#5b6472)}.tn-unit summary strong{font-size:1.02rem}"+
".tn-topic{border-top:1px solid var(--line,#e2ddd2);padding:10px 0}.tn-topic h3{font-size:1rem;margin:4px 0 6px}.tn-topic ul{margin:0;padding-left:20px}.tn-topic li{margin:5px 0;line-height:1.5}.tn-empty{color:var(--muted,#5b6472)}";
doc.head.appendChild(css);
})(window);
