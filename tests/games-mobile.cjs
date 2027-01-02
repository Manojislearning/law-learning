/* Games v108: the Games card opens straight into Legal Words; no other game shows in the chooser. */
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
 try{
  for(const width of [320,390]){
   const ctx=await browser.newContext({viewport:{width,height:740},hasTouch:true,isMobile:true,serviceWorkers:"block"});
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base);
   await page.locator('#home-view [data-open="words"]').tap();
   await page.waitForSelector(".wl .wl-tile");
   assert.equal(await page.locator("#w-chooser").isVisible(),false);
   await page.locator("#back-home").tap();await page.waitForSelector("#home-view.active");
   /* Opening #words directly shows one entry: Legal Words. */
   await page.goto(base+"#words");await page.waitForSelector("#w-chooser .wl-entry");
   const shown=await page.locator("#w-chooser > *").evaluateAll(n=>n.filter(x=>getComputedStyle(x).display!=="none").map(x=>x.innerText.replace(/\s*→\s*$/,"").trim()));
   assert.deepEqual(shown,["Legal Words"]);
   assert.deepEqual(errors,[]);
   await ctx.close();
  }
  console.log("Games mobile checks passed: Legal Words only.");
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
