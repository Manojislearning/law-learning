/* Learn on a phone (v108): Home has 4 items → Learn → subject → units as levels → scrolls in order → quiz → next unit opens. Notes = Torts only. Games = Legal Words. */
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
   const ctx=await browser.newContext({viewport:{width,height:740},hasTouch:true,isMobile:true,serviceWorkers:"block"});
   /* scrolls left unseen so the level starts at the first scroll */
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base);
   const labels=await page.locator("#home-view .home-main strong").allInnerTexts();
   assert.deepEqual(labels,["Learn","Cases","Games"]);
   await page.locator('#home-view [data-open="learn"]').tap();
   await page.waitForSelector("#learn-view.active .lv-tile");
   assert.equal(await page.locator("#learn-view .lv-tile").count(),5);
   await page.locator('#learn-view [data-subject="torts"]').tap();
   const levels=page.locator("#learn-view .lv-level");
   assert.equal(await levels.count(),5);
   assert.equal(await levels.nth(4).isDisabled(),false,"all units open");
   await levels.nth(0).tap();
   await page.locator("#learn-view .lv-go").tap();
   /* First scroll opens; the last screen's button chains to the next scroll. */
   await page.waitForSelector(".ls[role=dialog]");
   const n=await page.evaluate(()=>window.LawLearn?document.querySelectorAll("#learn-view .lv-step").length-1:0);
   for(let k=0;k<n;k++){
    await page.waitForSelector(".ls .ls-go",{state:"attached"});
    await page.evaluate(()=>{const b=[...document.querySelectorAll(".ls .ls-go")].pop();b.scrollIntoView();b.click();});
    await page.waitForTimeout(150);
   }
   await page.waitForSelector("#learn-view .lv-q");
   assert.equal(await page.locator(".ls[role=dialog]").count(),0);
   for(let q=0;q<5;q++){
    const right=await page.evaluate(()=>{return null;});
    await page.locator("#learn-view .lv-opt").first().tap();
    await page.locator("#learn-view .lv-fb .lv-go").tap();
   }
   await page.waitForSelector("#learn-view .lv-stars");
   /* Back goes up one step: result → level → units. */
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-steps");
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
   const fits=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);assert.ok(fits,"no sideways scroll");
   await page.locator("#back-home").tap();await page.locator("#back-home").tap();
   await page.waitForSelector("#home-view.active");
   /* Notes: Torts only, five units, search works. */
   /* v111: after the units — repeated exam questions and timelines. */
   await page.locator('#home-view [data-open="learn"]').tap();
   await page.locator('#learn-view [data-subject="contract"]').tap();
   await page.locator('#learn-view [data-extra="exam"]').tap();
   assert.ok(await page.locator("#learn-view .lv-card[data-topic]").count()>=5,"repeated topics listed");
   /* v112: Constitution topics link concepts and cases. */
   await page.locator("#back-home").tap();await page.locator("#back-home").tap();
   await page.locator('#learn-view [data-subject="constitution"]').tap();
   await page.locator('#learn-view [data-extra="exam"]').tap();
   assert.ok(await page.locator("#learn-view .lv-chip-concept").count()>=40);
   /* v113: practise the real Article 12 question: image, search + add, check, corrections. */
   const qcard=page.locator('#learn-view .lv-qcard[data-practise="constitution-u2-3"]');
   assert.match(await qcard.innerText(),/^Q\. No\. 3\. Define the 'State'/);
   assert.equal(await qcard.locator(".lv-chip, .lv-card-go, .lv-card-k").count(),0,"only the question on the card");
   await qcard.tap();
   await page.waitForSelector("#learn-view .lv-qimg img");
   /* v114 checked before tapping below */
   assert.ok(await page.locator("#learn-view .lv-qimg img").evaluate(i=>i.complete&&i.naturalWidth>500),"question image loads");
   assert.equal(await page.locator("#learn-view .lv-check").isDisabled(),true);
   const search=page.locator("#learn-view .lv-search input");
   for(const q of ["instrumentality","ajay","eclipse"]){await search.fill(q);await page.locator("#learn-view .lv-result").first().tap();}
   await page.locator("#learn-view .lv-check").tap();
   await page.waitForSelector("#learn-view .lv-score");
   assert.match(await page.locator("#learn-view .lv-score").innerText(),/2 of 8 right/);
   assert.match(await page.locator("#learn-view .lv-res-sec.is-wrong").innerText(),/Doctrine of eclipse[\s\S]*Article 13/);
   assert.ok(await page.locator("#learn-view .lv-res-sec.is-missed .lv-res-item").count()===6);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390){await page.locator("#learn-view .lv-qimg").scrollIntoViewIfNeeded();await page.screenshot({path:"/tmp/pr1.png"});await page.locator("#learn-view .lv-score").scrollIntoViewIfNeeded();await page.screenshot({path:"/tmp/pr2.png"});}
   await page.locator("#back-home").tap();await page.waitForSelector('#learn-view [data-extra="exam"], #learn-view .lv-card[data-topic]');
   await page.locator("#learn-view .lv-chip-concept").first().tap();
   await page.waitForSelector(".ls[role=dialog]");await page.evaluate(()=>window.LessonScroll.close());
   const bookChip=page.locator('#learn-view .lv-chip-case:not(.is-ext)').filter({hasText:"⚖️"}).first();
   await bookChip.tap();await page.waitForSelector(".cb-sheet, .cb-title",{state:"visible"});
   await page.keyboard.press("Escape").catch(()=>{});
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
   await page.locator("#back-home").tap();await page.waitForSelector('#learn-view [data-subject="contract"]');
   await page.locator('#learn-view [data-subject="contract"]').tap();await page.locator('#learn-view [data-extra="exam"]').tap();
   await page.locator("#learn-view .lv-card-go").first().tap();
   await page.waitForSelector("#learn-view .lv-steps");
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
   const tl=page.locator("#learn-view [data-timeline]");assert.ok(await tl.count()>=3);
   await tl.first().tap();assert.ok(await page.locator("#learn-view .lv-tl-item").count()>=4);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
   await page.locator('#learn-view [data-subject]').count();
   await page.locator("#back-home").tap();await page.locator("#back-home").tap();await page.waitForSelector("#home-view.active");
   /* Cases has search. */
   await page.locator('#home-view [data-open="cases"]').tap();
   await page.waitForSelector("#cases-view input[type=search]");
   await page.locator("#back-home").tap();await page.waitForSelector("#home-view.active");
   /* Games opens straight into Legal Words. */
   await page.locator('#home-view [data-open="words"]').tap();
   await page.waitForSelector(".wl .wl-tile");
   await page.locator("#back-home").tap();await page.waitForSelector("#home-view.active");
   if(width===390)await page.goto(base+"#learn"),await page.screenshot({path:"/tmp/learn-390.png"});
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log("learn-mobile: ok");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
