/* Calendar v88 — Student → Calendar (#calendar).
   Shows the KSLU academic calendar: a "Where you are now" card with days left and a progress bar,
   then every calendar row with past rows dimmed and the current one marked.
   Data: calendar-data.js. All text is set with textContent. Re-renders when the route opens, so "today" stays right. */
(function(root){
"use strict";
var doc=root.document,host=doc.getElementById("calendar-view"),DATA=root.LAW_CALENDAR;
if(!host||!DATA||!Array.isArray(DATA.items))return;
var DAY=864e5,MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function day(s){if(!s)return null;var p=String(s).split("-").map(Number);return new Date(p[0],p[1]-1,p[2]);}
function today(){var d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate());}
function fmt(d){return d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear();}
function short(d){return d.getDate()+" "+MON[d.getMonth()];}
function diff(a,b){return Math.round((b-a)/DAY);}
function when(it){
 var f=day(it.from),t=day(it.to);
 if(!f)return "To be announced";
 if(!t)return fmt(f);
 return f.getFullYear()===t.getFullYear()?short(f)+" – "+fmt(t):fmt(f)+" – "+fmt(t);
}
function plural(n,w){return n+" "+w+(n===1?"":"s");}

function nowCard(now,parent){
 var card=el("section",null,"cal-now",parent);card.setAttribute("aria-label","Where you are now");
 el("p","Where you are now","cal-now-kicker",card);
 var per=(DATA.periods||[]).find(function(p){return now>=day(p.from)&&now<=day(p.to);});
 if(per){
  var f=day(per.from),t=day(per.to),total=diff(f,t)+1,done=diff(f,now)+1,left=diff(now,t);
  el("h3",per.label,"cal-now-title",card);
  el("p",left===0?"Last day today":plural(left,"day")+" left · ends "+fmt(t),"cal-now-big",card);
  var bar=el("div",null,"cal-bar",card);bar.setAttribute("role","progressbar");
  bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax","100");
  var pct=Math.max(0,Math.min(100,Math.round(done/total*100)));
  bar.setAttribute("aria-valuenow",String(pct));bar.setAttribute("aria-label",per.label+" "+pct+"% done");
  el("i",null,null,bar).style.width=pct+"%";
  el("p",pct+"% done · "+per.next,"cal-now-note",card);
  return;
 }
 var first=day(DATA.periods&&DATA.periods[0]&&DATA.periods[0].from);
 if(first&&now<first){
  el("h3","Before the semester","cal-now-title",card);
  el("p",plural(diff(now,first),"day")+" until classes begin on "+fmt(first),"cal-now-big",card);
 }else{
  el("h3","Year "+DATA.year+" is over","cal-now-title",card);
  el("p","Dates for the next year will be added when KSLU announces them.","cal-now-note",card);
 }
}

function render(){
 host.textContent="";
 var now=today(),wrap=el("div",null,"cal",host);
 el("p","KSLU · "+DATA.year,"cal-kicker",wrap);
 nowCard(now,wrap);
 var list=el("ol",null,"cal-list",wrap);list.setAttribute("aria-label","Calendar dates");
 DATA.items.forEach(function(it){
  var f=day(it.from),t=day(it.to)||f,li=el("li",null,"cal-row cal-"+it.kind,list);
  var state=!f?"later":now>t?"past":now>=f?"now":"next";
  li.classList.add("is-"+state);
  el("span",when(it),"cal-when",li);
  var body=el("div",null,"cal-body",li);
  var h=el("strong",it.title,"cal-row-title",body);
  if(state==="now")el("span","Now","cal-tag",h);
  else if(state==="next"&&f){var d=diff(now,f);if(d<=60)el("span",d===1?"Tomorrow":"in "+plural(d,"day"),"cal-tag cal-tag-soon",h);}
  el("p",it.text,"cal-row-text",body);
 });
 el("p","From the "+DATA.source+". Your college sends the exact exam timetable when KSLU publishes it.","cal-foot",wrap);
}

render();
var router=root.LawAppCore&&root.LawAppCore.router;
if(router&&typeof router.subscribe==="function")router.subscribe(function(next){if(next==="calendar")render();});
root.LawCalendar={render:render};
})(window);
