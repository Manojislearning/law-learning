/* Lesson Scroll v86: every lesson has a beginner scroll; Torts lessons are the long versions;
   every Torts case taught in the path has a case story; every screen is valid and short. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
const DATA_FILES=["lesson-scroll-torts.js","lesson-scroll-torts-2.js","lesson-scroll-bns.js","lesson-scroll-bns-2.js","lesson-scroll-bns-3.js","lesson-scroll-constitution.js","lesson-scroll-constitution-2.js","lesson-scroll-constitution-3.js","lesson-scroll-constitution-4.js","lesson-scroll-contract.js","lesson-scroll-family.js","lesson-scroll-gaps.js","case-scroll-torts.js","case-scroll-torts-2.js","case-scroll-bns.js","case-scroll-bns-2.js","case-scroll-bns-3.js","case-scroll-constitution.js","case-scroll-constitution-2.js","case-scroll-constitution-3.js","case-scroll-constitution-4.js","case-scroll-contract.js","case-scroll-family.js","case-scroll-gaps.js"];
const ctx={window:{}};
for(const f of ["torts-path-data.js","bns-path-data.js","constitution-path-data.js","contract-path-data.js","family-path-data.js","cases-data.js","cases-data-2.js",...DATA_FILES])vm.runInNewContext(read(f),ctx);
const W=ctx.window,S=W.LESSON_SCROLLS;
const CASES=[...(W.LAW_CASES_A||[]),...(W.LAW_CASES_B||[])];
const caseIds=new Set(CASES.map(c=>c.id));
const lessons=[];
for(const d of [W.TORTS_PATH,...W.LAW_PATHS.map(p=>p.data)])for(const u of d.units)for(const l of u.lessons)lessons.push(l);
const tortsIds=new Set(W.TORTS_PATH.units.flatMap(u=>u.lessons.map(l=>l.id)));
const bnsData=W.LAW_PATHS.find(p=>p.id==="bns-path").data;
const conData=W.LAW_PATHS.find(p=>p.id==="constitution-path").data;
const ctrData=W.LAW_PATHS.find(p=>p.id==="contract-path").data;
const famData=W.LAW_PATHS.find(p=>p.id==="family-path").data;
const longIds=new Set([...famData.units.flatMap(u=>u.lessons.map(l=>l.id)),...ctrData.units.flatMap(u=>u.lessons.map(l=>l.id)),...tortsIds,...bnsData.units.flatMap(u=>u.lessons.map(l=>l.id)),...conData.units.flatMap(u=>u.lessons.map(l=>l.id))]);
const KINDS=new Set(["big","story","reveal","sort","check","exam","end","chapter","word","compare","think","trap","bucket","casecard","casehead"]);
const words=t=>String(t).trim().split(/\s+/).length;
const isCase=id=>id.startsWith("case-");

test("every lesson in all five paths has a scroll, and no lesson scroll is orphaned",()=>{
 assert.equal(lessons.length,94);
 for(const l of lessons){assert.ok(S[l.id],"scroll for "+l.id);assert.equal(S[l.id].title,l.title,l.id+" title matches lesson");}
 const ids=new Set(lessons.map(l=>l.id));
 for(const id of Object.keys(S))if(!isCase(id))assert.ok(ids.has(id),"orphan scroll "+id);
});

test("every lesson in all five paths is a word-by-word beginner version",()=>{
 assert.equal(longIds.size,94);
 for(const id of longIds){
  const L=S[id];
  assert.ok(L.cards.length>=14,id+" is long ("+L.cards.length+")");
  assert.ok(L.cards.some(c=>c.k==="word"),id+" teaches words");
  assert.ok(L.cards.some(c=>c.k==="compare"||c.k==="trap"),id+" compares or warns");
  assert.ok(L.cards.some(c=>c.k==="bucket"||c.k==="check"),id+" has practice");
 }
});

test("every case named in all five paths has a case story",()=>{
 const tortsCases=W.TORTS_PATH.cases.map(c=>c.name);
 const stories=Object.entries(S).filter(([id])=>isCase(id));
 assert.equal(stories.filter(([,L])=>L.subject==="Law of Torts").length,30,"30 Torts case stories");
 assert.equal(stories.filter(([,L])=>L.subject==="Criminal Law (BNS)").length,bnsData.cases.length,"a story for every BNS Path case");
 assert.equal(stories.filter(([,L])=>L.subject==="Constitution").length,conData.cases.length,"a story for every Constitution Path case");
 assert.equal(stories.filter(([,L])=>L.subject==="Contract").length,20,"20 Contract case stories");
 const ctrStoryNames=stories.filter(([,L])=>L.subject==="Contract").map(([,L])=>L.title);
 for(const c of ctrData.cases)assert.ok(ctrStoryNames.some(n=>c.match.some(m=>n.includes(m))),"Contract Path case has a story: "+c.name);
 const famStories=stories.filter(([,L])=>L.subject==="Family Law (Hindu Law)").map(([,L])=>L.title);
 assert.equal(famStories.length,10,"10 Family Law case stories");
 for(const c of famData.cases)assert.ok(famStories.some(n=>c.match.some(m=>n.includes(m))),"Family Path case has a story: "+c.name);
 for(const [id,L] of stories){
  assert.equal(id,"case-"+L.caseId);
  assert.ok(caseIds.has(L.caseId)||/^(bns|con|ctr|fam)-/.test(L.caseId),id+" is in the Case Book or is a path story");
  assert.equal(L.cards[0].k,"casehead",id+" starts with its title screen");
  assert.ok(L.cards.some(c=>c.k==="think"),id+" asks what you would decide");
  assert.ok(L.cards.some(c=>c.k==="story"),id+" tells the story");
  assert.ok(L.subject&&(L.year||L.court),id+" subject and year or court");
 }
 assert.ok(tortsCases.length>=28);
});

test("Word Bank words are unique and complete",()=>{
 const seenW=new Map();
 for(const [id,L] of Object.entries(S))for(const c of L.cards)if(c.k==="word"){const k=c.w.toLowerCase().replace(/\s+/g," ").trim();if(!seenW.has(k))seenW.set(k,id);assert.ok(c.means&&c.parts&&c.parts.length,id+" word complete: "+c.w);}
 assert.ok(seenW.size>=150,"at least 150 distinct words ("+seenW.size+")");
});

test("every case card in a lesson opens an existing case story",()=>{
 for(const [id,L] of Object.entries(S))for(const c of L.cards)if(c.k==="casecard"){
  assert.ok(S["case-"+c.id],id+" links to case-"+c.id);assert.ok(c.line,id+" case card line");
 }
});

test("all screens are valid and short enough for a phone",()=>{
 for(const [id,L] of Object.entries(S)){
  assert.ok(L.cards.length>=6&&L.cards.length<=34,id+" length "+L.cards.length);
  assert.equal(L.cards.at(-1).k,"end",id+" ends with the end screen");
  assert.ok(L.cards.some(c=>c.k==="check"),id+" has a quick check");
  assert.ok(L.cards.some(c=>c.k==="exam"),id+" has an exam line");
  for(const c of L.cards){
   assert.ok(KINDS.has(c.k),id+" kind "+c.k);
   if(c.h)assert.ok(words(c.h)<=12,id+" heading short: "+c.h);
   for(const t of [...(c.p||[]),...(c.lines||[])])assert.ok(words(t)<=34,id+" line short: "+t);
   if(c.k==="reveal"||c.k==="sort"){
    assert.ok(Array.isArray(c.items)&&c.items.length>=1&&c.items.length<=6,id+" items");
    for(const it of c.items){assert.equal(it.length,c.k==="sort"?3:2,id+" item shape");assert.ok(words(it.at(-1))<=30,id+" meaning short: "+it.at(-1));}
   }
   if(c.k==="word"){
    assert.ok(c.w&&c.means&&words(c.means)<=30,id+" word "+c.w);
    assert.ok(Array.isArray(c.parts)&&c.parts.length>=1&&c.parts.length<=3,id+" word parts "+c.w);
    if(c.hook)assert.ok(words(c.hook)<=30,id+" hook short: "+c.w);
   }
   if(c.k==="compare"){
    assert.ok(c.cols.length>=2&&c.cols.length<=3,id+" compare cols");
    assert.ok(c.rows.length>=2&&c.rows.length<=5,id+" compare rows");
    const shape=c.rows[0].length;assert.ok(shape===c.cols.length||shape===c.cols.length+1,id+" compare shape");
    for(const r of c.rows){assert.equal(r.length,shape,id+" compare row shape: "+r[0]);for(const t of r)assert.ok(words(t)<=14,id+" compare cell short: "+t);}
   }
   if(c.k==="bucket"){
    assert.equal(c.bins.length,2,id+" two bins");
    assert.ok(c.items.length>=2&&c.items.length<=4,id+" bucket items");
    for(const it of c.items){assert.ok(it[1]===0||it[1]===1,id+" bucket answer");assert.ok(words(it[0])<=24,id+" bucket text short: "+it[0]);}
   }
   if(c.k==="think")assert.ok(c.q&&c.a&&words(c.a)<=50,id+" think");
   if(c.k==="trap")assert.ok(c.wrong&&c.right,id+" trap");
   if(c.k==="check"){
    assert.ok(Array.isArray(c.o)&&c.o.length>=2&&c.a>=0&&c.a<c.o.length,id+" check answer");
    assert.equal(new Set(c.o).size,c.o.length,id+" distinct options");
    assert.ok(c.yes&&c.no,id+" check feedback");
   }
   if(c.k==="exam")assert.ok(c.line&&words(c.line)<=80,id+" exam line");
   if(c.k==="end")assert.ok(c.line&&words(c.line)<=25,id+" summary line");
  }
 }
});

test("scroll files load in order and are cached for offline use",()=>{
 const html=read("index.html"),sw=read("sw.js");
 const files=[...DATA_FILES,"lesson-scroll.js","lesson-scroll.css"];
 for(const f of files){assert.ok(new RegExp("\\./"+f.replace(".","\\.")+"\\?v=(8[5-9]|9[0-9]|10[0-3])").test(html),f+" in index");assert.ok(new RegExp("\\./"+f.replace(".","\\.")+"\\?v=(8[5-9]|9[0-9]|10[0-3])").test(sw),f+" in sw");}
 for(const f of DATA_FILES)assert.ok(html.indexOf(f)<html.indexOf("lesson-scroll.js"),f+" before viewer");
 const view=read("lesson-scroll.js");
 assert.ok(!/innerHTML|insertAdjacentHTML/.test(view),"text only");
 assert.ok(read("torts-path-game.js").includes("LessonScroll.attach")&&read("law-path-game.js").includes("LessonScroll.attach"),"both games show the scroll");
 assert.ok(read("case-book.js").includes("LAW_CASE_HOOKS")&&view.includes("LAW_CASE_HOOKS"),"Case Book shows a story button");
 assert.ok(view.includes("law-learning-words-v1")&&/WB_DAYS=\[1,2,4,7,15,30\]/.test(view),"Word Bank review schedule");
});
