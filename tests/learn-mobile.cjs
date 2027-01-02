/* Learn on a phone (v115): Home = Learn + Words. Subject → unit page with tabs (Learn, Questions, Cases, Sections). Practise the real Article 12 question from its unit. */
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
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base);
   assert.deepEqual(await page.locator("#home-view .home-main strong").allInnerTexts(),["Learn","Words"]);
   await page.locator('#home-view [data-open="learn"]').tap();
   await page.waitForSelector("#learn-view.active .lv-tile");
   assert.equal(await page.locator("#learn-view [data-subject]").count(),5);
   /* Every unit of every subject has Learn, Cases and Sections tabs. */
   for(const subj of ["constitution","contract","torts","family","bns"]){
    await page.locator('#learn-view [data-subject="'+subj+'"]').tap();
    for(let u=0;u<5;u++){
     await page.locator("#learn-view .lv-level").nth(u).tap();
     const tabs=await page.locator("#learn-view .lv-tab").evaluateAll(n=>n.map(x=>x.dataset.tab));
     assert.ok(tabs.includes("learn")&&tabs.includes("sections"),subj+" unit "+(u+1)+" tabs "+tabs);
     if(subj!=="contract"||u!==4)assert.ok(tabs.includes("cases"),subj+" unit "+(u+1)+" has cases");
     await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
    }
    await page.locator("#back-home").tap();await page.waitForSelector("#learn-view [data-subject]");
   }
   /* Torts Unit I: scrolls in order, then the quiz. */
   await page.locator('#learn-view [data-subject="torts"]').tap();
   await page.locator("#learn-view .lv-level").nth(0).tap();
   await page.locator("#learn-view .lv-go").tap();
   await page.waitForSelector(".ls[role=dialog]");
   const n=await page.locator("#learn-view .lv-step").count()-1;
   for(let k=0;k<n;k++){await page.waitForSelector(".ls .ls-go",{state:"attached"});await page.evaluate(()=>{const b=[...document.querySelectorAll(".ls .ls-go")].pop();b.scrollIntoView();b.click();});await page.waitForTimeout(150);}
   await page.waitForSelector("#learn-view .lv-q");
   for(let q=0;q<5;q++){await page.locator("#learn-view .lv-opt").first().tap();await page.locator("#learn-view .lv-fb .lv-go").tap();}
   await page.waitForSelector("#learn-view .lv-stars");
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-tabs");
   /* Sections and Cases tabs. */
   await page.locator('#learn-view .lv-tab[data-tab="sections"]').tap();
   assert.ok(await page.locator("#learn-view .lv-sec").count()>=4);
   await page.locator('#learn-view .lv-tab[data-tab="cases"]').tap();
   assert.ok(await page.locator("#learn-view .lv-case").count()>=3);
   await page.locator('#learn-view .lv-case').filter({hasText:"▶"}).first().tap();
   await page.waitForSelector(".ls[role=dialog]");await page.evaluate(()=>window.LessonScroll.close());
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
   await page.locator("#back-home").tap();
   /* v116: Cases tab = must know + folded "More cases"; Ajay Hasia has 🎬 Story and 📝 Revise. */
   await page.locator('#learn-view [data-subject="constitution"]').tap();
   await page.locator("#learn-view .lv-level").nth(1).tap();
   await page.locator('#learn-view .lv-tab[data-tab="cases"]').tap();
   const must=await page.locator("#learn-view .lv-list").first().locator(".lv-case, .lv-film-card").count();
   assert.ok(must>=3&&must<=7,"must-know count "+must);
   assert.equal(await page.locator("#learn-view details.lv-more").count(),1);
   await page.locator('#learn-view [data-film="story"]').tap();
   await page.waitForSelector(".lvf .lvf-card");
   assert.ok(await page.locator(".lvf .lvf-card").count()>=9,"title + scenes + end");
   const full=await page.evaluate(()=>{const s=document.querySelector(".lvf-scroll"),c=s.querySelector(".lvf-card");return Math.abs(c.getBoundingClientRect().height-s.clientHeight)<2;});assert.ok(full,"full-screen scenes");
   await page.evaluate(()=>{const s=document.querySelector(".lvf-scroll");s.scrollTop=s.scrollHeight;});
   await page.locator(".lvf .lvf-go").tap();
   await page.waitForSelector(".lvf-rev .is-write li");
   assert.ok(await page.locator(".lvf-rev .is-tests li").count()===6,"six tests");
   await page.locator(".lvf-x").tap();
   /* v116: Words tab → unit words in Words → ✍️ Spell puzzle → Back returns to the unit. */
   await page.locator('#learn-view .lv-tab[data-tab="words"]').tap();
   assert.ok(await page.locator("#learn-view .lv-wchip").count()>=10);
   await page.locator("#learn-view [data-words-go]").tap();
   await page.waitForSelector('.wl-unit[data-unit="uw-constitution-1"]');
   const road=page.locator('.wl-unit[data-unit="uw-constitution-1"] + .wl-road');
   await road.locator('.wl-node[data-stage="spell"]').tap();
   await page.waitForSelector(".wlx-slots .wlx-slot");
   /* Solve the first word: fill wrong first, fix, then right. */
   const target=await page.evaluate(()=>{const u=window.LawWordCourse.unit("uw-constitution-1");return window.LawWordCourse.stagesOf(u).find(s=>s.t==="spell").words[0].w;});
   const letters=target.replace(/[^A-Za-z]/g,"").toUpperCase().split("");
   for(const L of letters){const idx=await page.evaluate(L=>[...document.querySelectorAll(".wlx-tile-l")].findIndex(t=>!t.disabled&&t.textContent===L),L);await page.locator(".wlx-tile-l").nth(idx).tap();}
   await page.waitForSelector(".wlx-spell-msg.is-good");
   await page.locator(".wlx-x").tap();
   await page.locator("#back-home").tap();
   await page.waitForSelector('#learn-view .lv-tab.is-on[data-tab="words"]');
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");await page.locator("#back-home").tap();
   /* Constitution Unit II → Questions → the real Article 12 question → practise → back to Questions. */
   await page.locator('#learn-view [data-subject="constitution"]').tap();
   await page.locator("#learn-view .lv-level").nth(1).tap();
   await page.locator('#learn-view .lv-tab[data-tab="questions"]').tap();
   const qcard=page.locator('#learn-view .lv-qcard[data-practise="constitution-u2-3"]');
   assert.match(await qcard.innerText(),/^Q\. No\. 3\. Define the 'State'/);
   assert.ok(await page.locator("#learn-view .lv-card[data-topic]").count()>=3);
   await qcard.tap();
   await page.waitForSelector("#learn-view .lv-qimg img");
   assert.ok(await page.locator("#learn-view .lv-qimg img").evaluate(i=>i.complete&&i.naturalWidth>500),"question image loads");
   const search=page.locator("#learn-view .lv-search input");
   for(const q of ["instrumentality","ajay","eclipse"]){await search.fill(q);await page.locator("#learn-view .lv-result").first().tap();}
   await page.locator("#learn-view .lv-check").tap();
   assert.match(await page.locator("#learn-view .lv-score").innerText(),/2 of 8 right/);
   assert.match(await page.locator("#learn-view .lv-res-sec.is-wrong").innerText(),/Doctrine of eclipse[\s\S]*Article 13/);
   await page.locator("#back-home").tap();
   await page.waitForSelector('#learn-view .lv-tab.is-on[data-tab="questions"]');
   /* Concept chip opens its lesson scroll; book case chip opens the Case Book. */
   await page.locator("#learn-view .lv-chip-concept").first().tap();
   await page.waitForSelector(".ls[role=dialog]");await page.evaluate(()=>window.LessonScroll.close());
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"no sideways scroll");
   if(width===390){await page.locator('#learn-view .lv-tab[data-tab="sections"]').tap();await page.screenshot({path:"/tmp/u-sec.png"});await page.locator('#learn-view .lv-tab[data-tab="cases"]').tap();await page.screenshot({path:"/tmp/u-cases.png"});await page.locator('#learn-view .lv-tab[data-tab="questions"]').tap();await page.screenshot({path:"/tmp/u-q.png"});}
   /* Subject page: problem questions and timelines after the units. */
   await page.locator("#back-home").tap();await page.waitForSelector("#learn-view .lv-level");
   await page.locator('#learn-view [data-extra="exam"]').tap();
   assert.match(await page.locator("#learn-view .lv-title").innerText(),/Problem questions/);
   await page.locator("#back-home").tap();
   const tl=page.locator("#learn-view [data-timeline]");assert.ok(await tl.count()>=3);
   await tl.first().tap();assert.ok(await page.locator("#learn-view .lv-tl-item").count()>=4);
   await page.locator("#back-home").tap();await page.locator("#back-home").tap();await page.locator("#back-home").tap();
   await page.waitForSelector("#home-view.active");
   /* Words opens Legal Words. */
   await page.locator('#home-view [data-open="words"]').tap();
   await page.waitForSelector(".wl .wl-section");
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log("learn-mobile: ok");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
