import test from "node:test";import assert from "node:assert/strict";import fs from "node:fs";import vm from "node:vm";
const read=f=>fs.readFileSync(f,"utf8");
test("Learn maps every KSLU unit of five subjects to path lessons that have scrolls",()=>{
 const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
 for(const f of fs.readdirSync(".").filter(f=>/(-path-data|^lesson-scroll-[a-z0-9-]+)\.js$/.test(f)))vm.runInContext(read(f).replace(/\(window\)\s*;?\s*$/,"(window);"),ctx);
 const w=ctx.window,src=read("learn-view.js");
 assert.ok(!/innerHTML/.test(src),"text-only");
 assert.ok(src.includes('"law-learning-learn-v1"'));
 const groups=[...src.matchAll(/\["Unit [IV]+","[^"]+",(\[[^\]]*\]|null)(?:,(\[[^\]]*\]))?\]/g)];
 assert.equal(groups.length,25,"5 subjects × 5 units");
 const lessonIds=new Set(),unitIds=new Set();
 const paths=[...(w.LAW_PATHS||[]).map(p=>p.data),w.TORTS_PATH];
 for(const d of paths)for(const u of d.units){unitIds.add(u.id);for(const l of u.lessons)lessonIds.add(l.id);}
 for(const g of groups){
  const units=g[1]==="null"?[]:JSON.parse(g[1]),less=g[2]?JSON.parse(g[2]):[];
  assert.ok(units.length+less.length>0);
  units.forEach(u=>assert.ok(unitIds.has(u),u));less.forEach(l=>assert.ok(lessonIds.has(l),l));
 }
 for(const id of lessonIds)assert.ok(w.LESSON_SCROLLS[id],"scroll for "+id);
});
test("Notes were removed in v111",()=>{
 assert.ok(!fs.existsSync("torts-notes-view.js"));
 assert.ok(!read("index.html").includes('id="lawnotes-view"'));
});
test("Learn lists repeated exam questions and timelines after the units",()=>{
 const src=read("learn-view.js");
 assert.ok(src.includes("KSLU_PAPER_ANALYSIS")&&src.includes("LAW_TIMELINES"));
 assert.ok(src.includes('paper:"hindu"')&&src.includes('tl:"criminal"'));
});
