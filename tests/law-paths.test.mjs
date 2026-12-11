import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
const ctx={window:{}};
vm.runInNewContext(read("bns-path-data.js"),ctx);
vm.runInNewContext(read("constitution-path-data.js"),ctx);
vm.runInNewContext(read("contract-path-data.js"),ctx);
vm.runInNewContext(read("family-path-data.js"),ctx);
const PATHS=ctx.window.LAW_PATHS;

test("all subject paths are registered with their own keys, hashes and point ids",()=>{
 assert.equal(PATHS.map(p=>p.id).join(","),"bns-path,constitution-path,contract-path,family-path");
 const keys=new Set(PATHS.map(p=>p.key)),hashes=new Set(PATHS.map(p=>p.hash));
 assert.equal(keys.size,4);assert.equal(hashes.size,4);
 for(const p of PATHS){assert.ok(p.name&&p.short&&p.lead,p.id);assert.notEqual(p.key,"law-learning-torts-path-v1");assert.notEqual(p.hash,"torts");}
});

test("every lesson has short notes and valid questions",()=>{
 for(const P of PATHS){
  const D=P.data,ids=new Set();
  assert.ok(D.units.length>=2,P.id);
  for(const u of D.units)for(const l of u.lessons){
   assert.ok(!ids.has(l.id),"unique id "+l.id);ids.add(l.id);
   assert.ok(l.notes.length>=3&&l.notes.length<=5,l.id+" notes");
   for(const n of l.notes)assert.ok(n.split(/\s+/).length<=60,l.id+" note is brief");
   assert.ok(l.qs.length>=5,l.id+" questions");
   assert.ok(new Set(l.qs.map(q=>q.t)).size>=3,l.id+" mixes question types");
   for(const q of l.qs){
    assert.ok(["mcq","tf","fill","match"].includes(q.t),l.id+" type");
    assert.ok(q.why&&q.why.length<260,l.id+" short why");
    if(q.t==="mcq"||q.t==="fill"){
     assert.ok(Array.isArray(q.o)&&q.o.length>=2&&q.a>=0&&q.a<q.o.length,l.id+": "+q.q);
     assert.equal(new Set(q.o).size,q.o.length,"distinct options: "+q.q);
    }
    if(q.t==="fill")assert.equal(q.q.split("___").length,2,"one blank: "+q.q);
    if(q.t==="tf")assert.equal(typeof q.a,"boolean",q.q);
    if(q.t==="match"){
     assert.ok(q.pairs.length>=2&&q.pairs.length<=4,l.id+" pairs");
     assert.equal(new Set(q.pairs.map(p=>p[0])).size,q.pairs.length);
     assert.equal(new Set(q.pairs.map(p=>p[1])).size,q.pairs.length);
    }
   }
  }
  for(const k of D.cases)assert.ok(k.name&&k.cite&&k.facts.split(/\s+/).length<=60,k.name);
 }
});

test("questions that name a case have a brief",()=>{
 const named=/ v [A-Z]|Mayer Hans George|Chirangi|Khora Ghasi|Sita Ram|Dudley|M'Naghten|Kanbi Kurji|Ulla Mahapatra|Yogendra|James Martin|Bhimdeo|Anwar Ali|Dalmia|Royappa|Maneka|Nargesh|Navtej|Joseph Shine|Shayara|Indra Sawhney|Young Lawyers|Carlill|Lalman|Harvey|Boots|Felthouse|Bhagwandas|Durga Prasad|Chinnaya|Tweddle|Mohori|Chikham|Derry|Satyabrata|Hadley|Hochster|Yagnapurushdasji|Sarla Mudgal|Seema|Amardeep|Shilpa Sailesh|Gita Hariharan|Tulasamma|Vineeta|Kesavananda|Ajay Hasia|Bhikaji|Golak Nath|Minerva|Champakam|Shreya|Selvi|Puttaswamy|Shirur|T.M.A. Pai|Jabalpur|Vidya Devi|Sanju|Abhayanand|Arnesh|Govinda|Nanavati|Varadarajan|Kedar Nath|Mohd. Ibrahim|Pyare Lal|Pratibha Rani|Subramanian Swamy/;
 for(const P of PATHS){
  const D=P.data;
  for(const u of D.units)for(const l of u.lessons)for(const q of l.qs){
   const t=[q.q,...(q.o||[]),...(q.pairs||[]).flat()].join(" ");
   if(!named.test(t))continue;
   assert.ok(D.cases.some(k=>k.match.some(m=>t.includes(m))),"No brief for: "+t.slice(0,80));
  }
 }
});

test("key legal facts stay correct",()=>{
 const b=read("bns-path-data.js"),c=read("constitution-path-data.js");
 assert.match(b,/1 July 2024/);
 assert.match(b,/Sections 34–44/);
 assert.match(b,/never more than 3 months in total/);
 assert.match(c,/Nargesh Meerza \(1981\)/);
 assert.match(c,/bar on marriage in the first four years was upheld/);
 const k=read("contract-path-data.js"),f=read("family-path-data.js");
 assert.match(k,/Ahmedabad — where acceptance was heard/);
 assert.match(f,/Groom 21, bride 18/);
});

test("paths are wired into the app, offline cache, backups and points",()=>{
 const sw=read("sw.js"),html=read("index.html"),view=read("law-path-game.js"),backup=read("backup-core.js");
 for(const f of ["./bns-path-data.js?v=100","./constitution-path-data.js?v=98","./contract-path-data.js?v=101","./family-path-data.js?v=101","./law-path-game.js?v=101"])assert.ok(sw.includes(f)&&html.includes(f.slice(2)),f);
 assert.ok(html.indexOf("bns-path-data.js")<html.indexOf("law-path-game.js"));
 for(const d of ["constitution-path-data.js","contract-path-data.js","family-path-data.js"])assert.ok(html.indexOf(d)<html.indexOf("law-path-game.js"),d);
 for(const p of PATHS)assert.ok(backup.includes('"'+p.key+'"'),p.key);
 assert.match(view,/LawPoints\.award\(P\.id\+":"/);
 assert.doesNotMatch(view,/innerHTML|addEventListener\("hashchange"/);
});

test("missed questions are remembered and practised first",()=>{
 const view=read("law-path-game.js");
 assert.match(view,/weak:v\.weak&&typeof v\.weak==="object"\?v\.weak:\{\}/);
 assert.match(view,/shuffle\(weak\)\.concat\(shuffle\(pool\)\)/);
 assert.match(view,/Practise mistakes \("/);
});
