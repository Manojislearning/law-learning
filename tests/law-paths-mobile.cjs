/* Law Paths v82: Chromium mobile checks for BNS Path and Constitution Path — open from Games, play a lesson, points, unlock, deep link. */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const {chromium}=require("playwright");
const {markScrollsSeen}=require("./scroll-seen.cjs");
const root=path.resolve(__dirname,"..");
const mime={".html":"text/html;charset=utf-8",".js":"text/javascript;charset=utf-8",".css":"text/css;charset=utf-8",".json":"application/json",".svg":"image/svg+xml",".webmanifest":"application/manifest+json",".png":"image/png",".woff":"font/woff"};
const server=http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,"http://x").pathname);}catch{res.writeHead(400);res.end();return;}
 const f=path.resolve(root,"."+(p==="/"?"/index.html":p));if(!f.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
 fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);res.end();return;}res.writeHead(200,{"content-type":mime[path.extname(f)]||"application/octet-stream","cache-control":"no-store"});res.end(b);});});

/* Answer the question on screen correctly. */
async function answer(page,id,right=true){
 return page.evaluate(([id,right])=>{
  const D=window.LAW_PATHS.find(p=>p.id===id).data,card=document.querySelector(".tp:not([hidden]) .tp-card");
  const qText=card.querySelector(".tp-q").textContent,label=card.querySelector(".cw-subject").textContent;
  const all=D.units.flatMap(u=>u.lessons.flatMap(l=>l.qs));
  if(label==="Tap the matching pairs"){
   const btns=[...card.querySelectorAll(".tp-m")];
   const q=all.find(x=>x.t==="match"&&x.q===qText&&btns.some(b=>b.textContent===x.pairs[0][0]));
   const btn=t=>btns.find(b=>b.textContent===t&&!b.disabled);
   q.pairs.forEach(p=>{btn(p[0]).click();btn(p[1]).click();});
   return "match";
  }
  const isFill=label==="Fill in the blank";
  const q=all.find(x=>isFill?x.t==="fill"&&qText.startsWith(x.q.split("___")[0])&&qText.endsWith(x.q.split("___")[1]):x.t!=="match"&&x.q===qText);
  const want=q.t==="tf"?(q.a?"True":"False"):q.o[q.a];
  [...card.querySelectorAll(".tp-options .tp-option")].find(b=>right?b.textContent===want:b.textContent!==want).click();
  card.querySelector(".tp-check").click();
  window.__lastQ=qText;
  return q.t;
 },[id,right]);
}

async function run(){
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
 const base="http://127.0.0.1:"+server.address().port+"/";
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:780},isMobile:true,hasTouch:true,reducedMotion:"reduce"});await markScrollsSeen(ctx,[]);
   await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"#home",{waitUntil:"load"});
   for(const [id,name,units,key] of [["bns-path","BNS Path",7,"law-learning-bns-path-v1"],["constitution-path","Constitution Path",7,"law-learning-constitution-path-v1"],["contract-path","Contract Path",3,"law-learning-contract-path-v1"],["family-path","Family Law Path",3,"law-learning-family-path-v1"]]){
    await page.locator('#home-view [data-open="words"]').tap();
    await page.locator('#w-chooser [data-path="'+id+'"]').tap();
    const box=page.locator('.tp[aria-label="'+name+' game"]');
    assert.match(await box.locator(".cw-title").innerText(),new RegExp(name));
    assert.equal(await box.locator(".tp-unit").count(),units,name+" units");
    const lessons=await box.locator(".tp-node").count();
    assert.equal(await box.locator(".tp-node.is-locked").count(),lessons-1,"only first lesson open");
    const overflow=await page.evaluate(()=>[...document.querySelectorAll(".tp:not([hidden]) .tp-node,.tp:not([hidden]) .tp-node-label")].filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1;}).length);
    assert.equal(overflow,0,width+"px path fits");
    const before=await page.evaluate(()=>window.LawPoints.total());
    await box.locator(".tp-node.is-current").tap();
    await box.getByRole("button",{name:"Start lesson →"}).tap();
    let steps=0;const seen=new Set();
    while(await box.locator(".tp-card").count()&&steps<20){steps++;seen.add(await answer(page,id));await box.locator(".tp-continue").tap();}
    assert.ok(seen.size>=3,"mixed types "+[...seen]);
    assert.match(await box.locator(".cw-title").innerText(),/Lesson complete/);
    assert.equal(await page.evaluate(()=>window.LawPoints.total())-before,15,"10 + 5 perfect points");
    await box.getByRole("button",{name:"Back to path"}).tap();
    assert.equal(await box.locator(".tp-node.is-done").count(),1);
    assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).xp,key),15);
    await page.locator("#back-home").tap();
    await page.locator("#back-home").tap();
   }
   assert.equal(await page.evaluate(()=>localStorage.getItem("law-learning-torts-path-v1")),null,"Torts progress untouched");
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  /* v83: a missed question is remembered and comes first in practice. */
  { const ctx=await browser.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true,reducedMotion:"reduce"});await markScrollsSeen(ctx,[]);await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
    const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
    await page.goto(base+"#contractpath",{waitUntil:"load"});
    const box=page.locator('.tp[aria-label="Contract Path game"]');
    await box.locator(".tp-node.is-current").tap();await box.getByRole("button",{name:"Start lesson →"}).tap();
    let missed=null;
    while(await box.locator(".tp-card").count()){
     const label=await box.locator(".tp-card .cw-subject").textContent();
     const wrong=!missed&&label!=="Tap the matching pairs";
     await answer(page,"contract-path",!wrong);
     if(wrong)missed=await page.evaluate(()=>window.__lastQ);
     await box.locator(".tp-continue").tap();
    }
    await box.getByRole("button",{name:"Back to path"}).tap();
    assert.match(await box.locator(".tp-practise").innerText(),/Practise mistakes \(1\)/);
    await box.locator(".tp-practise").tap();
    assert.equal(await box.locator(".tp-card .tp-q").textContent(),missed,"missed question comes first");
    while(await box.locator(".tp-card").count()){await answer(page,"contract-path",true);await box.locator(".tp-continue").tap();}
    await box.getByRole("button",{name:"Back to path"}).tap();
    assert.match(await box.locator(".tp-practise").innerText(),/Practise old lessons/);
    assert.deepEqual(errors,[]);
    await ctx.close(); }
  for(const [hash,name] of [["bnspath","BNS Path"],["conpath","Constitution Path"],["contractpath","Contract Path"],["familypath","Family Law Path"]]){
   const ctx=await browser.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true});await markScrollsSeen(ctx,[]);await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   const page=await ctx.newPage();await page.goto(base+"#"+hash,{waitUntil:"load"});
   const box=page.locator('.tp[aria-label="'+name+' game"]');
   await box.locator(".cw-title").waitFor();assert.equal(await box.isVisible(),true,"#"+hash+" opens the path directly");
   if(process.env.SHOT){await page.screenshot({path:process.env.SHOT.replace(".png","-"+hash+".png")});
    await box.locator(".tp-node.is-current").tap();await box.getByRole("button",{name:"Start lesson →"}).tap();await page.screenshot({path:process.env.SHOT.replace(".png","-"+hash+"-q.png"),fullPage:true});}
   await ctx.close();
  }
 }finally{await browser.close();server.close();}
}
run().then(()=>console.log("Law Paths mobile checks passed"),e=>{console.error(e);process.exit(1);});
