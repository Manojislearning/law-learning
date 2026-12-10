import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
const ctx={window:{}};vm.runInNewContext(read("updates-data.js"),ctx);
const U=ctx.window.LAW_UPDATES,S=ctx.window.LESSON_SCROLLS;
const KINDS=new Set(["big","story","reveal","sort","check","exam","end","word"]);
const words=t=>String(t).trim().split(/\s+/).length;

test("every update has a brief summary, a source and its own scroll",()=>{
 assert.equal(U.list.map(u=>u.id).join(),"upd-calendar,upd-circular,upd-amend-2022,upd-rules","only KSLU calendar, circular, amendments and rules");
 const ids=new Set();
 for(const u of U.list){
  assert.ok(!ids.has(u.id),"unique "+u.id);ids.add(u.id);
  assert.match(u.id,/^upd-/);
  for(const f of ["tag","when","title","summary","source"])assert.ok(u[f]&&String(u[f]).trim(),u.id+" "+f);
  assert.ok(words(u.summary)<=40,u.id+" summary is brief");
  assert.ok(S[u.id]&&S[u.id].title===u.title,u.id+" scroll with the same title");
 }
 assert.deepEqual(Object.keys(S).sort(),[...ids].sort(),"no stray update scrolls");
});

test("update scrolls are short, simple and valid",()=>{
 for(const [id,L] of Object.entries(S)){
  assert.ok(L.cards.length>=6&&L.cards.length<=20,id+" length");
  assert.equal(L.cards.at(-1).k,"end",id+" ends");
  assert.ok(L.cards.some(c=>c.k==="check")&&L.cards.some(c=>c.k==="exam"),id+" check and exam");
  for(const c of L.cards){
   assert.ok(KINDS.has(c.k),id+" kind "+c.k);
   if(c.h)assert.ok(words(c.h)<=12,id+" heading: "+c.h);
   for(const t of [...(c.p||[]),...(c.lines||[])])assert.ok(words(t)<=34,id+" line: "+t);
   if(c.items){assert.ok(c.items.length>=1&&c.items.length<=6,id+" items");for(const it of c.items){assert.equal(it.length,c.k==="sort"?3:2,id+" item shape");assert.ok(words(it.at(-1))<=30,id+" item: "+it.at(-1));}}
   if(c.k==="check"){assert.ok(Array.isArray(c.o)&&c.o[c.a]&&c.yes&&c.no,id+" check");}
   assert.doesNotMatch(JSON.stringify(c),/<[a-z]/i,id+" plain text");
  }
 }
});

test("key facts in the updates match the source documents",()=>{
 const t=read("updates-data.js");
 assert.match(t,/12 Mar 2026/);assert.match(t,/21 November 2025, 29 central labour laws/);
 assert.match(t,/15 exercises, 45 marks/);assert.match(t,/10 marks/);
 assert.match(t,/At least 12 weeks in the whole course/);assert.match(t,/two more consecutive attempts/);
 assert.match(t,/70% and above","First Class with Distinction/);
 assert.match(t,/Between 29 Jan and 14 Mar 2027/);
});

test("new offer and acceptance cases are in the Case Book",()=>{
 const c={window:{}};for(const f of ["cases-data.js","cases-data-2.js"])vm.runInNewContext(read(f),c);
 const names=c.window.LAW_CASES_A.concat(c.window.LAW_CASES_B).map(x=>x.name);
 for(const n of ["Harvey v Facey","Hyde v Wrench","Adams v Lindsell","Powell v Lee","Brogden v Metropolitan Railway Co","Ramsgate Victoria Hotel Co v Montefiore","Dickinson v Dodds","Byrne v Van Tienhoven","Errington v Errington and Woods","Rose and Frank Co v J.R. Crompton & Bros","Harris v Nickerson","Payne v Cave","Warlow v Harrison","Carlill v Carbolic Smoke Ball Co","Lalman Shukla v Gauri Dutt","Felthouse v Bindley","Balfour v Balfour","Pharmaceutical Society v Boots","Bhagwandas Goverdhandas Kedia v Girdharilal Parshottamdas"])
  assert.ok(names.includes(n),n);
});

test("Updates is wired into the app",()=>{
 const html=read("index.html"),sw=read("sw.js");
 for(const f of ["./updates-data.js?v=95","./updates-view.js?v=91","./updates.css?v=88"])assert.ok(sw.includes(f)&&html.includes(f.slice(2)),f);
 assert.ok(html.indexOf("updates-data.js")<html.indexOf("lesson-scroll.js?"),"update scrolls load before the scroll engine");
 assert.ok(html.includes('data-open="updates"')&&html.includes('id="updates-view"'));
 assert.ok(read("app-core.js").includes('updates:["KSLU · Rules and circulars","Updates & Rules"]'));
 assert.doesNotMatch(read("updates-view.js"),/innerHTML/);
});
