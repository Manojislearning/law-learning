/* Test helper: mark beginner scrolls as already seen, so game tests are not covered by the scroll
   that opens by itself the first time. Pass ids to leave unseen. */
"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
function seenStore(except=[]){
 const ctx={window:{}};
 for(const f of ["lesson-scroll-torts.js","lesson-scroll-torts-2.js","lesson-scroll-bns.js","lesson-scroll-bns-2.js","lesson-scroll-bns-3.js","lesson-scroll-constitution.js","lesson-scroll-constitution-2.js","lesson-scroll-constitution-3.js","lesson-scroll-constitution-4.js","lesson-scroll-contract.js","lesson-scroll-family.js","lesson-scroll-gaps.js","case-scroll-torts.js","case-scroll-torts-2.js","case-scroll-bns.js","case-scroll-bns-2.js","case-scroll-bns-3.js","case-scroll-constitution.js","case-scroll-constitution-2.js","case-scroll-constitution-3.js","case-scroll-constitution-4.js","case-scroll-contract.js","case-scroll-family.js","case-scroll-gaps.js"])
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,"..",f),"utf8"),ctx);
 const out={};for(const id of Object.keys(ctx.window.LESSON_SCROLLS))if(!except.includes(id))out[id]="2026-01-01";
 return JSON.stringify(out);
}
async function markScrollsSeen(ctx,except){
 await ctx.addInitScript(s=>{try{if(!localStorage.getItem("law-learning-scroll-seen-v1"))localStorage.setItem("law-learning-scroll-seen-v1",s);}catch(e){}},seenStore(except));
}
module.exports={seenStore,markScrollsSeen};
