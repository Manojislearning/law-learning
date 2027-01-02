/* Word Levels v106 (v108: Games opens straight into Legal Words; v107: now "Legal Words"; levels listed one below the other) — minimal, one word per screen. Levels of 8 words: learn (meaning + tap-to-open
   memory aids) → quick 8-question check → stars. Data: word-levels-data.js. Text-only rendering.
   Saves only level stars and seen words (law-learning-word-levels-v1). */
(function(root){
"use strict";
var doc=root.document,LEVELS=root.LAW_WORD_LEVELS;
var app=doc.querySelector("#words-view .word-v19"),chooser=doc.getElementById("w-chooser");
if(!app||!chooser||!Array.isArray(LEVELS)||!LEVELS.length)return;
var KEY="law-learning-word-levels-v1";

function el(tag,text,cls,parent){var n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);if(parent)parent.appendChild(n);return n;}
function btn(text,cls,parent,fn){var b=el("button",text,cls,parent);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function load(){try{var v=JSON.parse(root.localStorage.getItem(KEY)||"{}");return {stars:v&&typeof v.stars==="object"&&v.stars?v.stars:{},seen:v&&typeof v.seen==="object"&&v.seen?v.seen:{}};}catch(e){return {stars:{},seen:{}};}}
function save(){try{root.localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var store=load();
var AIDS=[["parts","🧩","Parts"],["hook","🔗","Hook"],["opp","↔️","Opposite"],["pair","👯","Don't mix up"],["ex","📝","Example"],["fact","💡","Fact"]];

/* Entry: placed just before Legal Words in the Games chooser. */
var entry=doc.createElement("button");entry.type="button";entry.className="w-level wl-entry";entry.setAttribute("data-wordlevels","1");
el("strong","Legal Words",undefined,entry);el("span","→",undefined,entry).setAttribute("aria-hidden","true");
var legalBtn=chooser.querySelector('[data-wlevel="legal"]');chooser.insertBefore(entry,legalBtn||chooser.firstChild);
/* v107: Legal Words is now this level list; the old Legal Words and Difficult Words entries leave the chooser.
   (The old word list still opens from syllabus, past-paper and subject links through window.openLawWord.) */
Array.prototype.forEach.call(chooser.querySelectorAll("[data-wlevel]"),function(b){b.remove();});

var box=el("section",undefined,"wl");box.hidden=true;box.setAttribute("aria-label","Legal Words");
app.insertBefore(box,chooser.nextSibling);

function open(){chooser.hidden=true;box.hidden=false;map();}
function close(){box.hidden=true;chooser.hidden=false;if(root.speechSynthesis)try{root.speechSynthesis.cancel();}catch(e){}}
entry.addEventListener("click",open);
/* v108: Games is Legal Words only. Other chooser entries are hidden, and the Games card opens the level list. */
chooser.classList.add("wl-only");
doc.addEventListener("click",function(e){if(e.target.closest('[data-open="words"]'))setTimeout(open,0);},true);
doc.addEventListener("click",function(e){
 if(!e.target.closest("#back-home")||location.hash!=="#words"||box.hidden)return;
 if(view.mode==="map"){close();return;} /* let the router go home */
 e.preventDefault();e.stopImmediatePropagation();map();
},true);
if(root.LawAppCore&&root.LawAppCore.router)root.LawAppCore.router.subscribe(function(r){if(r!=="words")close();});

var view={mode:"map",level:null,pos:0,quiz:[],right:0};
function focusFirst(){var h=box.querySelector("h2,h3");if(h){h.tabIndex=-1;try{h.focus({preventScroll:true});}catch(e){}}root.scrollTo&&root.scrollTo(0,0);}
function starsText(n){return n?"★".repeat(n)+"☆".repeat(3-n):"";}

function map(){
 view.mode="map";box.replaceChildren();
 btn("← Games","w-change-level",box,close);
 el("h2","Legal Words","wl-title",box);
 var done=LEVELS.filter(function(l){return store.stars[l.id];}).length;
 el("p",done+" / "+LEVELS.length+" levels done","wl-sub",box);
 var list=el("div",undefined,"wl-list",box),lastGroup=null;
 LEVELS.forEach(function(l,i){
  var group=l.basic?"Basic words":"Subject words";
  if(group!==lastGroup){el("h3",group,"wl-group",list);lastGroup=group;}
  var b=btn("","wl-tile"+(store.stars[l.id]?" is-done":""),list,function(){learn(l,0);});
  el("span",l.e,"wl-tile-e",b).setAttribute("aria-hidden","true");
  var mid=el("span",undefined,"wl-tile-mid",b);
  el("span","Level "+(i+1),"wl-tile-n",mid);
  el("strong",l.title,"wl-tile-t",mid);
  el("span",starsText(store.stars[l.id])||"→","wl-tile-s",b);
  b.setAttribute("aria-label","Level "+(i+1)+": "+l.title+(store.stars[l.id]?", "+store.stars[l.id]+" stars":""));
 });
 focusFirst();
}

function bar(parent,now,total){var b=el("div",undefined,"wl-bar",parent);b.setAttribute("role","progressbar");b.setAttribute("aria-valuemin","0");b.setAttribute("aria-valuemax",String(total));b.setAttribute("aria-valuenow",String(now));el("span",undefined,undefined,b).style.width=Math.round(now/total*100)+"%";}
function header(label,now,total){
 box.replaceChildren();
 var top=el("div",undefined,"wl-top",box);
 btn("← Levels","w-change-level",top,map);
 el("span",label,"wl-count",top);
 bar(box,now,total);
}
function say(text){try{if(!root.speechSynthesis)return;root.speechSynthesis.cancel();var u=new root.SpeechSynthesisUtterance(text);u.lang="en-IN";u.rate=.9;root.speechSynthesis.speak(u);}catch(e){}}

function learn(level,pos){
 view.mode="learn";view.level=level;view.pos=pos;
 var w=level.words[pos];store.seen[level.id+":"+w.w]=1;save();
 header(level.title+" · "+(pos+1)+"/"+level.words.length,pos+1,level.words.length);
 var card=el("article",undefined,"wl-card",box);
 el("div",w.e,"wl-emoji",card).setAttribute("aria-hidden","true");
 var row=el("div",undefined,"wl-wordrow",card);
 el("h2",w.w,"wl-word",row);
 var sp=btn("🔊","wl-say",row,function(){say(w.w);});sp.setAttribute("aria-label","Say "+w.w);
 el("p",w.m,"wl-meaning",card);
 var chips=el("div",undefined,"wl-chips",card);chips.setAttribute("role","group");chips.setAttribute("aria-label","Ways to remember");
 var out=el("p","","wl-aid",card);out.hidden=true;out.setAttribute("aria-live","polite");
 AIDS.forEach(function(a){
  if(!w[a[0]])return;
  var c=btn(a[1]+" "+a[2],"wl-chip",chips,function(){
   chips.querySelectorAll(".wl-chip").forEach(function(x){x.classList.remove("is-on");x.setAttribute("aria-pressed","false");});
   c.classList.add("is-on");c.setAttribute("aria-pressed","true");
   out.hidden=false;out.textContent=w[a[0]];
  });
  c.setAttribute("aria-pressed","false");
 });
 var nav=el("div",undefined,"wl-nav",box);
 btn("←","wl-prev",nav,function(){if(pos>0)learn(level,pos-1);}).disabled=pos===0;
 btn(pos+1<level.words.length?"Next →":"Quick check →","wl-next",nav,function(){if(pos+1<level.words.length)learn(level,pos+1);else quizStart(level);});
 focusFirst();
}

function quizStart(level){
 var qs=shuffle(level.words).map(function(w,i){
  var others=shuffle(level.words.filter(function(x){return x!==w;})).slice(0,2);
  var type=i%2===0?"meaning":"word";
  return {w:w,type:type,options:shuffle([w].concat(others))};
 });
 view.mode="quiz";view.quiz=qs;view.pos=0;view.right=0;ask();
}
function ask(){
 var level=view.level,q=view.quiz[view.pos],n=view.quiz.length;
 header("Check · "+(view.pos+1)+"/"+n,view.pos,n);
 var card=el("article",undefined,"wl-card wl-q",box);
 if(q.type==="meaning"){el("div",q.w.e,"wl-emoji",card).setAttribute("aria-hidden","true");el("h2",q.w.w,"wl-word",card);el("p","means…","wl-sub",card);}
 else{el("h2",q.w.m,"wl-qtext",card);el("p","Which word?","wl-sub",card);}
 var opts=el("div",undefined,"wl-opts",box),fb=el("p","","wl-fb",box);fb.setAttribute("role","status");
 var next=null;
 q.options.forEach(function(o){
  var b=btn(q.type==="meaning"?o.m:o.w,"wl-opt",opts,function(){
   if(next)return;
   var ok=o===q.w;if(ok)view.right++;
   opts.querySelectorAll(".wl-opt").forEach(function(x){x.disabled=true;});
   b.classList.add(ok?"is-right":"is-wrong");
   if(!ok){Array.prototype.forEach.call(opts.children,function(x,k){if(q.options[k]===q.w)x.classList.add("is-right");});}
   fb.textContent=ok?"✓ Right":"✗ "+q.w.w+" = "+q.w.m;
   next=btn(view.pos+1<n?"Next →":"See result →","wl-next",box,function(){view.pos++;if(view.pos<n)ask();else result();});
   next.focus();
  });
 });
 focusFirst();
}
function result(){
 var level=view.level,n=view.quiz.length,r=view.right;
 var s=r>=n-1?3:r>=Math.ceil(n*0.6)?2:1;
 var first=!store.stars[level.id];
 if(!store.stars[level.id]||s>store.stars[level.id])store.stars[level.id]=s;save();
 if(first&&root.LawPoints)try{root.LawPoints.award("wordlevel:"+level.id,20);}catch(e){}
 view.mode="result";header(level.title,n,n);
 var card=el("article",undefined,"wl-card wl-result",box);
 el("div",starsText(s),"wl-stars",card).setAttribute("aria-label",s+" of 3 stars");
 el("h2",r+" / "+n,"wl-word",card);
 el("p",s===3?"Level cleared!":s===2?"Good — one more try for 3 stars.":"Learn it once more, then check again.","wl-sub",card);
 var nav=el("div",undefined,"wl-nav wl-nav-col",box);
 var idx=LEVELS.indexOf(level);
 if(idx+1<LEVELS.length)btn("Next level →","wl-next",nav,function(){learn(LEVELS[idx+1],0);});
 btn("Learn again","wl-prev",nav,function(){learn(level,0);});
 btn("Check again","wl-prev",nav,function(){quizStart(level);});
 focusFirst();
}

/* Deep link: #wordlevels or #legalwords opens the level list. */
function deep(){if(location.hash!=="#wordlevels"&&location.hash!=="#legalwords")return;if(root.LawAppCore&&root.LawAppCore.router){root.LawAppCore.router.navigate("words");}open();}
if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",deep);else deep();

var css=doc.createElement("style");
css.textContent="#w-chooser.wl-only>*:not(.wl-entry){display:none!important}.wl-entry{position:relative}.wl-entry small{font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--muted,#5b6472);margin-left:8px}"+
".wl{max-width:560px;margin:0 auto}.wl-title{margin:12px 0 2px;font-size:1.5rem}.wl-sub{color:var(--muted,#5b6472);margin:4px 0 12px;font-size:.92rem}"+
".wl-list{display:flex;flex-direction:column;gap:9px}.wl-group{font-size:.78rem;font-weight:850;text-transform:uppercase;letter-spacing:.07em;color:var(--muted,#5b6472);margin:14px 2px 2px}.wl-tile{display:flex;align-items:center;gap:14px;text-align:left;padding:12px 16px;border:1px solid var(--line,#e2ddd2);border-radius:16px;background:#fff;min-height:68px;font:inherit;color:inherit;cursor:pointer;width:100%}.wl-tile-mid{display:flex;flex-direction:column;flex:1;min-width:0}.wl-tile.is-done{border-color:#c9b77e;background:#fffaf0}.wl-tile-e{font-size:1.6rem;flex:0 0 auto}.wl-tile-n{font-size:.72rem;font-weight:800;color:var(--muted,#5b6472);text-transform:uppercase;letter-spacing:.05em}.wl-tile-t{font-size:1rem;line-height:1.25}.wl-tile-s{font-size:.9rem;color:#8a6d1f;flex:0 0 auto}"+
".wl-top{display:flex;align-items:center;justify-content:space-between;gap:10px}.wl-count{font-size:.82rem;font-weight:750;color:var(--muted,#5b6472);text-align:right}.wl-bar{height:6px;border-radius:9px;background:#e9e4d8;margin:10px 0 14px;overflow:hidden}.wl-bar span{display:block;height:100%;background:#1b2a47;border-radius:9px;transition:width .25s}"+
".wl-card{background:#fff;border:1px solid var(--line,#e2ddd2);border-radius:20px;padding:22px 18px;text-align:center}.wl-emoji{font-size:2.6rem;line-height:1.1}.wl-wordrow{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}.wl-word{font-size:2rem;margin:8px 0 4px;line-height:1.15;overflow-wrap:anywhere}.wl-say{border:0;background:#f1eee6;border-radius:50%;width:44px;height:44px;font-size:1.1rem;cursor:pointer}.wl-meaning{font-size:1.15rem;line-height:1.5;margin:6px 0 14px}"+
".wl-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.wl-chip{border:1px solid var(--line,#e2ddd2);background:#faf8f3;border-radius:999px;padding:9px 13px;min-height:44px;font:inherit;font-size:.86rem;font-weight:700;color:inherit;cursor:pointer}.wl-chip.is-on{background:#1b2a47;color:#fff;border-color:#1b2a47}.wl-aid{margin:14px 0 0;background:#f6f3ea;border-radius:14px;padding:12px 14px;font-size:1rem;line-height:1.5;text-align:left}"+
".wl-nav{display:flex;gap:10px;margin:14px 0}.wl-nav-col{flex-direction:column}.wl-prev,.wl-next{min-height:50px;border-radius:14px;font:inherit;font-weight:800;font-size:1rem;cursor:pointer}.wl-prev{flex:0 0 64px;background:#fff;border:1px solid var(--line,#e2ddd2);color:inherit}.wl-nav-col .wl-prev{flex:auto}.wl-prev:disabled{opacity:.35}.wl-next{flex:1;background:#1b2a47;color:#fff;border:0;width:100%;margin-top:4px}"+
".wl-qtext{font-size:1.3rem;line-height:1.4;margin:6px 0}.wl-opts{display:grid;gap:9px;margin-top:12px}.wl-opt{text-align:left;padding:14px;border:1px solid var(--line,#e2ddd2);border-radius:14px;background:#fff;min-height:52px;font:inherit;font-size:1rem;line-height:1.4;color:inherit;cursor:pointer}.wl-opt.is-right{border:2px solid #1f7a3d;background:#eef8f1}.wl-opt.is-wrong{border:2px solid #b3261e;background:#fdf0ef}.wl-fb{min-height:1.4em;font-weight:750;margin:10px 0 0}"+
".wl-stars{font-size:2.4rem;color:#c99a1d;letter-spacing:4px}"+
".wl button:focus-visible{outline:3px solid #7691b3;outline-offset:2px}";
doc.head.appendChild(css);
})(window);
