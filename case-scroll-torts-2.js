/* Case Stories v86 — Law of Torts, part 2 (Units 3–5 cases).
   Same pattern as case-scroll-torts.js. Facts follow the Case Book (cases-data.js). Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:"Law of Torts",year:year,court:court,cards:cards};}

C("donoghue","Donoghue v Stevenson",1932,"House of Lords",[
 {k:"casehead",name:"Donoghue v Stevenson",year:"1932",court:"House of Lords",subject:"Torts — Negligence",p:"The snail in the bottle that changed the law of the world."},
 {k:"story",e:"☕",tag:"Scene 1 · A café in Paisley, Scotland, 1928",h:"A treat from a friend",lines:[
  "Mrs May Donoghue meets a friend at a café.",
  "The friend buys her a ginger beer.",
  "The bottle is dark brown glass. Nobody can see inside."]},
 {k:"story",e:"🐌",tag:"Scene 2",h:"The snail",lines:[
  "She drinks some of it.",
  "When the rest is poured out, a decomposed snail slides into her glass.",
  "She falls ill.",
  "But her friend bought the drink — she had no contract with anyone."]},
 {k:"think",q:"No contract with the café or the maker. Can she sue the maker, Stevenson?",a:"Yes. The House of Lords said a manufacturer owes a duty of care to the final consumer, contract or no contract. This created the modern law of negligence."},
 {k:"big",e:"⚖️",h:"The decision",p:["The maker owed her a duty of care.","Lord Atkin gave the 'neighbour principle'."]},
 {k:"word",w:"Neighbour principle",say:"",parts:[["neighbour","anyone closely affected by your act"]],means:"Take reasonable care not to harm people so closely affected by your acts that you should have them in mind.",ex:"Lord Atkin: you must not injure your 'neighbour'.",hook:"The person who drinks your bottled drink is your 'neighbour' — even if you never meet."},
 {k:"word",w:"Privity of contract",say:"PRIV-i-tee",parts:[["privity","private link"]],means:"Only parties to a contract can sue on it. Donoghue had no such link — so tort was her only route.",hook:"No contract? Tort can still help."},
 {k:"reveal",h:"Why so famous?",hint:"Tap each",items:[
  ["Before 1932","No contract usually meant no case against a maker."],
  ["After 1932","Makers everywhere owe care to consumers. Courts across the world follow it."]]},
 {k:"check",q:"What did Donoghue v Stevenson create?",o:["The neighbour principle of negligence","The rule of strict liability"],a:0,
  yes:"Correct.",no:"Not quite. Strict liability is Rylands v Fletcher."},
 {k:"exam",h:"Use it in your exam",line:"In Donoghue v Stevenson, the plaintiff found a decomposed snail in an opaque ginger-beer bottle bought by a friend; the manufacturer was held to owe her a duty of care despite no contract. Lord Atkin's neighbour principle is the foundation of modern negligence.",tip:"Start every negligence answer with this case."},
 {k:"end",h:"Remember",line:"Snail in a bottle → makers owe care to every consumer."}
]),

C("byrne","Byrne v Boadle",1863,"Court of Exchequer, England",[
 {k:"casehead",name:"Byrne v Boadle",year:"1863",court:"Court of Exchequer, England",subject:"Torts — Res ipsa loquitur",p:"The barrel that told its own story."},
 {k:"story",e:"🛢️",tag:"Scene 1 · A street in England",h:"A normal walk",lines:[
  "Byrne is walking along the street.",
  "He passes Boadle's warehouse, where flour is stored.",
  "Suddenly, a heavy barrel of flour falls from an upper window."]},
 {k:"story",e:"🤕",tag:"Scene 2",h:"No proof",lines:[
  "The barrel hits Byrne and injures him.",
  "He sues Boadle.",
  "But he cannot say HOW the barrel fell. He couldn't see inside."]},
 {k:"think",q:"Byrne has no proof of carelessness. Should he lose?",a:"No. Barrels don't fall out of windows unless someone was careless. The thing speaks for itself. Negligence is presumed, and it is for Boadle to explain."},
 {k:"big",e:"⚖️",h:"The decision",p:["Byrne won.","The accident itself was evidence of negligence."]},
 {k:"word",w:"Res ipsa loquitur",say:"rays IP-sa LOK-wi-tur",parts:[["res","the thing"],["ipsa","itself"],["loquitur","speaks"]],means:"The thing speaks for itself.",hook:"The barrel 'talks': 'Someone was careless with me.'"},
 {k:"word",w:"Burden of proof",say:"",parts:[["burden","load, duty"],["proof","showing it is true"]],means:"Who has to prove something. Here it shifts to the defendant to explain.",hook:"Normally the plaintiff carries the load. Res ipsa moves it to the defendant."},
 {k:"check",q:"Why didn't Byrne need to prove how the barrel fell?",o:["Barrels don't fall without carelessness","Boadle admitted it"],a:0,
  yes:"Correct.",no:"Not quite. Boadle did not admit it. The accident itself spoke."},
 {k:"exam",h:"Use it in your exam",line:"In Byrne v Boadle, a barrel of flour fell from the defendant's warehouse window onto the plaintiff; negligence was presumed under res ipsa loquitur, as such accidents do not ordinarily happen without negligence.",tip:"Pair with MCD v Subhagwanti (Indian example)."},
 {k:"end",h:"Remember",line:"Falling barrel = the thing speaks for itself."}
]),

C("subhagwanti","Municipal Corporation of Delhi v Subhagwanti",1966,"Supreme Court of India",[
 {k:"casehead",name:"Municipal Corporation of Delhi v Subhagwanti",year:"1966 (AIR 1966 SC 1750)",court:"Supreme Court of India",subject:"Torts — Res ipsa loquitur in India",p:"The clock tower that fell in Chandni Chowk."},
 {k:"story",e:"🕰️",tag:"Scene 1 · Chandni Chowk, Delhi",h:"An old clock tower",lines:[
  "A clock tower stands in the busy Chandni Chowk market.",
  "It is about 80 years old.",
  "It is owned and controlled by the Municipal Corporation of Delhi."]},
 {k:"story",e:"💔",tag:"Scene 2",h:"The collapse",lines:[
  "One day, the tower suddenly collapses.",
  "Several people below are killed.",
  "Their families sue the Corporation."]},
 {k:"think",q:"Nobody can show exactly what was wrong inside the tower. Who wins?",a:"The families. A well-kept tower does not fall by itself, and the Corporation controlled it. Res ipsa loquitur applied, and the Corporation couldn't show it took proper care."},
 {k:"big",e:"⚖️",h:"The decision",p:["The Corporation was liable.","An owner of a building next to a public road must keep it safe."]},
 {k:"reveal",h:"The two conditions — check them",hint:"Tap each",items:[
  ["Towers don't fall without carelessness?","Yes. Proper inspection would show weakness."],
  ["Under the Corporation's control?","Yes. It owned and maintained the tower."]]},
 {k:"check",q:"Which idea did the Supreme Court apply?",o:["Res ipsa loquitur","Volenti non fit injuria"],a:0,
  yes:"Correct.",no:"Not quite. The people below never agreed to any risk."},
 {k:"exam",h:"Use it in your exam",line:"In MCD v Subhagwanti, the collapse of an 80-year-old clock tower in Chandni Chowk killed several people; the Corporation was liable, as res ipsa loquitur applied and it failed to show it had taken reasonable care.",tip:"The Indian case for res ipsa loquitur."},
 {k:"end",h:"Remember",line:"Old tower falls → the owner must explain → Corporation liable."}
]),

C("polemis","Re Polemis and Furness, Withy & Co",1921,"Court of Appeal, England",[
 {k:"casehead",name:"Re Polemis",year:"1921",court:"Court of Appeal, England",subject:"Torts — Remoteness (old test)",p:"One dropped plank, one destroyed ship."},
 {k:"story",e:"🚢",tag:"Scene 1 · A port in Morocco",h:"Unloading the ship",lines:[
  "A ship carrying tins of petrol is being unloaded.",
  "Some tins have leaked. Petrol vapour fills the hold.",
  "Workers place planks across the opening."]},
 {k:"story",e:"🔥",tag:"Scene 2",h:"One spark",lines:[
  "A worker carelessly knocks a plank into the hold.",
  "As it falls, it causes a spark.",
  "The vapour catches fire. The whole ship burns and is lost."]},
 {k:"think",q:"Nobody expected a falling plank to cause a fire. Must they pay for the whole ship?",a:"In 1921, yes. The court said a wrongdoer is liable for ALL direct consequences of his negligent act, whether foreseeable or not."},
 {k:"big",e:"⚖️",h:"The decision",p:["Liable for the entire ship.","Test: all direct consequences."]},
 {k:"word",w:"Direct consequence",say:"",parts:[["direct","straight, with nothing in between"],["consequence","result"]],means:"A result that flows straight from the act, without another cause breaking the chain.",hook:"Domino effect: plank → spark → fire → ship lost. All direct."},
 {k:"trap",wrong:"Re Polemis is the test used today.",right:"It was replaced by the Wagon Mound foreseeability test in 1961."},
 {k:"check",q:"The Re Polemis test is…",o:["All direct consequences","Only foreseeable consequences"],a:0,
  yes:"Correct.",no:"Not quite. That is Wagon Mound."},
 {k:"exam",h:"Use it in your exam",line:"In Re Polemis, a plank negligently dropped into a ship's hold caused a spark that ignited petrol vapour and destroyed the ship; the defendants were liable for all direct consequences, foreseeable or not. This test was later rejected in Wagon Mound.",tip:"Always place it before Wagon Mound."},
 {k:"end",h:"Remember",line:"Polemis: Pay for every direct result."}
]),

C("wagonmound","The Wagon Mound",1961,"Privy Council",[
 {k:"casehead",name:"Overseas Tankship v Morts Dock (The Wagon Mound)",year:"1961",court:"Privy Council",subject:"Torts — Remoteness (today's test)",p:"Oil on water that 'couldn't burn' — until it did."},
 {k:"story",e:"🛳️",tag:"Scene 1 · Sydney Harbour, Australia",h:"The oil spill",lines:[
  "A ship named the Wagon Mound is taking on fuel oil.",
  "The crew carelessly lets a lot of oil spill into the harbour.",
  "The oil drifts to a wharf where workers are welding."]},
 {k:"story",e:"🔥",tag:"Scene 2",h:"The fire",lines:[
  "The wharf manager stops the welding and asks: is it safe?",
  "He is told, and believes, that this oil will not catch fire on water.",
  "Days later, hot metal from welding falls on rubbish floating in the oil.",
  "The oil catches fire. The wharf burns."]},
 {k:"think",q:"The oil spill was careless. But nobody could foresee fire. Should the ship owners pay for the fire?",a:"No. The Privy Council said you are liable only for damage of a kind a reasonable person could foresee. Fire damage was not foreseeable."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not liable for the fire damage.","Test: reasonable foreseeability."]},
 {k:"word",w:"Foreseeability",say:"for-see-a-BIL-i-tee",parts:[["fore","before"],["see","see"]],means:"Whether a sensible person could have seen the harm coming.",hook:"Could you SEE it coming BEFORE it came?"},
 {k:"compare",h:"Polemis vs Wagon Mound",cols:["Re Polemis (1921)","Wagon Mound (1961)"],rows:[
  ["Test","All direct results","Only foreseeable results"],
  ["Fire not expected → liable?","Yes","No"],
  ["Used today?","No","Yes"]],tip:"Wagon Mound replaced Polemis."},
 {k:"check",q:"Why were the ship owners not liable for the fire?",o:["Fire was not foreseeable","There was no oil spill"],a:0,
  yes:"Correct.",no:"Not quite. There was a careless spill. The fire was just not foreseeable."},
 {k:"exam",h:"Use it in your exam",line:"In The Wagon Mound, oil negligently spilled in Sydney Harbour later caught fire and damaged a wharf; since fire damage was not reasonably foreseeable, the defendants were not liable. Reasonable foreseeability replaced the direct-consequence test of Re Polemis.",tip:"The main test of remoteness today."},
 {k:"end",h:"Remember",line:"Wagon Mound: pay only for what you could foresee."}
]),

C("rylands","Rylands v Fletcher",1868,"House of Lords",[
 {k:"casehead",name:"Rylands v Fletcher",year:"1868",court:"House of Lords",subject:"Torts — Strict liability",p:"The reservoir that flooded a coal mine."},
 {k:"story",e:"🏗️",tag:"Scene 1 · Lancashire, England",h:"Building a reservoir",lines:[
  "Rylands owns a mill. He needs water.",
  "He hires engineers to build a reservoir on his land.",
  "Under the land are old, hidden mine shafts. The engineers don't seal them."]},
 {k:"story",e:"🌊",tag:"Scene 2",h:"The flood",lines:[
  "The reservoir is filled with water.",
  "The water bursts down through the old shafts.",
  "It floods Fletcher's working coal mine nearby.",
  "Rylands himself did nothing careless."]},
 {k:"think",q:"Rylands wasn't careless. Should he still pay?",a:"Yes. If you bring something dangerous onto your land for a non-natural use and it escapes, you are liable — even without negligence. This is strict liability."},
 {k:"big",e:"⚖️",h:"The decision",p:["Rylands was liable.","The rule of strict liability was born."]},
 {k:"reveal",h:"The three essentials",hint:"Tap each",items:[
  ["Dangerous thing","Water in bulk, likely to do harm if it escapes."],
  ["Escape","It left Rylands' land and reached Fletcher's mine."],
  ["Non-natural use","A big reservoir is a special use, not ordinary use of land."]]},
 {k:"word",w:"Strict liability",say:"",parts:[["strict","no excuses"],["liability","duty to pay"]],means:"Liable without proof of negligence — but five exceptions allowed.",hook:"Keep your dangerous things in, or pay."},
 {k:"reveal",h:"Five exceptions",hint:"Tap to see all",items:[
  ["The five","Plaintiff's own fault, Act of God, act of a stranger, consent, statutory authority."]]},
 {k:"check",q:"Was Rylands careless?",o:["No — still liable","Yes — that's why liable"],a:0,
  yes:"Correct. That's what makes it strict liability.",no:"Not quite. He wasn't careless, and was still liable."},
 {k:"exam",h:"Use it in your exam",line:"In Rylands v Fletcher, water from the defendant's reservoir escaped through disused shafts and flooded the plaintiff's mine; the defendant was liable without negligence. Rule: one who brings a dangerous thing on his land for non-natural use is liable if it escapes, subject to exceptions.",tip:"Then contrast with M.C. Mehta."},
 {k:"end",h:"Remember",line:"Dangerous thing + escape + non-natural use = strict liability."}
]),

C("mcmehta","M.C. Mehta v Union of India (Oleum gas leak)",1987,"Supreme Court of India",[
 {k:"casehead",name:"M.C. Mehta v Union of India (Oleum gas leak)",year:"1987 (AIR 1987 SC 1086)",court:"Supreme Court of India",subject:"Torts — Absolute liability",p:"India makes its own, stricter rule."},
 {k:"story",e:"🏭",tag:"Scene 1 · Delhi, December 1985",h:"A year after Bhopal",lines:[
  "Just one year earlier, the Bhopal gas tragedy had killed thousands.",
  "Now, oleum gas leaks from a Shriram factory in a crowded part of Delhi.",
  "People nearby are affected."]},
 {k:"story",e:"📜",tag:"Scene 2",h:"A public case",lines:[
  "Lawyer M.C. Mehta files a public interest case.",
  "The Supreme Court asks: what rule should apply to hazardous industries in India?",
  "Is the old English rule of Rylands v Fletcher enough?"]},
 {k:"think",q:"Under Rylands, a factory could escape by blaming an Act of God or a stranger. Is that fair for India?",a:"The Court said no. A hazardous industry must pay with NO exceptions at all — absolute liability. And the bigger the enterprise, the bigger the compensation."},
 {k:"big",e:"⚖️",h:"The decision",p:["Absolute liability for hazardous industries.","No exceptions. Compensation linked to the size and capacity of the enterprise."]},
 {k:"word",w:"Absolute liability",say:"",parts:[["absolute","total, complete"],["liability","duty to pay"]],means:"Liable with no exceptions at all.",hook:"ABSOLUTE = 100%. Not even Act of God."},
 {k:"word",w:"Hazardous",say:"HAZ-er-dus",parts:[["hazard","danger"]],means:"Dangerous — likely to cause serious harm.",hook:"Hazard lights on a car = DANGER."},
 {k:"compare",h:"Rylands vs M.C. Mehta",cols:["Rylands (1868)","M.C. Mehta (1987)"],rows:[
  ["Liability","Strict","Absolute"],
  ["Exceptions","Five","None"],
  ["Compensation","Normal","Bigger enterprise, bigger amount"]]},
 {k:"check",q:"Can a hazardous industry plead 'act of a stranger' under M.C. Mehta?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Absolute liability allows no exception."},
 {k:"exam",h:"Use it in your exam",line:"In M.C. Mehta v Union of India (Oleum gas leak), the Supreme Court held that an enterprise engaged in a hazardous or inherently dangerous activity is absolutely liable for harm caused, without any of the Rylands exceptions, and compensation must correlate with its size and capacity.",tip:"Write 'India moved beyond Rylands v Fletcher'."},
 {k:"end",h:"Remember",line:"Hazardous industry in India = pays, no excuses."}
]),

C("stephens","Stephens v Myers",1830,"Nisi Prius, England",[
 {k:"casehead",name:"Stephens v Myers",year:"1830",court:"Nisi Prius, England",subject:"Torts — Assault",p:"The fist that never landed."},
 {k:"story",e:"🪑",tag:"Scene 1 · A parish meeting, England",h:"A heated meeting",lines:[
  "Stephens is the chairman of a local meeting.",
  "Myers sits at the same table and argues loudly.",
  "The meeting decides to throw Myers out."]},
 {k:"story",e:"✊",tag:"Scene 2",h:"The rush",lines:[
  "Myers gets up, angry, with his fist clenched.",
  "He moves towards Stephens to hit him.",
  "A man next to the chairman stops him just before he reaches Stephens.",
  "No blow is ever struck."]},
 {k:"think",q:"Myers never touched Stephens. Is there any tort?",a:"Yes — assault. Myers made Stephens reasonably fear immediate force. No touching is needed for assault."},
 {k:"big",e:"⚖️",h:"The decision",p:["Myers was liable for assault.","Stephens got a small amount of damages (one shilling)."]},
 {k:"word",w:"Apprehension",say:"ap-ri-HEN-shun",parts:[["apprehend","to grasp, to sense"]],means:"Fear or expectation that something is about to happen.",hook:"Assault = APPREHENSION of force. You sense it coming."},
 {k:"compare",h:"Assault vs battery here",cols:["What happened","Tort"],rows:[
  ["Fist raised and rushing","Assault"],
  ["If the fist had landed","Battery too"]]},
 {k:"check",q:"Why was it assault though there was no touch?",o:["Stephens feared immediate force","Myers used bad words"],a:0,
  yes:"Correct.",no:"Not quite. Words alone are usually not assault. It was the rush with the fist."},
 {k:"exam",h:"Use it in your exam",line:"In Stephens v Myers, the defendant advanced with a clenched fist towards the chairman of a meeting but was stopped before reaching him; it was held to be assault, as the act caused reasonable apprehension of immediate force.",tip:"The leading case for 'no contact needed'."},
 {k:"end",h:"Remember",line:"A raised fist that never lands = assault."}
]),

C("bird","Bird v Jones",1845,"Queen's Bench, England",[
 {k:"casehead",name:"Bird v Jones",year:"1845",court:"Queen's Bench, England",subject:"Torts — False imprisonment",p:"Stopped on a bridge — but free to turn back."},
 {k:"story",e:"🌉",tag:"Scene 1 · Hammersmith Bridge, London",h:"The boat race",lines:[
  "A boat race is happening on the river.",
  "Part of the public footpath on the bridge is fenced off for paying spectators.",
  "Bird wants to walk through it."]},
 {k:"story",e:"🚧",tag:"Scene 2",h:"Blocked",lines:[
  "Bird climbs into the fenced area.",
  "Policemen stop him from going forward.",
  "They tell him he can go back the way he came.",
  "He refuses and stays there, then sues for false imprisonment."]},
 {k:"think",q:"Bird was stopped from going where he wanted. Was he imprisoned?",a:"No. False imprisonment needs TOTAL restraint. Bird could go back the way he came. Blocking one way is not imprisonment."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not false imprisonment.","Restraint must be complete."]},
 {k:"word",w:"Total restraint",say:"",parts:[["total","complete"],["restraint","holding back"]],means:"Every reasonable way out is blocked.",hook:"A box with ALL sides closed."},
 {k:"compare",h:"Bird vs Meering",cols:["Bird v Jones","Meering"],rows:[
  ["Way out?","Yes","No"],
  ["False imprisonment?","No","Yes"]]},
 {k:"check",q:"Why did Bird lose?",o:["He could go back — restraint was not total","He was not hurt"],a:0,
  yes:"Correct.",no:"Not quite. Injury isn't needed. The point was that a way out was open."},
 {k:"exam",h:"Use it in your exam",line:"In Bird v Jones, the plaintiff was prevented from proceeding along part of a bridge but was free to go back; it was not false imprisonment, as the restraint must be total.",tip:"Pair with Meering v Grahame-White."},
 {k:"end",h:"Remember",line:"One way blocked, another open = not imprisonment."}
]),

C("meering","Meering v Grahame-White Aviation Co",1919,"Court of Appeal, England",[
 {k:"casehead",name:"Meering v Grahame-White Aviation Co",year:"1919",court:"Court of Appeal, England",subject:"Torts — False imprisonment",p:"Imprisoned — without even knowing it."},
 {k:"story",e:"🏢",tag:"Scene 1 · An aviation company, England",h:"Some thefts",lines:[
  "Things have been stolen from an aviation company.",
  "Meering, an employee, is suspected.",
  "He is asked to come to the office and wait in a room for questions."]},
 {k:"story",e:"🚪",tag:"Scene 2",h:"Guards at the door",lines:[
  "Meering sits and waits, thinking he is free to leave.",
  "Outside, two of the company's police stand ready to stop him if he tries.",
  "He never tries. He never knows.",
  "Later he sues for false imprisonment."]},
 {k:"think",q:"Meering didn't know he was being held. Can it still be false imprisonment?",a:"Yes. Knowledge is not necessary. Every way out was blocked. A person can be imprisoned even while asleep or unaware."},
 {k:"big",e:"⚖️",h:"The decision",p:["It was false imprisonment.","The plaintiff need not know of the restraint."]},
 {k:"word",w:"Knowledge",say:"",parts:[["know","be aware"]],means:"Here: being aware that you are held. Not needed for false imprisonment.",hook:"The door is locked whether you try it or not."},
 {k:"check",q:"Must a person know he is restrained for false imprisonment?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Meering says knowledge is not necessary."},
 {k:"exam",h:"Use it in your exam",line:"In Meering v Grahame-White Aviation Co, the plaintiff waited in a room unaware that guards outside would stop him leaving; it was held to be false imprisonment, as knowledge of the restraint is not necessary.",tip:"Use with Bird v Jones for the full picture."},
 {k:"end",h:"Remember",line:"Didn't know he was held — still false imprisonment."}
]),

C("ima","Indian Medical Association v V.P. Shantha",1995,"Supreme Court of India",[
 {k:"casehead",name:"Indian Medical Association v V.P. Shantha",year:"1995 ((1995) 6 SCC 651)",court:"Supreme Court of India",subject:"Torts — Consumer law",p:"Can a patient be a consumer?"},
 {k:"story",e:"🩺",tag:"Scene 1 · Across India",h:"Many complaints",lines:[
  "Patients across India complain about careless treatment.",
  "They go to Consumer Forums, as consumers of a 'service'.",
  "Doctors' groups object: 'Medicine is a profession, not a service you buy.'"]},
 {k:"story",e:"📜",tag:"Scene 2",h:"The Supreme Court decides",lines:[
  "Many such cases reach the Supreme Court together.",
  "One question: are paid medical services a 'service' under consumer law?"]},
 {k:"think",q:"You pay a hospital for treatment. Are you a consumer?",a:"Yes. Paid medical services are covered by the Consumer Protection Act. Medical negligence can be a deficiency in service."},
 {k:"big",e:"⚖️",h:"The decision",p:["Paid medical services are covered.","Free services to all patients are not — but if some patients pay, free patients are covered too."]},
 {k:"word",w:"Deficiency in service",say:"di-FISH-un-see",parts:[["deficiency","a shortfall, a fault"]],means:"Any fault or shortcoming in the quality of a service you paid for.",hook:"DEFICIENT = not enough. The service fell short."},
 {k:"compare",h:"Covered or not?",cols:["Covered","Not covered"],rows:[
  ["Who pays","The patient (or insurer, employer)","No one — free to all"],
  ["Example","Private hospital bill","Fully free Government hospital"]]},
 {k:"check",q:"Are paid medical services covered by consumer law?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. IMA v V.P. Shantha says they are."},
 {k:"exam",h:"Use it in your exam",line:"In IMA v V.P. Shantha, the Supreme Court held that medical services rendered for payment are 'services' under the Consumer Protection Act, and medical negligence may amount to a deficiency in service; services free to all are excluded.",tip:"Use in 'who is a consumer' answers."},
 {k:"end",h:"Remember",line:"Patient who pays = consumer."}
]);
})(window);
