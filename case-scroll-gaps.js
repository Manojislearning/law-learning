/* Case Stories v101 — syllabus gap cases (Stage 10): 2 Torts cases.
   Facts follow torts-path-data.js and family-path-data.js. Not legal advice.
   Keys: "case-<Case Book id>" (added to the Case Book in v101). */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
function T(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:"Law of Torts",year:year,court:court,cards:cards};}

T("lumley","Lumley v Gye",1853,"Court of Queen's Bench, England",[
 {k:"casehead",name:"Lumley v Gye",year:"1853 ((1853) 2 E & B 216)",court:"Court of Queen's Bench, England",subject:"Torts — Inducing breach of contract",p:"Can you sue the person who made someone break a contract with you?"},
 {k:"story",e:"🎭",tag:"Scene 1 · London, 1852",h:"A star signs up",lines:[
  "Lumley runs Her Majesty's Theatre in London.",
  "He signs the famous opera singer Johanna Wagner to sing only at his theatre for a season."]},
 {k:"story",e:"💰",tag:"Scene 2",h:"A rival steps in",lines:[
  "Gye runs the rival Covent Garden theatre.",
  "He offers Wagner more money to break her contract and sing for him instead.",
  "She agrees. Lumley loses his star."]},
 {k:"think",q:"Lumley can sue Wagner for breach of contract. But can he sue Gye, who was never a party to the contract?",a:"Yes. A person who knowingly and intentionally persuades someone to break a contract commits a tort against the other party to the contract."},
 {k:"big",e:"⚖️",h:"The decision",p:["Knowingly inducing a breach of contract is a tort.","The inducer can be sued, though he was not a party to the contract."]},
 {k:"compare",h:"Who can Lumley sue?",cols:["Wagner","Gye"],rows:[
  ["Wrong","Breach of contract","Tort: inducing the breach"],
  ["Why","She broke her promise","He knowingly persuaded her"]]},
 {k:"check",q:"Was Gye liable though he had no contract with Lumley?",o:["Yes — in tort","No — no privity"],a:0,
  yes:"Correct.",no:"Not quite. Tort liability does not need privity of contract."},
 {k:"exam",h:"Use it in your exam",line:"In Lumley v Gye (1853), the defendant, a rival theatre manager, persuaded an opera singer to break her exclusive contract with the plaintiff. The court held that knowingly and intentionally inducing a breach of contract is an actionable tort, even though the defendant was not a party to the contract.",tip:"The leading case on inducing breach of contract."},
 {k:"end",h:"Remember",line:"Lure away a contracted party knowingly — and you are liable in tort."}
]);

T("quinn","Quinn v Leathem",1901,"House of Lords",[
 {k:"casehead",name:"Quinn v Leathem",year:"1901 ([1901] AC 495)",court:"House of Lords",subject:"Torts — Conspiracy to injure",p:"When does a group's pressure become a tort?"},
 {k:"story",e:"🥩",tag:"Scene 1 · Lisburn, Ireland",h:"A butcher and his workers",lines:[
  "Leathem, a butcher, employs some workers who are not union members.",
  "Union officials demand that he sack them.",
  "He offers to pay for them to join the union. The officials refuse."]},
 {k:"story",e:"🚫",tag:"Scene 2",h:"Pressure on his customer",lines:[
  "The officials tell Leathem's main customer to stop buying his meat.",
  "Otherwise, the customer's own union workers will strike.",
  "The customer stops buying. Leathem loses business."]},
 {k:"think",q:"Were the officials protecting workers' interests, or out to injure Leathem?",a:"The House of Lords found their main purpose was to injure Leathem — he had even offered to have his workers join. A combination with the main purpose of injuring someone, causing damage, is actionable conspiracy."},
 {k:"big",e:"⚖️",h:"The decision",p:["The officials were liable for conspiracy to injure.","Their main purpose was to harm Leathem, not to protect a legitimate interest."]},
 {k:"compare",h:"Compare Crofter (1942)",cols:["Quinn v Leathem","Crofter"],rows:[
  ["Main purpose","To injure the plaintiff","To protect a local trade"],
  ["Liable?","Yes","No"]]},
 {k:"check",q:"What decided the case?",o:["The main purpose of the combination","The number of officials"],a:0,
  yes:"Correct.",no:"Not quite. Purpose, not numbers, decided it."},
 {k:"exam",h:"Use it in your exam",line:"In Quinn v Leathem (1901), union officials induced a butcher's main customer to stop dealing with him by threatening a strike, after he refused to dismiss non-union workers. The House of Lords held them liable for conspiracy, since the main purpose of their combination was to injure the plaintiff rather than to protect a legitimate interest.",tip:"Contrast with Crofter (1942) and Mogul Steamship (1892)."},
 {k:"end",h:"Remember",line:"Combine to injure = conspiracy; combine to protect a lawful interest = no tort."}
]);

})(window);
