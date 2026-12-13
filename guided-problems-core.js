/* Guided Problems store v102 — saves only the IDs of guided problems a student has checked, so the
   Case Practice view can show progress. Essays are never stored (the view keeps them in memory). */
(function(root){
"use strict";
var KEY="law-learning-guided-done-v1";
function read(){try{var v=JSON.parse(root.localStorage.getItem(KEY)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}catch(e){return {};}}
function mark(id){
 if(!/^g-[a-z]+-[a-z0-9-]+$/.test(String(id)))return false;
 var d=read();if(d[id])return false;d[id]=1;
 try{root.localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}
 return true;
}
root.LawGuidedStore={key:KEY,done:read,mark:mark};
})(window);
