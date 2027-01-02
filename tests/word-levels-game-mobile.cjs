/* Word Levels on a phone: map → one word per screen with tap-to-open aids → 8-question check → stars. */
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
   await markScrollsSeen(ctx,[]);
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"#words");
   await page.locator('#w-chooser [data-wordlevels]').tap();
   const wl=page.locator(".wl");
   assert.equal(await wl.locator(".wl-tile").count(),await page.evaluate(()=>window.LAW_WORD_LEVELS.length));
   await wl.locator(".wl-tile").first().tap();
   const L=await page.evaluate(()=>window.LAW_WORD_LEVELS[0]);
   /* One word per screen: word, meaning, chips; no aid text until tapped. */
   assert.equal(await wl.locator(".wl-word").innerText(),L.words[0].w);
   assert.equal(await wl.locator(".wl-meaning").innerText(),L.words[0].m);
   assert.equal(await wl.locator(".wl-aid").isVisible(),false);
   const chips=wl.locator(".wl-chip");assert.ok(await chips.count()>=2);
   await chips.first().tap();
   assert.equal(await wl.locator(".wl-aid").isVisible(),true);
   /* Screen stays short: no page scroll needed for the card. */
   const h=await page.evaluate(()=>document.querySelector(".wl-card").getBoundingClientRect().bottom);
   assert.ok(h<740,"card fits on one screen at "+width+": "+h);
   for(let i=1;i<8;i++)await wl.locator(".wl-next").tap();
   assert.match(await wl.locator(".wl-next").innerText(),/Quick check/);
   await wl.locator(".wl-next").tap();
   /* Answer all 8 correctly. */
   for(let i=0;i<8;i++){
    const q=await page.evaluate(()=>({word:document.querySelector(".wl-q .wl-word")?.textContent||null,text:document.querySelector(".wl-q .wl-qtext")?.textContent||null}));
    const w=L.words.find(x=>x.w===q.word||x.m===q.text);assert.ok(w,"question maps to a word");
    await wl.locator(".wl-opt",{hasText:q.word?w.m:w.w}).first().tap();
    assert.match(await wl.locator(".wl-fb").innerText(),/Right/);
    await wl.locator(".wl-next").tap();
   }
   assert.equal(await wl.locator(".wl-stars").innerText(),"★★★");
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("law-learning-word-levels-v1")).stars.b1),3);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
   assert.ok(overflow<=1,"overflow "+overflow);
   /* Back returns to the map, then to the chooser. */
   await page.locator("#back-home").tap();
   assert.equal(await wl.locator(".wl-list").isVisible(),true);
   await page.locator("#back-home").tap();
   assert.equal(await page.locator("#w-chooser").isVisible(),true);
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log("Word Levels mobile checks passed at 320 and 390px: one word per screen, aids on tap, 8-question check, stars saved, Back works");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
