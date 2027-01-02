import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync("word-levels-data.js","utf8"),ctx);
const L=ctx.window.LAW_WORD_LEVELS;
const words=s=>String(s).trim().split(/\s+/).length;

test("Word Levels: levels of 8 words, short meanings, at least two memory aids each",()=>{
 assert.ok(L.length>=8);
 const ids=new Set(),seen=new Set();
 for(const l of L){
  assert.ok(!ids.has(l.id),l.id);ids.add(l.id);
  assert.ok(l.title&&l.e,l.id);
  assert.equal(l.words.length,8,l.id+" has 8 words");
  for(const w of l.words){
   const k=w.w.toLowerCase();assert.ok(!seen.has(k),"duplicate "+w.w);seen.add(k);
   assert.ok(w.e,w.w+" emoji");
   assert.ok(w.m&&words(w.m)<=10,w.w+" meaning ≤10 words");
   const aids=["parts","hook","opp","pair","ex","fact"].filter(a=>w[a]);
   assert.ok(aids.length>=2,w.w+" has at least 2 memory aids");
   for(const a of aids)assert.ok(words(w[a])<=18,w.w+" "+a+" stays short");
  }
 }
});

test("Basic levels come first",()=>{
 const firstNonBasic=L.findIndex(l=>!l.basic);
 assert.ok(firstNonBasic===-1||L.slice(0,firstNonBasic).every(l=>l.basic));
 assert.ok(L.filter(l=>l.basic).length>=8);
});

test("Word Levels load after the Words screen and are cached offline",()=>{
 const html=fs.readFileSync("index.html","utf8"),sw=fs.readFileSync("sw.js","utf8");
 const a=html.indexOf("word-experience.js?v=62"),b=html.indexOf("word-levels-data.js?v=107"),c=html.indexOf("word-levels.js?v=107");
 assert.ok(a>0&&b>a&&c>b);
 assert.ok(sw.includes("./word-levels-data.js?v=107")&&sw.includes("./word-levels.js?v=107"));
 const js=fs.readFileSync("word-levels.js","utf8");
 assert.ok(!/innerHTML/.test(js),"text-only rendering");
});
