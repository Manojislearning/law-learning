import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const js=readFileSync(new URL("../syllabus-flow.js",import.meta.url),"utf8");

test("Contract syllabus lists the key sections to remember, each with a meaning and a memory hook",()=>{
  const rows=vm.runInNewContext(js.match(/var contractSections=(\[[\s\S]*?\n\]);/)[1]);
  assert.deepEqual(Array.from(rows,r=>r[0].replace("Section ","")),["2(h)","10","13","14","15","56","65","70","72","73"]);
  for(const row of rows)assert.ok(row.length===4&&row.every(x=>x.trim()),"Incomplete row: "+row[0]);
  assert.ok(js.includes('B(d,"Sections to remember"'));
});
