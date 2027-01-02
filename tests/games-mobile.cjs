/* Games v66 (v107: Confusing Words retired): Chromium mobile checks for the Games chooser and Marriage Law round. */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"..");
const mime={".html":"text/html;charset=utf-8",".js":"text/javascript;charset=utf-8",".css":"text/css;charset=utf-8",".json":"application/json",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,"http://x").pathname);}catch{res.writeHead(400);res.end();return;}
 const f=path.resolve(root,"."+(p==="/"?"/index.html":p));if(!f.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
 fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return;}res.writeHead(200,{"content-type":mime[path.extname(f)]||"application/octet-stream","cache-control":"no-store"});res.end(b);});});
async function run(){
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
 const base="http://127.0.0.1:"+server.address().port+"/";
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,390,768]){
   const ctx=await browser.newContext({viewport:{width,height:780},isMobile:true,hasTouch:true,reducedMotion:"reduce"});
   await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"#home",{waitUntil:"load"});
   await page.locator('#home-view [data-open="words"]').tap();
   await page.waitForFunction(()=>document.getElementById("section-title").textContent==="Games");
   assert.deepEqual(await page.locator("#w-chooser .w-level strong").allInnerTexts(),["📜 Scrolls — start here","Legal Words","Marriage Law Cases","Torts Path","BNS Path","Constitution Path","Contract Path","Family Law Path"]);
   /* Marriage Law Cases: play a full round, answering from the data. */
   await page.locator('#w-chooser [data-marriage]').tap();
   assert.match(await page.locator(".mlc .cw-title").innerText(),/Marriage Law Cases/);
   const mBefore=await page.evaluate(()=>window.LawPoints.total());
   const bars=page.locator(".mlc .cw-bar-btn");
   assert.ok(await bars.count()>=9,"Topic bars");
   assert.doesNotMatch(await page.locator(".mlc .cw-bars").innerText(),/\d/,"No counts on topics");
   const bh=await bars.first().boundingBox();assert.ok(bh.height>=60&&bh.width>=Math.min(width,650)-40,"Bars are large and full width");
   await page.locator(".mlc .cw-bar-btn",{hasText:"All cases"}).tap();
   let mRight=0;
   for(let i=0;i<8;i++){
    await page.locator(".mlc-option").first().waitFor();
    const want=await page.evaluate(()=>{const f=document.querySelector(".mlc-facts").textContent;const c=window.MARRIAGE_CASES.find(x=>x.facts===f);return c.options[c.answer];});
    const opts=page.locator(".mlc-option");const n=await opts.count();let tapped=false;
    for(let k=0;k<n;k++){const t=await opts.nth(k).innerText();if((i%3===0)?t!==want:t===want){await opts.nth(k).tap();tapped=true;break;}}
    assert.ok(tapped);if(i%3!==0)mRight++;
    assert.ok(await page.locator(".mlc .cw-explain").isVisible(),"Why panel shows");
    const hrefs=await page.locator(".mlc .cw-explain .cw-link").evaluateAll(a=>a.map(x=>x.href));
    assert.ok(hrefs.every(h=>h.startsWith("https://indiankanoon.org/search/?formInput=")),"Source links go to Indian Kanoon search");
    if(i===0){const bad=await page.evaluate(()=>[...document.querySelectorAll(".mlc-option,.mlc .cw-primary")].map(e=>e.getBoundingClientRect()).filter(r=>r.height<44||r.right>innerWidth+1).length);assert.equal(bad,0,width+"px marriage control size");}
    await page.locator(".mlc .cw-card .cw-primary").tap();
   }
   assert.match(await page.locator(".mlc .cw-score").innerText(),new RegExp("^"+mRight+"/8"));
   assert.equal(await page.evaluate(()=>window.LawPoints.total())-mBefore,mRight*3);
   await page.locator("#back-home").tap();
   assert.equal(await page.locator("#w-chooser").isVisible(),true);
   assert.deepEqual(errors,[]);
   if(width===390&&process.env.SHOT){await page.locator('#w-chooser [data-marriage]').tap();await page.locator(".mlc .cw-bar-btn",{hasText:"All cases"}).tap();await page.locator(".mlc-option").first().tap();await page.screenshot({path:process.env.SHOT,fullPage:true});}
   await ctx.close();
  }
  { const ctx=await browser.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
    const page=await ctx.newPage();await page.goto(base+"#marriage",{waitUntil:"load"});
    await page.locator(".mlc .cw-title").waitFor();assert.equal(await page.locator(".mlc").isVisible(),true,"#marriage opens the game directly");
    assert.equal(await page.locator("#w-chooser").isVisible(),false);
    /* Leaving mid-round and starting again must not replay the same opening cases. */
    const firsts=[];
    for(let k=0;k<4;k++){
     await page.locator(".mlc .cw-bar-btn",{hasText:"All cases"}).tap();
     await page.locator(".mlc-facts").waitFor();firsts.push(await page.locator(".mlc-facts").innerText());
     await page.getByRole("button",{name:"← Games"}).tap();
     await page.locator('#w-chooser [data-marriage]').tap();
    }
    assert.equal(new Set(firsts).size,4,"Each fresh start opens with a different case");
    await ctx.close(); }
  { /* Paper & pen theme: on by default, fonts self-hosted, switch in Settings persists. */
    const ctx=await browser.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true});await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
    const page=await ctx.newPage();await page.goto(base+"#settings",{waitUntil:"load"});
    assert.equal(await page.evaluate(()=>document.documentElement.classList.contains("paper")),true,"Paper style is on by default");
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.evaluate(()=>document.fonts.check('16px "Patrick Hand"')),true,"Handwriting fonts load from the app itself");
    await page.locator("#settings-paper").uncheck();
    assert.equal(await page.evaluate(()=>document.documentElement.classList.contains("paper")),false);
    await page.reload({waitUntil:"load"});
    assert.equal(await page.evaluate(()=>document.documentElement.classList.contains("paper")),false,"Choice survives reload");
    assert.equal(await page.locator("#settings-paper").isChecked(),false);
    await page.locator("#settings-paper").check();
    assert.equal(await page.evaluate(()=>document.documentElement.classList.contains("paper")),true);
    await ctx.close(); }
  console.log("Games checks passed at 320, 390 and 768px: chooser and Marriage Law round, explanations, points, revisit list and Back.");
 }finally{await browser.close();server.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;server.close();});
