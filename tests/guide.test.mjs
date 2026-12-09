import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
const ctx={window:{}};vm.runInNewContext(read("guide-data.js"),ctx);
const G=ctx.window.LAW_GUIDE,S=ctx.window.LESSON_SCROLLS;
const KINDS=new Set(["big","story","reveal","sort","check","exam","end","chapter","word","compare","trap","think"]);
const words=t=>String(t).trim().split(/\s+/).length;

test("Law Guide has four long parts, each with its own scroll",()=>{
 assert.equal(G.list.map(u=>u.id).join(),"guide-degrees,guide-terms,guide-lawyers,guide-judges");
 for(const u of G.list){
  for(const f of ["tag","title","summary"])assert.ok(u[f],u.id+" "+f);
  const L=S[u.id];assert.ok(L&&L.title===u.title,u.id+" scroll");
  assert.ok(L.cards.length>=24,u.id+" is long: "+L.cards.length);
  assert.ok(L.cards.filter(c=>c.k==="check").length>=2,u.id+" has two checks");
  assert.ok(L.cards.some(c=>c.k==="word")&&L.cards.some(c=>c.k==="trap"||c.k==="compare"),u.id+" teaches words and comparisons");
 }
 assert.equal(Object.keys(S).length,4,"no stray scrolls");
});

test("every screen is short and simple enough for a phone",()=>{
 for(const [id,L] of Object.entries(S)){
  assert.ok(L.cards.length<=40,id+" length");
  assert.equal(L.cards.at(-1).k,"end",id+" ends");
  assert.ok(L.cards.some(c=>c.k==="exam"),id+" exam line");
  for(const c of L.cards){
   assert.ok(KINDS.has(c.k),id+" kind "+c.k);
   if(c.h)assert.ok(words(c.h)<=12,id+" heading: "+c.h);
   for(const t of [...(Array.isArray(c.p)?c.p:[]),...(c.lines||[])])assert.ok(words(t)<=34,id+" line: "+t);
   if(c.items){assert.ok(c.items.length>=1&&c.items.length<=6,id+" items");for(const it of c.items){assert.equal(it.length,c.k==="sort"?3:2,id+" item shape "+it[0]);assert.ok(words(it.at(-1))<=30,id+" item: "+it.at(-1));}}
   if(c.k==="word")assert.ok(c.w&&c.means&&words(c.means)<=30&&c.parts.length>=1&&c.parts.length<=3,id+" word "+c.w);
   if(c.k==="compare")for(const r of c.rows)assert.ok(r.length===c.cols.length||r.length===c.cols.length+1||(c.cols[0]===""&&r.length===c.cols.length),id+" compare row "+r[0]);
   if(c.k==="trap")assert.ok(c.wrong&&c.right,id+" trap");
   if(c.k==="check")assert.ok(Array.isArray(c.o)&&c.o[c.a]&&c.yes&&c.no,id+" check");
   assert.doesNotMatch(JSON.stringify(c),/<[a-z]/i,id+" plain text");
  }
 }
});

test("key facts match the checked sources",()=>{
 const t=read("guide-data.js");
 for(const re of [/34 judges in all/,/Judges retire at 65/,/High Court judges retire at 62/,/Dharwad and Kalaburagi/,/62 judges sanctioned/,
  /AIBE will be held twice a year/,/Final-semester students may sit/,/stopped the points-and-interview system/,/Section 16 of the Advocates Act/,
  /four years/,/ten years as an AOR/,/From 1 April 2027/,/at least one year of actual practice/,/1 year academy training and 1 year law clerkship/,
  /removed Metropolitan Magistrates and Assistant Sessions Judges/,/up to 3 years and a fine up to ₹50,000/,/up to 1 year and a fine up to ₹10,000/,
  /Article 124/,/Article 217/,/Article 233/,/Article 76/,/Article 165/,/45% marks, or 40% for SC and ST/])assert.match(t,re);
});

test("Law Guide is wired into the app",()=>{
 const html=read("index.html"),sw=read("sw.js");
 for(const f of ["./guide-data.js?v=91","./guide-view.js?v=91","./scroll-list.js?v=91"])assert.ok(sw.includes(f)&&html.includes(f.slice(2)),f);
 assert.ok(html.indexOf("guide-data.js")<html.indexOf("lesson-scroll.js?"),"guide scrolls load before the scroll engine");
 assert.ok(html.indexOf("scroll-list.js")<html.indexOf("guide-view.js")&&html.indexOf("scroll-list.js")<html.indexOf("updates-view.js"));
 assert.ok(html.includes('data-open="guide"')&&html.includes('id="guide-view"'));
 assert.ok(read("app-core.js").includes('guide:["Degrees · Lawyers · Judges","Law Guide"]'));
 for(const f of ["guide-view.js","scroll-list.js"])assert.doesNotMatch(read(f),/innerHTML/);
});
