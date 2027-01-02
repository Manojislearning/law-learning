/* Legal Words v109 on a phone: sections → path of stages → Learn by scrolling → Practice with hearts → Match → Unit test. All open. */
const assert=require("node:assert/strict");
const fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"..");
const types={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".webmanifest":"application/manifest+json",".xml":"application/xml"};
const server=http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,"http://x").pathname);}catch{res.writeHead(400);res.end();return;}
 if(p.endsWith("/"))p+="index.html";const f=path.join(root,p);if(!f.startsWith(root)){res.writeHead(403);res.end();return;}
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return;}res.writeHead(200,{"content-type":types[path.extname(f)]||"application/octet-stream"});res.end(d);});});
(async()=>{
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
 const base="http://127.0.0.1:"+server.address().port+"/";
 const browser=await chromium.launch();
 /* Answer the current question correctly using the page's own answer data is not exposed, so pick by the word list. */
 async function answer(page,ok){
  const q=await page.evaluate(()=>{const kind=document.querySelector(".wlx-kind")?.textContent,q=document.querySelector(".wlx-q")?.textContent,o=[...document.querySelectorAll(".wlx-opt")].map(b=>b.textContent);return {kind,q,o};});
  const idx=await page.evaluate(({q,o,ok})=>{
   const W=[];window.LawWordCourse.sections.forEach(s=>s.units.forEach(u=>u.words.forEach(w=>W.push(w))));
   const short=m=>{m=String(m||"").trim();if(m.length<=90)return m;const c=m.slice(0,88),sp=c.lastIndexOf(" ");return c.slice(0,sp>40?sp:88).replace(/[,;:]$/,"")+"…";};
   let right=-1;
   const mq=q.match(/^What does ‘(.+)’ mean\?$/);if(mq){const w=W.find(x=>x.w===mq[1]);right=o.indexOf(short(w.m));}
   const wq=q.match(/^Which word means: (.+)$/s);if(wq){right=o.findIndex(x=>W.some(w=>w.w===x&&short(w.m)===wq[1]));}
   const tq=q.match(/^True or false\? ‘(.+)’ means: (.+)$/s);if(tq){const w=W.find(x=>x.w===tq[1]);right=short(w.m)===tq[2]?0:1;}
   const fq=q.match(/^Fill the gap: (.+)$/s);if(fq){right=o.findIndex(x=>{const w=W.find(y=>y.w===x);return w&&w.ex&&w.ex.replace(new RegExp("\\b"+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i"),"____")===fq[1];});}
   if(right<0)return -1;return ok?right:(right+1)%o.length;
  },{q:q.q,o:q.o,ok});
  return idx;
 }
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:740},hasTouch:true,isMobile:true,serviceWorkers:"block"});
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.addInitScript(()=>{});
   await page.goto(base);
   await page.locator('#home-view [data-open="words"]').tap();
   await page.waitForSelector(".wl .wl-section");
   const info=await page.evaluate(()=>({sections:window.LawWordCourse.sections.length,words:window.LawWordCourse.count(),ids:window.LawWordCourse.sections.map(s=>s.id)}));
   assert.ok(info.words>=550,"all word sources are in the course: "+info.words);
   assert.ok(info.ids.includes("adv")&&info.ids.includes("cf-law")&&info.ids.includes("cf-writing"),"difficult and confusing words included");
   assert.equal(await page.locator(".wl-section").count(),info.sections);
   await page.locator('.wl-section[data-section="basic"]').tap();
   await page.waitForSelector(".wl-node");
   assert.equal(await page.locator(".wl-node:disabled").count(),0,"all stages open");
   const first=await page.evaluate(()=>window.LawWordCourse.stagesOf(window.LawWordCourse.sections.find(s=>s.id==="basic").units[0]).map(s=>s.t));
   assert.deepEqual(first.slice(0,2),["learn","practice"]);assert.deepEqual(first.slice(-2),["match","test"]);
   /* Learn: no tap-to-reveal chips; aids are cards you scroll through. */
   await page.locator(".wl-node").first().tap();
   await page.waitForSelector(".wlx .wlx-word");
   assert.equal(await page.locator(".wlx .wl-chip").count(),0);
   assert.ok(await page.locator(".wlx .wlx-aid").count()>=4,"aid cards shown in the scroll");
   /* v110: each card fills the screen, one per swipe; no voice buttons. */
   const sizes=await page.evaluate(()=>{const s=document.querySelector(".wlx-scroll");return {sh:s.clientHeight,cards:[...s.querySelectorAll(".wlx-card")].slice(0,3).map(c=>c.getBoundingClientRect().height)};});
   assert.ok(sizes.sh>500&&sizes.cards.every(h=>Math.abs(h-sizes.sh)<2),"full-screen cards "+JSON.stringify(sizes));
   assert.equal(await page.locator(".wlx").evaluate(n=>n.textContent.includes("🔊")),false);
   await page.evaluate(()=>{const s=document.querySelector(".wlx-scroll");s.scrollTop=s.scrollHeight;s.dispatchEvent(new Event("scroll"));});
   await page.locator(".wlx-end .wlx-go").tap();
   /* Practice: one wrong answer costs a heart and comes back. */
   await page.waitForSelector(".wlx-q");
   let n=0,wrongDone=false;
   while(await page.locator(".wlx-q").count()&&n<40){
    let idx=await answer(page,wrongDone);if(idx<0)idx=0;
    await page.locator(".wlx-opt").nth(idx).tap();
    const before=await page.locator(".wlx-foot .wlx-go").boundingBox();
    await page.locator(".wlx-foot .wlx-go").tap();
    const after=await page.locator(".wlx-foot .wlx-go").boundingBox();
    assert.ok(Math.abs(before.y-after.y)<1&&Math.abs(before.x-after.x)<1,"Check/Continue button stays in one place");
    await page.locator(".wlx-foot .wlx-go").tap();
    if(!wrongDone){wrongDone=true;assert.match(await page.locator(".wlx-hearts").innerText(),/2/);}
    n++;
   }
   await page.waitForSelector(".wlx-stars");
   assert.match(await page.locator(".wlx-body").innerText(),/Stage cleared/);
   const fits=await page.evaluate(()=>document.querySelector(".wlx").scrollWidth<=innerWidth+1);assert.ok(fits);
   if(width===390)await page.screenshot({path:"/tmp/wl-done.png"});
   await page.locator(".wlx-back").tap();
   assert.equal(await page.locator(".wl-node.is-done").count(),2);
   /* Match stage of unit 1. */
   const matchIdx=first.indexOf("match");
   await page.locator(".wl-road").first().locator(".wl-node").nth(matchIdx).tap();
   await page.waitForSelector(".wlx-match");
   while(await page.locator(".wlx-match").count()){
    const pairs=await page.evaluate(()=>{const W={};window.LawWordCourse.sections.find(s=>s.id==="basic").units[0].words.forEach(w=>W[w.w]=w);return [...document.querySelectorAll(".wlx-tile-w:not(:disabled)")].map(b=>b.textContent);});
    if(!pairs.length){await page.waitForTimeout(400);continue;}
    const w=pairs[0];
    const wi=await page.evaluate(w=>[...document.querySelectorAll(".wlx-tile-w")].findIndex(b=>b.textContent===w&&!b.disabled),w);
    await page.locator(".wlx-tile-w").nth(wi).tap();
    const mi=await page.evaluate(w=>{const x=window.LawWordCourse.sections.find(s=>s.id==="basic").units[0].words.find(y=>y.w===w);const short=m=>{m=String(m||"").trim();if(m.length<=90)return m;const c=m.slice(0,88),sp=c.lastIndexOf(" ");return c.slice(0,sp>40?sp:88).replace(/[,;:]$/,"")+"…";};return [...document.querySelectorAll(".wlx-tile-m")].findIndex(b=>b.textContent===short(x.m)&&!b.disabled);},w);
    await page.locator(".wlx-tile-m").nth(mi).tap();
    await page.waitForTimeout(60);
    if(await page.locator(".wlx-stars").count())break;
   }
   await page.waitForSelector(".wlx-stars");
   assert.match(await page.locator(".wlx-body").innerText(),/All matched/);
   await page.locator(".wlx-back").tap();
   /* Back: path → sections → home. */
   await page.locator("#back-home").tap();await page.waitForSelector(".wl-section");
   await page.locator("#back-home").tap();await page.waitForSelector("#home-view.active");
   const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("law-learning-word-course-v1")));
   assert.ok(saved.xp>=30&&Object.keys(saved.stars).length>=3&&saved.streak.count===1);
   await page.goto(base+"#words");await page.locator('#w-chooser [data-wordlevels]').tap();
   await page.waitForSelector(".wl-review");
   if(width===390){await page.screenshot({path:"/tmp/wl-home.png"});await page.locator('.wl-section[data-section="cf-law"]').tap();await page.waitForTimeout(300);await page.screenshot({path:"/tmp/wl-path.png"});}
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log("Legal Words mobile checks passed at 320 and 390px: sections, open path, scroll-to-learn, hearts, match, XP, streak, mistakes review, back.");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
