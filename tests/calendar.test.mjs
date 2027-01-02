import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
const ctx={window:{}};vm.runInNewContext(read("calendar-data.js"),ctx);
const D=ctx.window.LAW_CALENDAR;
const day=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};

test("calendar has the KSLU 2026-27 dates",()=>{
 const by=Object.fromEntries(D.items.map(i=>[i.id,i]));
 assert.equal(by["odd-start"].from,"2026-10-01");
 assert.equal(by["odd-end"].from,"2027-01-28");
 assert.equal(by["odd-exams"].from,"2027-01-29");assert.equal(by["odd-exams"].to,"2027-03-14");
 assert.equal(by["even-start"].from,"2027-03-15");
 assert.equal(by["even-end"].from,"2027-07-12");
 assert.equal(by["even-exams"].from,"2027-07-13");assert.equal(by["even-exams"].to,"2027-08-26");
 assert.equal(by["next-year"].from,"","2027-28 reopening is not announced yet");
});

test("calendar rows are in order and periods do not overlap",()=>{
 let last=0;
 for(const i of D.items){assert.ok(i.title&&i.text,i.id);if(!i.from)continue;const f=day(i.from);assert.ok(f>=last,i.id);if(i.to)assert.ok(day(i.to)>f,i.id);last=f;}
 let end=0;
 for(const p of D.periods){assert.ok(day(p.from)>end,p.id);assert.ok(day(p.to)>day(p.from),p.id);end=day(p.to);}
});

test("Calendar is wired into the app",()=>{
 const html=read("index.html"),sw=read("sw.js");
 for(const f of ["./calendar-data.js?v=88","./calendar-view.js?v=88","./calendar.css?v=88"])assert.ok(sw.includes(f)&&html.includes(f.slice(2)),f);
 assert.ok(html.indexOf("calendar-data.js")<html.indexOf("calendar-view.js"));
 assert.ok(html.includes('data-open="calendar"')&&html.includes('id="calendar-view"'));
 const core=read("app-core.js");
 assert.ok(core.includes('calendar:["KSLU · Academic dates","Law Calendar"]'));
 assert.ok(core.includes('"timelines","calendar","updates","guide"]'),"Calendar and Updates go back to Student (v108: Cases and Notes go back Home)");
 assert.doesNotMatch(read("calendar-view.js"),/innerHTML/);
});
