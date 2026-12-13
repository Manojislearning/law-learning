/* Guided problems on a phone: steps unlock in order, the scroll recap opens on the right screen and
   returns to the same problem with the answer intact, and nothing overflows at 320 and 390px. */
const assert=require("node:assert/strict");
const fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const {chromium}=require("playwright");
const {markScrollsSeen}=require("./scroll-seen.cjs");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".webmanifest":"application/manifest+json",".xml":"application/xml"};
const server=http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,"http://x").pathname);}catch{res.writeHead(400);res.end();return;}
 if(p.endsWith("/"))p+="index.html";const f=path.join(root,p);if(!f.startsWith(root)){res.writeHead(403);res.end();return;}
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return;}res.writeHead(200,{"content-type":types[path.extname(f)]||"application/octet-stream"});res.end(d);});});
(async()=>{
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
 const base="http://127.0.0.1:"+server.address().port+"/";
 const browser=await chromium.launch();
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:780},hasTouch:true,isMobile:true,serviceWorkers:"block"});
   await markScrollsSeen(ctx,[]);
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"?course=constitution#practice");
   const pr=page.locator("#practice-root");
   await pr.getByRole("button",{name:/Start guided problems/}).tap();
   const q=await page.evaluate(()=>window.LawGuidedProblems.constitution[0]);
   assert.match(await pr.locator("h2").first().innerText(),/Read the problem/);
   const steps=pr.locator(".cp-gp-step");
   assert.equal(await steps.count(),4);
   /* v104: "Show me how to think" reveals the 7-step walkthrough at the top. */
   const think=pr.locator(".cp-gp-think").first();
   assert.equal(await think.isVisible(),false);
   await pr.getByRole("button",{name:/Show me how to think/}).tap();
   assert.equal(await think.isVisible(),true);
   assert.equal(await think.locator(".cp-gp-steps > li").count(),7);
   assert.match(await think.innerText(),/Read the last line first[\s\S]*Give a clear verdict/);
   assert.equal(await steps.nth(1).isVisible(),false,"turning point hidden until the unit is spotted");
   /* A wrong unit does not unlock the next step. */
   const wrongUnit=q.units.find((_,i)=>i!==q.unitA);
   await steps.nth(0).getByRole("button",{name:wrongUnit}).tap();
   assert.equal(await steps.nth(1).isVisible(),false);
   await steps.nth(0).getByRole("button",{name:q.units[q.unitA]}).tap();
   assert.equal(await steps.nth(1).isVisible(),true);
   await steps.nth(1).getByRole("button",{name:q.turn.o[q.turn.a]}).tap();
   assert.equal(await steps.nth(2).isVisible(),true);assert.equal(await steps.nth(3).isVisible(),true);
   /* Recall: hidden until tapped. */
   const first=steps.nth(2).locator(".cp-gp-recall").first();
   assert.equal(await first.locator(".cp-gp-hidden").isVisible(),false);
   await first.getByRole("button",{name:"Tap to check"}).tap();
   assert.equal(await first.locator(".cp-gp-hidden").isVisible(),true);
   /* Write part of an answer, visit the scroll, come back. */
   const box=steps.nth(3).locator("textarea");
   await box.fill("Issue: whether the two retirement rules break Article 14.");
   await steps.nth(2).getByRole("button",{name:/Recap this in the lesson scroll/}).tap();
   const dlg=page.locator(".ls-shell, [role=dialog]").first();
   await dlg.waitFor({state:"visible"});
   const at=await page.evaluate(id=>{const L=window.LESSON_SCROLLS[id.id];return L.cards.findIndex(c=>c.id===id.find||c.h===id.find||c.w===id.find);},q.scroll);
   assert.ok(at>0,"scroll target found");
   await page.getByRole("button",{name:"Close scroll"}).tap();
   await dlg.waitFor({state:"hidden"});
   assert.match(await box.inputValue(),/two retirement rules/,"answer kept after the scroll");
   /* Too short → warning; then check → model answer. */
   await box.fill("short");
   await steps.nth(3).getByRole("button",{name:/Check my answer/}).tap();
   assert.match(await steps.nth(3).locator(".cp-error").innerText(),/40 characters/);
   await box.fill("Issue: whether the rules break Article 14. Rule: Nergesh Meerza. Application: pregnancy rule arbitrary. Conclusion: partly valid.");
   await steps.nth(3).getByRole("button",{name:/Check my answer/}).tap();
   const model=pr.locator(".cp-model");
   assert.equal(await model.isVisible(),true);
   assert.match(await model.innerText(),/Conclusion/);
   assert.ok((await model.locator(".cp-rubric label").count())>=4);
   /* Recap box: lesson notes, scroll link and KSLU syllabus unit. */
   const recap=model.locator(".cp-gp-recap");
   const notes=recap.locator("details").first();
   assert.match(await notes.locator("summary").innerText(),/Lesson notes:/);
   await notes.locator("summary").tap();
   assert.ok((await notes.locator("li").count())>=3,"lesson notes listed");
   const syl=recap.locator("details").nth(1);
   assert.match(await syl.locator("summary").innerText(),/KSLU syllabus: Unit II/);
   await recap.getByRole("button",{name:/Open the scroll at/}).tap();
   await page.getByRole("button",{name:"Close scroll"}).tap();
   assert.equal(await model.isVisible(),true,"back on the answer after the scroll");
   assert.equal(await page.evaluate(()=>!!window.LawGuidedStore.done()["g-con-airhostess"]),true,"progress saved by ID");
   assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>{const v=localStorage.getItem(k)||"";return v.includes("two retirement rules")||v.includes("pregnancy rule arbitrary");})),false,"essay text never stored");
   /* No sideways scrolling. */
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
   assert.ok(overflow<=1,"no horizontal overflow at "+width+": "+overflow);
   await model.getByRole("button",{name:/Next problem/}).tap();
   assert.match(await pr.locator(".cp-meta").first().innerText(),/Problem 2/);
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  /* v103: every subject has guided problems; check the first and last problem's scroll recap in each. */
  {
   const ctx=await browser.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true,serviceWorkers:"block"});
   await markScrollsSeen(ctx,[]);
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   for(const subject of ["torts","hindu","bns"]){
    let n=0;const open=()=>page.goto(base+"?course="+subject+"&r="+(n++)+"#practice");
    await open();
    const pr=page.locator("#practice-root");
    const list=await page.evaluate(s=>window.LawGuidedProblems[s],subject);
    await pr.getByRole("button",{name:/Start guided problems/}).tap();
    for(const idx of [0,list.length-1]){
     if(idx>0){
      /* jump straight to the last problem by finishing earlier ones' steps is slow; use Next after checking */
      for(let k=0;k<idx;k++){
       const q=list[k],st=pr.locator(".cp-gp-step");
       await st.nth(0).getByRole("button",{name:q.units[q.unitA]}).tap();
       await st.nth(1).getByRole("button",{name:q.turn.o[q.turn.a]}).tap();
       await st.nth(3).locator("textarea").fill("Issue, rule, application and conclusion written here for practice only.");
       await st.nth(3).getByRole("button",{name:/Check my answer/}).tap();
       await pr.locator(".cp-model").getByRole("button",{name:/Next problem|Finish/}).tap();
      }
     }
     const q=list[idx],st=pr.locator(".cp-gp-step");
     assert.match(await pr.locator(".cp-facts").innerText(),new RegExp(q.facts.slice(0,20).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")));
     await st.nth(0).getByRole("button",{name:q.units[q.unitA]}).tap();
     await st.nth(1).getByRole("button",{name:q.turn.o[q.turn.a]}).tap();
     await st.nth(2).getByRole("button",{name:/Recap this in the lesson scroll/}).tap();
     await page.getByRole("button",{name:"Close scroll"}).waitFor({state:"visible"});
     await page.getByRole("button",{name:"Close scroll"}).tap();
     assert.equal(await st.nth(3).isVisible(),true,subject+" back on the problem");
     const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
     assert.ok(overflow<=1,subject+" overflow "+overflow);
     if(idx===0&&list.length>1){await open();await pr.getByRole("button",{name:/Start guided problems/}).tap();}
    }
   }
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log("Guided problems mobile checks passed at 320 and 390px: steps unlock in order, scroll recap returns with the answer intact, IDs only are saved; think walkthrough and recap links work; Torts, Family Law and BNS guided problems open their scrolls");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
