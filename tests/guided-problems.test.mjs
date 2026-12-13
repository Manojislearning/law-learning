import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx={window:{}};
vm.runInNewContext(fs.readFileSync("guided-problems-data.js","utf8"),ctx);
for(const f of fs.readdirSync(".").filter(f=>/^lesson-scroll-(contract|constitution).*\.js$/.test(f)))vm.runInNewContext(fs.readFileSync(f,"utf8"),ctx);
const G=ctx.window.LawGuidedProblems,S=ctx.window.LESSON_SCROLLS;
const analysis=(()=>{const s=fs.readFileSync("kslu-paper-analysis.js","utf8");return JSON.parse(s.slice(s.indexOf("{"),s.lastIndexOf("}")+1));})();
const words=s=>String(s).trim().split(/\s+/).length;

test("Guided problems cover every Constitution and Contract repeat problem",()=>{
 assert.equal(G.constitution.length,analysis.problems.constitution.length);
 assert.equal(G.contract.length,analysis.problems.contract.length);
});

test("each guided problem is complete, short and points to a real scroll screen",()=>{
 const ids=new Set();
 for(const subject of ["constitution","contract"])for(const q of G[subject]){
  assert.ok(!ids.has(q.id),q.id);ids.add(q.id);
  assert.ok(q.unit>=1&&q.unit<=5,q.id);
  assert.ok(q.facts&&words(q.facts)<=70,q.id+" facts");
  assert.ok(q.ask&&words(q.ask)<=20,q.id+" ask");
  assert.equal(q.units.length,3,q.id);assert.ok(q.unitA>=0&&q.unitA<3,q.id);
  assert.equal(q.turn.o.length,3,q.id);assert.ok(q.turn.a>=0&&q.turn.a<3,q.id);
  assert.equal(q.remember.length,3,q.id);
  for(const r of q.remember)assert.ok(r[0]&&r[1]&&words(r[1])<=40,q.id+" remember");
  for(const k of ["issue","rule","application","conclusion"])assert.ok(q.answer[k]&&words(q.answer[k])<=70,q.id+" "+k);
  assert.ok(q.check.length>=3&&q.check.length<=4,q.id);
  assert.ok(Array.isArray(q.sessions)&&q.sessions.length>=1,q.id);
  const L=S[q.scroll.id];assert.ok(L,q.id+" scroll "+q.scroll.id);
  assert.ok(L.cards.some(c=>c.id===q.scroll.find||c.h===q.scroll.find||c.w===q.scroll.find||JSON.stringify(c).includes(q.scroll.find)),q.id+" find "+q.scroll.find);
 }
});

test("paper dates match the KSLU paper analysis",()=>{
 for(const subject of ["constitution","contract"]){
  const real=analysis.problems[subject].map(p=>p.sessions.join(",")).sort();
  const mine=G[subject].map(q=>q.sessions.join(",")).sort();
  assert.equal(mine.join("|"),real.join("|"),subject);
 }
});

test("guided data loads before the practice view and is cached",()=>{
 const html=fs.readFileSync("index.html","utf8"),sw=fs.readFileSync("sw.js","utf8");
 assert.ok(html.indexOf("guided-problems-data.js?v=102")>0);
 assert.ok(html.indexOf("guided-problems-data.js?v=102")<html.indexOf("case-practice-view.js?v=102"));
 assert.ok(sw.includes("./guided-problems-data.js?v=102"));
});
