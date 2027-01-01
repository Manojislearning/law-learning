import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const js=readFileSync(new URL("../syllabus-flow.js",import.meta.url),"utf8");

test("Contract syllabus lists the key sections to remember, each with a meaning and a memory hook",()=>{
  const list=name=>vm.runInNewContext(js.match(new RegExp("var "+name+"=(\\[[\\s\\S]*?\\n\\]);"))[1]);
  const numbers=rows=>Array.from(rows,r=>r[0].replace("Section ",""));
  const contract=list("contractSections"),relief=list("specificReliefSections");
  assert.deepEqual(numbers(contract),["2(h)","10","13","14","15","56","65","70","72","73"]);
  assert.deepEqual(numbers(relief),["10","14","16","37","38","39","41","42"]);
  for(const row of [...contract,...relief])assert.ok(row.length===4&&row.every(x=>x.trim()),"Incomplete row: "+row[0]);
  assert.ok(js.includes('B(d,"Sections to remember"'));
});
