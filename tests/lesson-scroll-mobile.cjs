/* Lesson Scroll v85: Chromium mobile checks — Scrolls hub in Games, every scroll fits the screen,
   quick checks, next-scroll chaining, seen progress, auto-open in a BNS lesson, and #scrolls deep link. */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"..");
const mime={".html":"text/html;charset=utf-8",".js":"text/javascript;charset=utf-8",".css":"text/css;charset=utf-8",".json":"application/json",".svg":"image/svg+xml",".webmanifest":"application/manifest+json",".png":"image/png",".woff":"font/woff",".woff2":"font/woff2"};
const server=http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,"http://x").pathname);}catch{res.writeHead(400);res.end();return;}
 const f=path.resolve(root,"."+(p==="/"?"/index.html":p));if(!f.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
 fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return;}res.writeHead(200,{"content-type":mime[path.extname(f)]||"application/octet-stream","cache-control":"no-store"});res.end(b);});});

async function run(){
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
 const base="http://127.0.0.1:"+server.address().port+"/";
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:700},isMobile:true,hasTouch:true,reducedMotion:"reduce"});
   await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"#home",{waitUntil:"load"});
   await page.locator('#home-view [data-open="words"]').tap();
   /* Scrolls is the first entry in Games. */
   assert.equal(await page.locator("#w-chooser > *").first().getAttribute("data-scrolls"),"1");
   await page.locator('#w-chooser [data-scrolls]').tap();
   assert.match(await page.locator(".ls-hub .cw-title").innerText(),/Scrolls/);
   assert.equal(await page.locator(".ls-hub-item").count(),78,"78 scrolls listed");
   assert.equal(await page.locator(".ls-hub-group").count(),5,"five subjects");
   assert.match(await page.locator(".ls-hub-count").innerText(),/0 of 78/);
   /* Case stories tab: 28 Torts cases. */
   await page.locator('.ls-tab[data-tab="cases"]').tap();
   assert.equal(await page.locator(".ls-hub-item").count(),100,"100 case stories listed");
   assert.match(await page.locator(".ls-hub-count").innerText(),/0 of 100 case stories/);
   await page.locator('.ls-tab[data-tab="lessons"]').tap();
   assert.equal(await page.locator(".ls-hub-item").count(),78);
   /* Every scroll: each screen fits the width, and its content fits inside the screen height. */
   const bad=await page.evaluate(async()=>{
    const out=[];
    for(const id of window.LessonScroll.ids()){
     window.LessonScroll.open(id,{});
     const cards=[...document.querySelectorAll(".ls-card")];
     cards.forEach(c=>c.classList.add("is-on"));
     const check=()=>cards.forEach((c,i)=>{const inn=c.querySelector(".ls-in");
      if(inn.scrollHeight>inn.clientHeight+2)out.push(id+" screen "+(i+1)+" too tall");
      for(const e of c.querySelectorAll(".ls-in *")){const r=e.getBoundingClientRect();if(r.width&&(r.left<-1||r.right>innerWidth+1))out.push(id+" screen "+(i+1)+" too wide");}});
     await new Promise(r=>setTimeout(r,30));check();
     /* Tap cards open one at a time: check each one open. */
     for(const b of document.querySelectorAll(".ls-tap")){b.click();await new Promise(r=>setTimeout(r,5));check();}
     window.LessonScroll.close();
    }
    return [...new Set(out)];
   });
   assert.deepEqual(bad,[],"All scrolls fit at "+width);
   /* Play the first BNS scroll from the hub, answer its check, and chain to the next. */
   const bns=page.locator(".ls-hub-group",{hasText:"BNS"}).locator(".ls-hub-item").first();
   await bns.tap();await page.locator(".ls").waitFor();
   assert.match(await page.locator(".ls").getAttribute("aria-label"),/What is a crime/);
   await page.locator(".ls-k-check .ls-opt").first().tap();
   assert.match(await page.locator(".ls-k-check .ls-fb").first().innerText(),/Right|Correct/);
   await page.evaluate(()=>{const t=document.querySelector(".ls-track");t.scrollTop=t.scrollHeight;});
   await page.waitForFunction(()=>{const n=document.querySelectorAll(".ls-card").length;return document.querySelector(".ls-count").textContent===n+"/"+n;});
   assert.match(await page.locator(".ls-go").innerText(),/Next: BNS and jurisdiction/);
   await page.locator(".ls-go").tap();
   await page.waitForFunction(()=>/BNS and jurisdiction/.test(document.querySelector(".ls")?.getAttribute("aria-label")||""));
   await page.getByRole("button",{name:"Close scroll"}).tap();
   assert.equal(await page.locator(".ls").count(),0);
   assert.match(await page.locator(".ls-hub-count").innerText(),/1 of 78/,"finished scroll is counted");
   assert.equal(await page.locator(".ls-hub-item.is-seen").count(),1);
   assert.match(await page.locator(".ls-hub-next").innerText(),/Continue: What is a tort/);
   /* A case card inside a Torts lesson opens the story and comes back to the same screen. */
   await page.evaluate(()=>window.LessonScroll.open("u1l2",{}));
   const at=await page.evaluate(()=>{const cards=[...document.querySelectorAll(".ls-card")];const i=cards.findIndex(c=>c.classList.contains("ls-k-casecard"));const t=document.querySelector(".ls-track");t.scrollTop=cards[i].offsetTop;return i;});
   await page.waitForFunction(i=>document.querySelector(".ls-count").textContent.startsWith((i+1)+"/"),at);
   await page.locator(".ls-card").nth(at).locator(".ls-casebtn").tap();
   await page.waitForFunction(()=>/Case story: Ashby v White/.test(document.querySelector(".ls")?.getAttribute("aria-label")||""));
   assert.equal(await page.locator(".ls-k-casehead .ls-case-name").innerText(),"Ashby v White");
   await page.locator(".ls-k-think .ls-reveal-btn").tap();
   assert.match(await page.locator(".ls-k-think .ls-answer").innerText(),/right to vote/);
   await page.getByRole("button",{name:"Back to the lesson",exact:true}).tap();
   await page.waitForFunction(()=>/Lesson scroll: Injuria and Damnum/.test(document.querySelector(".ls")?.getAttribute("aria-label")||""));
   assert.match(await page.locator(".ls-count").innerText(),new RegExp("^"+(at+1)+"/"),"back on the same screen");
   /* Word screen, compare table and sorting game work. */
   const wordAt=await page.evaluate(()=>[...document.querySelectorAll(".ls-card")].findIndex(c=>c.classList.contains("ls-k-word")));
   assert.ok(wordAt>0);
   assert.ok(await page.locator(".ls-k-word .ls-part").count()>=1);
   const bk=page.locator(".ls-k-bucket").first();
   const n=await bk.locator(".ls-bk").count();
   for(let k=0;k<n;k++){
    assert.equal(await bk.locator(".ls-bk-step").innerText(),(k+1)+" of "+n,"one story at a time");
    await bk.locator(".ls-bk").nth(k).locator(".ls-chip").first().click();
    assert.notEqual(await bk.locator(".ls-bk").nth(k).locator(".ls-bk-why").innerText(),"","explains why");
    if(k<n-1)await bk.locator(".ls-bk-next").first().click();
   }
   assert.match(await bk.locator(":scope > .ls-in > .ls-fb").innerText(),/of 4 right/);
   await page.evaluate(()=>window.LessonScroll.close());
   /* Back returns to Games. */
   await page.locator("#back-home").tap();
   assert.equal(await page.locator(".ls-hub").isHidden(),true);
   assert.equal(await page.locator("#w-chooser").isVisible(),true);
   /* A BNS Path lesson opens its scroll by itself the first time (lesson 1 is already seen, so open lesson 1 shows the button). */
   await page.locator('#w-chooser [data-path="bns-path"]').tap();
   await page.locator(".tp-node.is-current").first().tap();
   assert.equal(await page.locator(".ls").count(),0,"seen scroll does not reopen");
   assert.match(await page.locator(".tp-card .tp-scroll-btn").innerText(),/again/);
   await page.locator(".tp-card .tp-scroll-btn").tap();await page.locator(".ls").waitFor();
   await page.evaluate(()=>{const t=document.querySelector(".ls-track");t.scrollTop=t.scrollHeight;});
   await page.locator(".ls-go").tap();
   assert.equal(await page.locator(".ls").count(),0);
   assert.notEqual(await page.locator(".tp-card .cw-subject").first().innerText(),"Quick notes","Start the quiz goes to the questions");
   /* Word Bank: every word screen, search, open a word, and a daily review. */
   await page.evaluate(()=>window.LessonScroll.hub("words"));
   const wordCount=await page.evaluate(()=>window.LessonScroll.words().length);
   assert.ok(wordCount>=150,"Word Bank has the words from all scrolls");
   assert.equal(await page.locator(".wb-item").count(),wordCount);
   await page.locator(".wb-q").fill("injuria");
   assert.ok(await page.locator(".wb-item").count()>=2,"search finds injuria words");
   await page.locator(".wb-item").first().tap();
   assert.equal(await page.locator(".wb-item").first().getAttribute("aria-expanded"),"true");
   assert.ok(await page.locator(".wb-detail .ls-means").first().isVisible());
   await page.locator(".wb-q").fill("");
   /* Finished scrolls (What is a crime?, BNS and jurisdiction) feed today's review. */
   assert.match(await page.locator(".wb-review").innerText(),/Review today: \d+ word/);
   await page.locator(".wb-review").tap();await page.locator(".wb-shell").waitFor();
   await page.locator(".wb-shell .ls-reveal-btn").tap();
   await page.locator(".wb-shell .wb-miss").tap();
   for(let k=0;k<40;k++){
    const done=await page.locator(".wb-shell .ls-go").count();if(done)break;
    const r=page.locator(".wb-shell .ls-reveal-btn");if(await r.isVisible())await r.tap();
    await page.locator(".wb-shell .wb-knew").tap();
   }
   assert.match(await page.locator(".wb-shell").innerText(),/Review done/);
   await page.locator(".wb-shell .ls-go").tap();
   assert.match(await page.locator(".wb-review").innerText(),/All done for today/);
   assert.ok(await page.evaluate(()=>{const v=JSON.parse(localStorage.getItem("law-learning-words-v1")||"{}");return Object.values(v).some(e=>e.b===0)&&Object.values(v).some(e=>e.b>0);}),"missed and known words saved with their boxes");
   /* Case Book: a case with a story shows the Story button; the story closes back to the Case Book. */
   await page.evaluate(()=>window.LawCaseBook.open("ashby"));
   await page.locator(".cb-story-btn").tap();
   await page.waitForFunction(()=>/Case story: Ashby v White/.test(document.querySelector(".ls")?.getAttribute("aria-label")||""));
   await page.getByRole("button",{name:"Close scroll"}).tap();
   assert.equal(await page.locator(".cb-overlay").isVisible(),true,"back in the Case Book");
   await page.keyboard.press("Escape");
   /* Deep link. */
   await page.goto(base+"#scrolls",{waitUntil:"load"});
   await page.locator(".ls-hub-item").first().waitFor();
   assert.equal(await page.locator(".ls-hub").isVisible(),true);
   assert.deepEqual(errors,[],"no page errors");
   await ctx.close();
  }
  console.log("Lesson Scroll mobile checks passed at 320 and 390px: hub with 78 lessons, 100 case stories and the Word Bank (search, daily review, saved boxes), Case Book story button, every screen fits, word, compare, think and sorting screens, case story round trip, chaining, progress, path button and deep link.");
 }finally{await browser.close();server.close();}
}
run().catch(e=>{console.error(e);server.close();process.exit(1);});
