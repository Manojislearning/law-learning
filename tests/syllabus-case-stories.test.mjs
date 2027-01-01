import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const file=name=>readFileSync(new URL("../"+name,import.meta.url),"utf8");

test("Every case story appears in the syllabus under its own subject",()=>{
  const ctx={window:{}};vm.createContext(ctx);
  for(const m of file("index.html").matchAll(/src="\.\/(case-scroll-[^"?]+)/g))vm.runInContext(file(m[1]),ctx);
  const stories=ctx.window.LESSON_SCROLLS;
  const units=vm.runInNewContext(file("syllabus-flow.js").match(/var caseUnits=(\[[\s\S]*?\n\]);/)[1]);
  const subjects=["Constitution","Contract","Law of Torts","Family Law (Hindu Law)","Criminal Law (BNS)"];
  const listed=new Set();
  assert.equal(units.length,5);
  units.forEach((course,i)=>{
    assert.equal(course.length,5);
    for(const list of course){
      assert.equal(new Set(list).size,list.length,"Repeated inside one unit");
      for(const id of list){
        assert.ok(stories["case-"+id],"Unknown case story: "+id);
        assert.equal(stories["case-"+id].subject,subjects[i],id);
        listed.add("case-"+id);
      }
    }
  });
  const missing=Object.keys(stories).filter(k=>k.startsWith("case-")&&!listed.has(k));
  assert.deepEqual(missing,[]);
});
