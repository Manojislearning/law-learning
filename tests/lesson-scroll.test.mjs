/* Lesson Scroll v85: every lesson in every path has a short, valid beginner scroll. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
const ctx={window:{}};
for(const f of ["torts-path-data.js","bns-path-data.js","constitution-path-data.js","contract-path-data.js","family-path-data.js",
 "lesson-scroll-data.js","lesson-scroll-torts.js","lesson-scroll-crime-constitution.js","lesson-scroll-contract-family.js"])vm.runInNewContext(read(f),ctx);
const W=ctx.window,S=W.LESSON_SCROLLS;
const lessons=[];
for(const d of [W.TORTS_PATH,...W.LAW_PATHS.map(p=>p.data)])for(const u of d.units)for(const l of u.lessons)lessons.push(l);
const KINDS=new Set(["big","story","reveal","sort","check","exam","end"]);
const words=t=>String(t).trim().split(/\s+/).length;

test("every lesson in all five paths has a scroll, and no scroll is orphaned",()=>{
 assert.equal(lessons.length,46);
 for(const l of lessons){assert.ok(S[l.id],"scroll for "+l.id);assert.equal(S[l.id].title,l.title,l.id+" title matches lesson");}
 const ids=new Set(lessons.map(l=>l.id));
 for(const id of Object.keys(S))assert.ok(ids.has(id),"orphan scroll "+id);
});

test("scroll cards are valid, short and beginner sized",()=>{
 for(const [id,L] of Object.entries(S)){
  assert.ok(L.cards.length>=6&&L.cards.length<=14,id+" length");
  assert.equal(L.cards.at(-1).k,"end",id+" ends with the quiz button");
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
   if(c.k==="check"){
    assert.ok(Array.isArray(c.o)&&c.o.length>=2&&c.a>=0&&c.a<c.o.length,id+" check answer");
    assert.equal(new Set(c.o).size,c.o.length,id+" distinct options");
    assert.ok(c.yes&&c.no,id+" check feedback");
   }
   if(c.k==="exam")assert.ok(c.line&&words(c.line)<=75,id+" exam line");
   if(c.k==="end")assert.ok(c.line&&words(c.line)<=25,id+" summary line");
  }
 }
});

test("scroll files load in order and are cached for offline use",()=>{
 const html=read("index.html"),sw=read("sw.js");
 const files=["lesson-scroll-data.js","lesson-scroll-torts.js","lesson-scroll-crime-constitution.js","lesson-scroll-contract-family.js","lesson-scroll.js","lesson-scroll.css"];
 for(const f of files){assert.ok(html.includes("./"+f+"?v=85"),f+" in index");assert.ok(sw.includes("./"+f+"?v=85"),f+" in sw");}
 for(const f of files.slice(0,4))assert.ok(html.indexOf(f)<html.indexOf("lesson-scroll.js"),f+" before viewer");
 for(const f of ["bns-path-data.js","torts-path-data.js"])assert.ok(html.indexOf(f)<html.indexOf("law-path-game.js"));
 const view=read("lesson-scroll.js");
 assert.ok(!/innerHTML|insertAdjacentHTML/.test(view),"text only");
 assert.ok(read("torts-path-game.js").includes("LessonScroll.attach")&&read("law-path-game.js").includes("LessonScroll.attach"),"both games show the scroll");
});
