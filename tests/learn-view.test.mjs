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
test("Every Constitution repeated topic links concepts to real scrolls and cases to real pages",()=>{
 const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
 for(const f of ["kslu-paper-analysis.js","cases-data.js","cases-data-2.js","exam-topic-links.js",...fs.readdirSync(".").filter(f=>/^(case|lesson)-scroll-[a-z0-9-]+\.js$/.test(f))])vm.runInContext(read(f),ctx);
 const w=ctx.window,L=w.LAW_EXAM_LINKS,book=new Set([...w.LAW_CASES_A,...w.LAW_CASES_B].map(c=>c.id));
 const topics=w.KSLU_PAPER_ANALYSIS.topics.filter(t=>t.subject==="constitution"&&t.count>=2);
 assert.ok(topics.length>=15);
 for(const t of topics){
  const x=L[t.id];assert.ok(x,"links for "+t.id);
  assert.ok(x.concepts.length>=2&&x.cases.length>=2,t.id);
  for(const [name,id] of x.concepts)assert.ok(w.LESSON_SCROLLS[id],name+" → "+id);
  for(const [name,ref] of x.cases){assert.match(name,/ v |^In re /,name);if(ref)assert.ok(book.has(ref)||w.LESSON_SCROLLS[ref],name+" → "+ref);}
 }
 for(const id of Object.keys(L))assert.ok(w.KSLU_PAPER_ANALYSIS.topics.some(t=>t.id===id),"unknown topic "+id);
});
test("Practice question has an image, a key with reasons for every item, and is cached offline",()=>{
 const ctx={window:{}};vm.runInNewContext(read("exam-topic-links.js"),ctx);
 const P=ctx.window.LAW_EXAM_PRACTICE,L=ctx.window.LAW_EXAM_LINKS;
 for(const [id,p] of Object.entries(P)){
  assert.ok(fs.existsSync(p.img.replace("./","")),p.img);
  assert.ok(read("sw.js").includes(p.img),"image cached offline");
  for(const [name] of [...L[id].concepts,...L[id].cases])assert.ok(p.why[name],"why for "+name);
  assert.match(p.url,/^https:\/\//);
 }
});
test("v115: every unit of the five subjects has a Sections list",()=>{
 const ctx={window:{}};vm.runInNewContext(read("unit-sections-data.js"),ctx);
 const S=ctx.window.LAW_UNIT_SECTIONS;
 for(const subj of ["constitution","contract","torts","family","bns"])for(let u=0;u<5;u++){
  const x=S[subj+":"+u];assert.ok(x&&x.act&&x.rows.length>=4,subj+":"+u);
  for(const r of x.rows)assert.ok(r[0]&&r[1]&&r[1].split(" ").length<=20,subj+":"+u+" "+r[0]);
 }
 const src=read("learn-view.js");
 for(const t of ['"learn","Learn"','"questions","Questions"','"cases","Cases"','"sections","Sections"'])assert.ok(src.includes(t),t);
});
test("v116: every unit has 2–7 must-know cases with a name to spell; Ajay Hasia has Story and Revise",()=>{
 const ctx={window:{}};vm.runInNewContext(read("unit-cases-data.js"),ctx);
 const M=ctx.window.LAW_UNIT_CASES,F=ctx.window.LAW_CASE_FILMS;
 for(const subj of ["constitution","contract","torts","family","bns"])for(let u=0;u<5;u++){
  const rows=M[subj+":"+u];assert.ok(rows&&rows.length>=2&&rows.length<=7,subj+":"+u);
  for(const [name,,spell] of rows)assert.ok(spell&&name.includes(spell),name+" / "+spell);
 }
 const A=F["case-con-ajayhasia"];assert.ok(A.scenes.length>=8&&A.revise.tests.length===6&&A.revise.write.length>=2);
});
