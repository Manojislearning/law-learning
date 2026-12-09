/* Lesson Scroll v86 — Law of Torts, Units 3, 4 and 5 (12 lessons), long beginner versions.
   Same method as lesson-scroll-torts.js. Built from the checked notes in torts-path-data.js and the
   Case Book. Amounts and sections: check the latest notifications before an exam. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT 3 — NEGLIGENCE, NUISANCE, STRICT LIABILITY ═════════════ */
u3l1:{title:"Negligence",cards:[
 {k:"big",e:"🍺",h:"Negligence",p:["The most common tort in real life: road accidents, bad food, careless doctors.","Learn its three parts and you can answer most negligence questions."]},
 {k:"word",w:"Negligence",say:"NEG-li-jence",parts:[["neg","not"],["legere","to pick up, to pay attention"]],means:"Not taking the care that a careful person would take, and causing harm.",hook:"NEGLECT and NEGLIGENCE are brothers. Negligence = neglecting your duty of care."},
 {k:"chapter",n:"Part 1",h:"The three steps",p:"Every negligence answer is these three steps."},
 {k:"word",w:"Duty of care",say:"",parts:[["duty","what you must do"],["care","being careful"]],means:"A legal duty to be careful towards someone who could be hurt by your act.",ex:"Every driver owes a duty of care to people on the road.",hook:"Step 1: Did he HAVE to be careful towards this person?"},
 {k:"word",w:"Breach",say:"BREECH",parts:[["breach","a break"]],means:"Breaking the duty — not being as careful as you should be.",ex:"Driving fast in a crowded market.",hook:"Breach = BREAK. Step 2: Did he break that duty?"},
 {k:"word",w:"Consequent damage",say:"CON-si-kwent",parts:[["consequent","resulting from"],["damage","harm"]],means:"Harm actually caused BY that breach.",hook:"Step 3: Did the breach CAUSE the harm?"},
 {k:"compare",h:"Duty → Breach → Damage",cols:["Step","Ask"],rows:[
  ["1. Duty","Did he have to be careful towards her?"],
  ["2. Breach","Was he less careful than a reasonable person?"],
  ["3. Damage","Did his carelessness cause her harm?"]],tip:"D-B-D: Duty, Breach, Damage. Like a password."},
 {k:"story",e:"🛵",tag:"Mysuru, rainy evening",h:"Try the three steps",lines:[
  "Kavya rides fast in heavy rain past a school gate.",
  "Duty: riders must take care of children on the road. ✅",
  "Breach: a careful rider would slow down near a school in rain. ✅",
  "Damage: she skids and hurts a child. ✅ Negligence is complete."]},
 {k:"trap",wrong:"Being careless is enough for negligence.",right:"Carelessness that harms nobody is not a tort. All three — duty, breach AND damage — are needed."},
 {k:"chapter",n:"Part 2",h:"The famous snail"},
 {k:"casecard",id:"donoghue",line:"A woman found a dead snail in her ginger beer and fell ill. She had no contract with the maker. Could she sue him?"},
 {k:"word",w:"Neighbour principle",say:"",parts:[["neighbour","in law: anyone closely affected"]],means:"You must take care not to harm anyone so closely affected by your act that you should keep them in mind.",hook:"Your 'neighbour' in law is not the person next door — it is anyone your act can reach."},
 {k:"chapter",n:"Part 3",h:"How careful is careful?"},
 {k:"word",w:"Reasonable person",say:"",parts:[["reasonable","sensible"],["person","an ordinary human"]],means:"The standard: what an ordinary, sensible, careful person would do in the same situation.",hook:"Not a genius, not a fool — an ordinary careful person."},
 {k:"bucket",h:"Is it negligence?",bins:["Yes, all 3 steps","No, a step is missing"],items:[
  ["A shop leaves a wet floor with no sign. A customer slips and breaks her wrist.",0,"Duty, breach and damage are all there."],
  ["A man drives fast on an empty road. Nobody is hurt.",1,"No damage. No negligence."],
  ["A bakery sells bread with glass inside. A buyer is injured.",0,"Like Donoghue: maker's duty to the consumer."],
  ["A careful driver's brakes fail suddenly, though just serviced. A wall is hit.",1,"No breach: he took reasonable care."]]},
 {k:"check",q:"Which three things must a plaintiff prove in negligence?",o:["Duty, breach, damage","Motive, intention, loss","Offer, acceptance, consideration"],a:0,
  yes:"Correct. D-B-D.",no:"Not quite. Negligence = duty, breach, damage."},
 {k:"exam",h:"Write this in your exam",line:"Negligence is the breach of a legal duty to take care which results in damage to the plaintiff. The plaintiff must prove (1) a duty of care, (2) breach of that duty, and (3) damage caused by the breach. Donoghue v Stevenson laid down the neighbour principle.",tip:"Use the three steps as your answer's headings."},
 {k:"end",h:"In one line",line:"Negligence = Duty + Breach + Damage."}
]},

u3l2:{title:"Res ipsa loquitur and remoteness",cards:[
 {k:"big",e:"🗣️",h:"Two problems in negligence",p:["Problem 1: What if you cannot prove HOW the accident happened?","Problem 2: How far does the wrongdoer's liability go?","Two ideas solve them."]},
 {k:"chapter",n:"Part 1",h:"When the thing speaks"},
 {k:"word",w:"Res ipsa loquitur",say:"rays IP-sa LOK-wi-tur",parts:[["res","the thing"],["ipsa","itself"],["loquitur","speaks"]],means:"The thing speaks for itself. The accident itself shows someone was careless.",hook:"LOQUITUR sounds like LOQUACIOUS (talkative). The thing TALKS and tells the story."},
 {k:"think",q:"A heavy barrel falls from a warehouse window onto your head. You cannot see inside the warehouse. How can you prove they were careless?",a:"You don't have to. Barrels don't fall from windows unless someone was careless. The thing speaks for itself, so negligence is presumed, and the warehouse must explain."},
 {k:"reveal",h:"Two conditions",hint:"Tap each",items:[
  ["1. Normally no accident without carelessness","Towers don't fall and barrels don't drop by themselves."],
  ["2. Under the defendant's control","The thing was in the defendant's charge, not someone else's."]]},
 {k:"casecard",id:"byrne",line:"A barrel of flour fell from a warehouse window and hit a man walking below. He couldn't say how it fell."},
 {k:"casecard",id:"subhagwanti",line:"An 80-year-old clock tower in Chandni Chowk suddenly collapsed and killed people. Who was liable?"},
 {k:"chapter",n:"Part 2",h:"How far does liability go?"},
 {k:"word",w:"Remoteness",say:"ri-MOTE-ness",parts:[["remote","far away"]],means:"Some results are too far from the wrong to be paid for.",ex:"A remote village is far away; a remote loss is far from the act.",hook:"A REMOTE control works from far. A remote loss is too far to claim."},
 {k:"word",w:"Foreseeable",say:"for-SEE-a-bul",parts:[["fore","before"],["see","see"]],means:"Something a sensible person could see coming before it happened.",hook:"FORE-SEE = see it BEFORE it happens."},
 {k:"casecard",id:"polemis",line:"A worker dropped a plank into a ship's hold. A spark lit petrol vapour and the whole ship burned. Pay for everything?"},
 {k:"casecard",id:"wagonmound",line:"Spilled oil spread to a wharf, and welding sparks set it on fire. Experts said this oil wouldn't burn on water. Liable?"},
 {k:"compare",h:"Two tests",cols:["Re Polemis (1921)","Wagon Mound (1961)"],rows:[
  ["Test","All direct results","Only foreseeable results"],
  ["Pays for","Everything that flows directly","Only harm a sensible person could foresee"],
  ["Today","Old, replaced","Main test now"]],tip:"Polemis = Pay for all. Wagon Mound = What could you see coming?"},
 {k:"trap",wrong:"Res ipsa loquitur and remoteness are the same thing.",right:"Res ipsa helps PROVE carelessness. Remoteness LIMITS what the careless person pays."},
 {k:"bucket",h:"Which idea is this?",bins:["Res ipsa loquitur","Remoteness"],items:[
  ["A lift in a building suddenly drops; the victim cannot prove the cause.",0,"Proving negligence from the accident itself."],
  ["A careless driver dents a car; the owner claims for a missed foreign holiday deal.",1,"How far liability goes: too remote."],
  ["A ceiling fan falls in a hotel room onto a guest.",0,"Fans don't fall without carelessness."]]},
 {k:"check",q:"Which test of remoteness is mainly used now?",o:["Reasonable foreseeability","All direct consequences"],a:0,
  yes:"Correct — the Wagon Mound test.",no:"Not quite. The direct-consequence test (Re Polemis) is the older one."},
 {k:"exam",h:"Write this in your exam",line:"Res ipsa loquitur applies where the accident would not ordinarily happen without negligence and the thing was under the defendant's control; negligence is then presumed (Byrne v Boadle; MCD v Subhagwanti). On remoteness, the test is reasonable foreseeability (Wagon Mound), replacing the direct-consequence test (Re Polemis).",tip:"Two headings: 'Proving negligence' and 'Limiting liability'."},
 {k:"end",h:"In one line",line:"The accident can show carelessness; you pay only for what you could foresee."}
]},

u3l3:{title:"Nuisance",cards:[
 {k:"big",e:"🔊",h:"Nuisance",p:["Smoke, smell, noise, dust, shaking.","When does a disturbance become a tort?"]},
 {k:"word",w:"Nuisance",say:"NYOO-sance",parts:[["nuire","Old French: to harm"]],means:"Unlawful interference with a person's use or enjoyment of land, or a right over it.",hook:"Something that won't let you ENJOY your own land in peace."},
 {k:"story",e:"🏭",tag:"Mangaluru",h:"Lakshmi's sleepless nights",lines:[
  "A small factory opens next to Lakshmi's house.",
  "Every night: loud machines and thick black smoke.",
  "She cannot sleep or open her windows.",
  "Her right to enjoy her home is disturbed: private nuisance."]},
 {k:"chapter",n:"Part 1",h:"Two kinds"},
 {k:"compare",h:"Private vs public nuisance",cols:["Private","Public"],rows:[
  ["Affects","One person's land","The public at large"],
  ["Example","Neighbour's factory smoke","Blocking a public road"],
  ["Who can sue","The affected person","Only if special damage"],
  ["Also a crime?","No","Yes — BNS, 2023, s.270"]],tip:"Private = MY home. Public = OUR road."},
 {k:"word",w:"Special damage",say:"",parts:[["special","more than others"],["damage","loss"]],means:"Loss bigger than what the public in general suffers.",ex:"Everyone is delayed by a blocked road; but your shop's only entrance is blocked for a week.",hook:"For PUBLIC nuisance, you need SPECIAL damage to sue alone."},
 {k:"chapter",n:"Part 2",h:"When is it unreasonable?"},
 {k:"think",q:"Your neighbour's pressure cooker whistles every morning. Can you sue for nuisance?",a:"No. Small, normal sounds of daily life are part of living together. Nuisance needs an unreasonable interference — like loud machines all night."},
 {k:"trap",wrong:"'You came to the nuisance' is a good defence — you moved in after the factory started.",right:"It is NOT a defence. Moving in later does not take away your right to enjoy your land."},
 {k:"reveal",h:"Remedies",hint:"Tap each",items:[
  ["Damages","Money for the harm."],
  ["Injunction","A court order to stop the nuisance."],
  ["Abatement","Removing it yourself, carefully — like cutting an overhanging branch."]]},
 {k:"bucket",h:"Private or public?",bins:["Private","Public"],items:[
  ["A bakery's chimney blows smoke into one neighbour's bedroom every night.",0,"One person's enjoyment of land."],
  ["A builder dumps sand across a busy public road for weeks.",1,"Affects the public at large."],
  ["A neighbour's tree roots crack your compound wall.",0,"Interference with your land."]]},
 {k:"check",q:"A road is blocked. Everyone is delayed equally. Can one person sue alone?",o:["No","Yes"],a:0,
  yes:"Right. Public nuisance needs special damage.",no:"Not quite. Without special damage beyond others, he cannot sue alone."},
 {k:"exam",h:"Write this in your exam",line:"Nuisance is an unlawful interference with a person's use or enjoyment of land or of some right over it. Private nuisance requires unreasonable interference. Public nuisance is also an offence under the BNS, 2023 (s.270); a private person may sue for it only on proof of special damage. Coming to the nuisance is no defence.",tip:"Draw the private vs public table."},
 {k:"end",h:"In one line",line:"Unreasonable disturbance of your land = nuisance; public one needs special damage to sue."}
]},

u3l4:{title:"Strict and absolute liability",cards:[
 {k:"big",e:"☣️",h:"Liable even without fault",p:["In negligence, you must prove carelessness.","For dangerous things, the law is stricter. Sometimes MUCH stricter."]},
 {k:"chapter",n:"Part 1",h:"Strict liability"},
 {k:"word",w:"Strict liability",say:"",parts:[["strict","firm, no excuses"],["liability","duty to pay"]],means:"Liable even without any carelessness — but some defences are allowed.",hook:"STRICT teacher: no excuses… except a few."},
 {k:"casecard",id:"rylands",line:"A reservoir's water escaped through hidden mine shafts and flooded a neighbour's coal mine. The owner wasn't careless. Liable?"},
 {k:"reveal",h:"Three essentials",hint:"Tap each",items:[
  ["1. Dangerous thing","Something likely to do harm if it escapes: water in bulk, gas, chemicals."],
  ["2. Escape","It must get out of the defendant's land."],
  ["3. Non-natural use","A special use of land, not ordinary use — a big reservoir, not a household tap."]]},
 {k:"word",w:"Non-natural use",say:"",parts:[["non","not"],["natural","ordinary"]],means:"Using land in a special, more dangerous way than usual.",hook:"Growing trees = natural. Storing tonnes of chemicals = non-natural."},
 {k:"reveal",h:"Five exceptions (defences)",hint:"Tap each",items:[
  ["Plaintiff's own fault","The victim caused it himself."],
  ["Act of God","Extraordinary natural force (Nichols v Marsland)."],
  ["Act of a stranger","A third person the defendant cannot control."],
  ["Consent","The plaintiff agreed to the dangerous thing."],
  ["Statutory authority","A law allowed it."]]},
 {k:"chapter",n:"Part 2",h:"India goes further"},
 {k:"word",w:"Absolute liability",say:"",parts:[["absolute","complete, total"],["liability","duty to pay"]],means:"Liable with NO exceptions at all, for hazardous industries.",hook:"ABSOLUTE = 100%. No excuses, not even Act of God."},
 {k:"casecard",id:"mcmehta",line:"Oleum gas leaked from a factory in crowded Delhi. The Supreme Court made a new, stricter rule. What was it?"},
 {k:"compare",h:"Strict vs absolute",cols:["Strict","Absolute"],rows:[
  ["Case","Rylands v Fletcher (1868)","M.C. Mehta (1987)"],
  ["Fault needed?","No","No"],
  ["Exceptions?","Yes, five","None"],
  ["Compensation","Normal damages","Bigger enterprise, bigger compensation"],
  ["Where","England, followed widely","India, hazardous industries"]],tip:"Strict = Some exceptions. Absolute = Zero exceptions."},
 {k:"think",q:"Why did India need a stricter rule than England's?",a:"Big hazardous industries near crowded cities can harm thousands. If they could escape by blaming a stranger or nature, victims would get nothing. So the Court said: if you run a hazardous industry, you pay — no excuses."},
 {k:"bucket",h:"Strict or absolute?",bins:["Strict (Rylands)","Absolute (M.C. Mehta)"],items:[
  ["Water from a private farm tank escapes and floods a neighbour's field.",0,"Dangerous thing, escape, non-natural use — exceptions possible."],
  ["Poison gas leaks from a chemical factory in a city.",1,"Hazardous industry: no exceptions."],
  ["A fertiliser plant pleads 'a stranger opened the valve' after a gas leak.",1,"Absolute: the stranger defence fails."]]},
 {k:"check",q:"A hazardous factory pleads 'Act of God'. Under M.C. Mehta, does it escape?",o:["No","Yes"],a:0,
  yes:"Correct. Absolute liability allows no exceptions.",no:"Not quite. Absolute liability allows no exception."},
 {k:"exam",h:"Write this in your exam",line:"Under Rylands v Fletcher, a person who brings a dangerous thing on his land for non-natural use is strictly liable if it escapes, subject to exceptions. In M.C. Mehta v Union of India (1987), the Supreme Court laid down absolute liability for hazardous industries: no exceptions, and compensation linked to the size and capacity of the enterprise.",tip:"Always end with the comparison table."},
 {k:"end",h:"In one line",line:"Strict = no fault, a few exceptions. Absolute = no exceptions at all."}
]},

/* ═════════════ UNIT 4 — TORTS TO PERSON, REPUTATION AND PROPERTY ═════════════ */
u4l1:{title:"Assault and battery",cards:[
 {k:"big",e:"✊",h:"Assault and battery",p:["In daily English, 'assault' means hitting.","In tort law, it means something different. This is where students lose marks."]},
 {k:"word",w:"Assault",say:"uh-SAWLT",parts:[["ad","towards"],["saltus","a jump, a leap"]],means:"An act that makes a person reasonably fear immediate force. No touching is needed.",hook:"ASSAULT = the leap TOWARDS you. It hasn't landed yet — it is the FEAR."},
 {k:"word",w:"Battery",say:"BAT-uh-ree",parts:[["battre","French: to beat"]],means:"Actually using force on another person without lawful reason. Even a small touch in anger.",hook:"BATtery = BAT = actually hitting. Contact has happened."},
 {k:"compare",h:"The key difference",cols:["Assault","Battery"],rows:[
  ["Touch needed?","No","Yes"],
  ["What it is","Fear of force","Actual force"],
  ["Example","Raising a fist to hit","Pushing someone in anger"]],tip:"Assault = Afraid. Battery = Body touched."},
 {k:"trap",wrong:"Assault means hitting someone.",right:"In tort, assault is the FEAR of being hit. Hitting is battery."},
 {k:"casecard",id:"stephens",line:"At a meeting, an angry man rushed at the chairman with a raised fist but was stopped just in time. A tort?"},
 {k:"chapter",n:"Part 1",h:"Can words be assault?"},
 {k:"story",e:"💬",h:"Words that remove fear",lines:[
  "Mere words are usually not assault.",
  "Words can even REMOVE the fear.",
  "A man puts his hand on his sword and says: 'If it were not court time, I would fight you.'",
  "His words show he will NOT strike now. No assault. (Tuberville v Savage)"]},
 {k:"reveal",h:"When touching is allowed",hint:"Tap each",items:[
  ["Consent","Ordinary touches you agree to — a handshake, a tap on the shoulder in a crowd."],
  ["Lawful authority","A police officer making a lawful arrest, using only needed force."]]},
 {k:"reveal",h:"Defences to assault and battery",hint:"Tap",items:[
  ["Reasonable force is allowed for…","Removing a trespasser who won't leave, reasonable correction, taking back your own goods, keeping public peace, and acting under statutory authority."]]},
 {k:"chapter",n:"Part 2",h:"Practise"},
 {k:"bucket",h:"Assault or battery?",bins:["Assault","Battery"],items:[
  ["Ravi swings a stick at Suresh and misses. Suresh was afraid.",0,"Fear of force, no touch."],
  ["Ravi angrily pushes Suresh's shoulder.",1,"Actual force, even small."],
  ["Ravi throws water on Suresh's face in anger.",1,"Force applied through an object."],
  ["Ravi points a fist at Suresh from close by, ready to strike.",0,"Reasonable fear of immediate force."]]},
 {k:"think",q:"A man threatens you over the phone from another city: 'I'll beat you.' Assault?",a:"Generally no. Assault needs fear of IMMEDIATE force. He cannot reach you right now from another city."},
 {k:"check",q:"Is touching necessary for assault?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Touching is needed for battery, not assault."},
 {k:"exam",h:"Write this in your exam",line:"Assault is an act which causes another person reasonable apprehension of immediate force (Stephens v Myers); no contact is needed. Battery is the intentional application of force to another without lawful justification. Mere words do not usually amount to assault.",tip:"Give one example of each, then the difference table."},
 {k:"end",h:"In one line",line:"Assault = fear of force. Battery = actual force."}
]},

u4l2:{title:"False imprisonment and malicious prosecution",cards:[
 {k:"big",e:"🔒",h:"Two wrongs about freedom",p:["Being locked in without reason.","Being dragged to a criminal case without reason."]},
 {k:"chapter",n:"Part 1",h:"False imprisonment"},
 {k:"word",w:"False imprisonment",say:"",parts:[["false","without lawful reason"],["imprisonment","stopping someone's movement"]],means:"Total restraint of a person's movement without lawful reason — even for a short time.",hook:"No jail needed. A locked room, a car, even standing guards can 'imprison'."},
 {k:"trap",wrong:"Imprisonment means being put in jail.",right:"In tort, any total restraint counts — a locked shop room for 10 minutes is enough."},
 {k:"casecard",id:"bird",line:"Part of a bridge was fenced off. A man was stopped from going forward, but could go back. Was he imprisoned?"},
 {k:"word",w:"Total restraint",say:"",parts:[["total","complete"],["restraint","holding back"]],means:"Every way out is blocked. If a reasonable way out is open, it is not false imprisonment.",hook:"Think of a box: ALL sides closed."},
 {k:"casecard",id:"meering",line:"A man waited in a room, not knowing guards outside would stop him leaving. Was he imprisoned without knowing?"},
 {k:"compare",h:"Bird vs Meering",cols:["Bird v Jones","Meering"],rows:[
  ["Way out?","Yes, he could go back","No, guards at the door"],
  ["Knew it?","Yes","No"],
  ["False imprisonment?","No","Yes"]],tip:"What matters: was every way out blocked? Knowledge doesn't matter."},
 {k:"reveal",h:"Remedies for false imprisonment",hint:"Tap",items:[
  ["Three remedies","Self-help (escape), damages, and habeas corpus under Article 32 or 226 — courts may also award compensation (Rudul Sah)."]]},
 {k:"chapter",n:"Part 2",h:"Malicious prosecution"},
 {k:"word",w:"Malicious prosecution",say:"ma-LISH-us pros-i-KYOO-shun",parts:[["malicious","with a bad motive"],["prosecution","a criminal case"]],means:"Starting a criminal case against someone without good reason, out of malice, which fails.",hook:"A FALSE case, filed with a BAD motive, that LOST."},
 {k:"reveal",h:"Five things to prove",hint:"Tap each",items:[
  ["1. Prosecution","The defendant started the criminal case."],
  ["2. No reasonable cause","He had no reasonable and probable cause."],
  ["3. Malice","He acted with a wrong motive."],
  ["4. Ended in plaintiff's favour","The case ended in the plaintiff's favour, e.g. acquittal."],
  ["5. Damage","Harm to name, body or money."]]},
 {k:"story",e:"📱",tag:"Hubballi",h:"A spiteful complaint",lines:[
  "Shankar is jealous of his business rival, Ramesh.",
  "He files a false police complaint that Ramesh stole his phone.",
  "Ramesh is arrested; the court acquits him.",
  "Ramesh can now sue Shankar for malicious prosecution."]},
 {k:"bucket",h:"False imprisonment?",bins:["Yes","No"],items:[
  ["A shopkeeper locks a customer in a back room for 10 minutes without reason.",0,"Total restraint, even for a short time."],
  ["A guard blocks one gate of a college, but the other gate is open.",1,"Not total restraint (Bird v Jones)."],
  ["A patient sleeps while staff lock his door for no reason, then unlock it.",0,"Knowledge not needed (Meering)."]]},
 {k:"check",q:"Malicious prosecution: must the earlier case have ended in the plaintiff's favour?",o:["Yes","No"],a:0,
  yes:"Correct. That is one of the five essentials.",no:"Not quite. The case must have ended in the plaintiff's favour."},
 {k:"exam",h:"Write this in your exam",line:"False imprisonment is the total restraint of a person's liberty without lawful justification; restraint must be complete (Bird v Jones) but knowledge is not necessary (Meering v Grahame-White). Malicious prosecution requires prosecution by the defendant, absence of reasonable and probable cause, malice, termination in the plaintiff's favour, and damage.",tip:"Number the five essentials."},
 {k:"end",h:"In one line",line:"All ways blocked = false imprisonment. A false, spiteful case that failed = malicious prosecution."}
]},

u4l3:{title:"Defamation",cards:[
 {k:"big",e:"🗞️",h:"Defamation",p:["Your reputation is valuable.","The law protects it against false statements."]},
 {k:"word",w:"Defamation",say:"def-a-MAY-shun",parts:[["de","down, away"],["fama","fame, reputation"]],means:"Publishing a false statement that lowers a person's reputation in the eyes of right-thinking people.",hook:"DE-FAME = bringing your FAME (name) DOWN."},
 {k:"chapter",n:"Part 1",h:"Two forms"},
 {k:"word",w:"Libel",say:"LY-bul",parts:[["libellus","Latin: little book"]],means:"Defamation in a permanent form: writing, print, picture, online post.",hook:"LIBEL — think LIBRARY: written and lasting."},
 {k:"word",w:"Slander",say:"SLAN-der",parts:[["slander","spoken insult"]],means:"Defamation by spoken words or gestures.",hook:"Slander — Spoken. Both start with S."},
 {k:"compare",h:"Libel vs slander",cols:["Libel","Slander"],rows:[
  ["Form","Permanent","Temporary"],
  ["Examples","Newspaper, Instagram post, cartoon","Speech at a meeting, gesture"],
  ["Memory trick","Library — written","Spoken — S and S"]]},
 {k:"chapter",n:"Part 2",h:"Three essentials"},
 {k:"reveal",h:"All three needed",hint:"Tap each",items:[
  ["1. Defamatory","It lowers his reputation among right-thinking people."],
  ["2. Refers to the plaintiff","People understand it is about him."],
  ["3. Published","Told to at least one third person."]]},
 {k:"think",q:"Ravi writes a false, insulting letter and sends it only to Suresh. No one else reads it. Defamation?",a:"No. Defamation needs publication to a third person. Reputation is about what OTHERS think, and nobody else read it."},
 {k:"trap",wrong:"Any insult is defamation.",right:"It must be false, lower your reputation, refer to you, AND be told to a third person. A rude remark made to you alone is not defamation."},
 {k:"chapter",n:"Part 3",h:"Defences"},
 {k:"reveal",h:"Three defences",hint:"Tap each",items:[
  ["Truth (justification)","If it is true, it is not defamation in tort."],
  ["Fair comment","An honest opinion on a matter of public interest, like a film review."],
  ["Privilege","Absolute: speeches in Parliament and courts. Qualified: a duty to tell, made honestly — e.g. a reference letter."]]},
 {k:"compare",h:"Absolute vs qualified privilege",cols:["Absolute","Qualified"],rows:[
  ["Where","Parliament, court proceedings","Duty or interest to tell"],
  ["Malice defeats it?","No","Yes"],
  ["Example","An MP's speech in the House","A former employer's honest reference"]]},
 {k:"bucket",h:"Defamation?",bins:["Yes","No"],items:[
  ["A false Facebook post says a teacher takes bribes. Hundreds read it.",0,"False, lowers reputation, published: libel."],
  ["A true newspaper report says a minister was convicted.",1,"Truth is a defence."],
  ["A critic writes, 'This film is boring and badly acted.'",1,"Fair comment: honest opinion on a public matter."]]},
 {k:"big",e:"🚔",h:"Also a crime",p:["Defamation is also an offence under the BNS, 2023 (s.356)."]},
 {k:"check",q:"A false Instagram post about a doctor is…",o:["Libel","Slander"],a:0,
  yes:"Right. Permanent form: libel.",no:"Not quite. A post stays — permanent form: libel."},
 {k:"exam",h:"Write this in your exam",line:"Defamation is the publication of a false statement which lowers a person's reputation in the estimation of right-thinking members of society. It may be libel (permanent form) or slander (spoken). Essentials: the statement is defamatory, refers to the plaintiff, and is published to a third person. Defences: truth, fair comment and privilege.",tip:"Mention it is also an offence under BNS s.356."},
 {k:"end",h:"In one line",line:"False + lowers name + about him + told to others = defamation."}
]},

u4l4:{title:"Trespass",cards:[
 {k:"big",e:"🚧",h:"Trespass",p:["Wrongs to your land and your things.","Four words today: trespass, ab initio, conversion, detinue."]},
 {k:"word",w:"Trespass",say:"TRES-pass",parts:[["tres / trans","across"],["pass","to go"]],means:"Entering or staying on someone's land without permission, or putting something on it.",hook:"TRES-PASS = PASSING ACROSS a line you shouldn't cross."},
 {k:"word",w:"Actionable per se",say:"AK-shun-a-bul per SAY",parts:[["actionable","you can sue"],["per se","by itself"]],means:"You can sue even if there is no loss at all.",hook:"PER SE = by itSElf. The act alone is enough."},
 {k:"think",q:"Suresh walks across Ravi's empty field without permission. Nothing is damaged. Can Ravi sue?",a:"Yes. Trespass to land is actionable per se — no loss is needed. Remember injuria sine damno? Same idea."},
 {k:"chapter",n:"Part 1",h:"A trespasser from the start"},
 {k:"word",w:"Ab initio",say:"ab i-NISH-ee-oh",parts:[["ab","from"],["initio","the beginning"]],means:"From the beginning.",hook:"INITIO sounds like INITIAL — the start."},
 {k:"story",e:"🎫",h:"Trespass ab initio",lines:[
  "An officer enters a shop with legal authority to inspect.",
  "Inside, he misuses that authority — takes things he has no power to take.",
  "The law treats him as a trespasser from the very beginning.",
  "His first lawful entry also becomes wrongful."]},
 {k:"chapter",n:"Part 2",h:"Wrongs to goods"},
 {k:"reveal",h:"Three wrongs to goods",hint:"Tap each",items:[
  ["Trespass to goods","Wrongful interference with goods in another's possession — e.g. scratching his car."],
  ["Conversion","Dealing with his goods as your own — selling, destroying or keeping them."],
  ["Detinue","Wrongly keeping his goods after he asks for them back."]]},
 {k:"compare",h:"Conversion vs detinue",cols:["Conversion","Detinue"],rows:[
  ["What you do","Treat goods as yours","Refuse to return"],
  ["Example","Selling a friend's bike","Keeping a borrowed bike after he asks"],
  ["Trick","CONVERT it to yours","DETAIN it"]]},
 {k:"bucket",h:"Which wrong?",bins:["Conversion","Detinue"],items:[
  ["Kavya borrows Lakshmi's book and sells it.",0,"Dealing with it as her own."],
  ["Kavya keeps Lakshmi's book and refuses to return it after being asked.",1,"Wrongly keeping after demand."],
  ["A mechanic melts down a customer's old car parts and sells the metal.",0,"Destroying and selling as his own."]]},
 {k:"check",q:"Is loss needed for trespass to land?",o:["No","Yes"],a:0,
  yes:"Correct — actionable per se.",no:"Not quite. Trespass is actionable per se."},
 {k:"exam",h:"Write this in your exam",line:"Trespass to land is an unjustified entry on, or interference with, land in another's possession; it is actionable per se. Abuse of authority given by law makes a person a trespasser ab initio. Wrongs to goods include trespass to goods, conversion and detinue.",tip:"Give a one-line example for conversion and detinue."},
 {k:"end",h:"In one line",line:"Crossing without permission = trespass, even without loss."}
]},

/* ═════════════ UNIT 5 — CONSUMER AND MOTOR ACCIDENT LAW ═════════════ */
u5l1:{title:"Who is a consumer?",cards:[
 {k:"big",e:"🛒",h:"Who is a consumer?",p:["You buy things every day. When does the law protect you as a consumer?","Use the Consumer Protection Act, 2019. The 1986 Act is repealed."]},
 {k:"word",w:"Consumer",say:"con-SOO-mer",parts:[["consume","to use up"]],means:"A person who buys goods or hires services for payment, for his own use (s.2(7)).",hook:"Consumer = the person who finally USES it, not the one who sells it again."},
 {k:"word",w:"Consideration",say:"con-sid-er-AY-shun",parts:[["consideration","in law: the price"]],means:"Payment, or promise of payment.",hook:"No payment, no consumer — free things are generally not covered."},
 {k:"story",e:"📱",tag:"Online order",h:"Kavya's phone",lines:[
  "Kavya buys a phone online for her own use.",
  "It stops working in a week. The seller ignores her messages.",
  "She paid, and she bought it for herself.",
  "She is a consumer. Online purchases are included."]},
 {k:"chapter",n:"Part 1",h:"Who is NOT a consumer"},
 {k:"compare",h:"Consumer or not?",cols:["Consumer","Not a consumer"],rows:[
  ["Buys for","Own use","Resale or commercial purpose"],
  ["Example","A phone for herself","100 phones to sell in a shop"],
  ["Special case","One auto-rickshaw to drive and earn a living","A fleet of autos for a business"]],tip:"Self-employment for a livelihood is allowed."},
 {k:"trap",wrong:"Anyone who buys for work is not a consumer.",right:"Buying to earn your OWN livelihood by self-employment is allowed — like a tailor buying one sewing machine."},
 {k:"chapter",n:"Part 2",h:"What can you complain about?"},
 {k:"compare",h:"Defect vs deficiency",cols:["Defect","Deficiency"],rows:[
  ["In","Goods","Services"],
  ["Example","A phone that won't charge","A courier that loses your parcel"],
  ["Trick","Defect = Device","Deficiency = Delivery of service"]]},
 {k:"reveal",h:"More grounds",hint:"Tap each",items:[
  ["Unfair trade practice","Cheating ways of selling, false claims."],
  ["Overcharging","Taking more than the price allowed or displayed."]]},
 {k:"casecard",id:"ima",line:"Can patients who pay doctors and hospitals use consumer law? The Supreme Court answered."},
 {k:"bucket",h:"Consumer?",bins:["Yes","No"],items:[
  ["Raju buys one auto-rickshaw to drive himself and earn a living.",0,"Self-employment for livelihood."],
  ["A shopkeeper buys 100 phones to sell in his shop.",1,"Bought for resale."],
  ["A student pays a coaching centre that never holds classes.",0,"Hired a service for payment."]]},
 {k:"check",q:"Are paid medical services covered by consumer law?",o:["Yes","No"],a:0,
  yes:"Correct — IMA v V.P. Shantha.",no:"Not quite. IMA v V.P. Shantha says paid medical services are covered."},
 {k:"exam",h:"Write this in your exam",line:"Under s.2(7) of the Consumer Protection Act, 2019, a consumer is one who buys goods or hires services for consideration, including online, but not one who obtains them for resale or commercial purpose; use for earning a livelihood by self-employment is allowed. Paid medical services are covered (IMA v V.P. Shantha).",tip:"Add the defect vs deficiency table."},
 {k:"end",h:"In one line",line:"Paid for own use = consumer. Bought to resell = not."}
]},

u5l2:{title:"Consumer Commissions",cards:[
 {k:"big",e:"🏢",h:"Where do consumers complain?",p:["Consumer cases go to Consumer Commissions, not ordinary civil courts.","Three levels, by money value."]},
 {k:"word",w:"Commission",say:"co-MISH-un",parts:[["commission","a body given a task"]],means:"Here: a body that hears consumer complaints.",hook:"Old name: Consumer Forum. New name (2019): Consumer Commission."},
 {k:"compare",h:"Three levels (2021 Rules)",cols:["Level","Value of goods or services paid"],rows:[
  ["District Commission","Up to ₹50 lakh"],
  ["State Commission","Above ₹50 lakh up to ₹2 crore"],
  ["National Commission (NCDRC)","Above ₹2 crore"]],tip:"50 lakh → 2 crore. Two numbers to remember."},
 {k:"think",q:"Kavya paid ₹80,000 for a phone. Which Commission?",a:"District Commission. ₹80,000 is far below ₹50 lakh. Most everyday complaints go to the District Commission."},
 {k:"chapter",n:"Part 1",h:"Time and place"},
 {k:"word",w:"Cause of action",say:"",parts:[["cause","reason"],["action","a case"]],means:"The facts that give you the right to file a case — e.g. the day the phone failed and the seller refused.",hook:"The day your problem 'started' legally."},
 {k:"big",e:"⏰",h:"Two years (s.69)",p:["File within 2 years from the cause of action.","Late filing can be allowed for sufficient cause."]},
 {k:"big",e:"📍",h:"Where to file (s.34)",p:["You can file where you live or work.","You need not travel to the seller's city."]},
 {k:"trap",wrong:"The CCPA is the same as the Consumer Commission.",right:"The Central Consumer Protection Authority (CCPA) is a different body. It acts against unfair trade practices and misleading ads."},
 {k:"story",e:"📝",h:"Kavya files her complaint",lines:[
  "Her phone failed and the seller refused to help. That is her cause of action.",
  "She writes a complaint and attaches the bill.",
  "She files at the District Commission where she lives (s.34).",
  "She does it well within 2 years (s.69)."]},
 {k:"chapter",n:"Part 2",h:"Practise"},
 {k:"bucket",h:"Which Commission?",bins:["District","State"],items:[
  ["A ₹30 lakh car with a serious defect.",0,"Up to ₹50 lakh: District."],
  ["A ₹1.2 crore flat with poor construction.",1,"Above ₹50 lakh up to ₹2 crore: State."],
  ["A ₹15,000 washing machine that leaks.",0,"Well within District."]]},
 {k:"check",q:"Time limit to file a consumer complaint?",o:["2 years","6 months","10 years"],a:0,
  yes:"Correct (s.69).",no:"Not quite. Section 69: 2 years from the cause of action."},
 {k:"exam",h:"Write this in your exam",line:"The Consumer Protection Act, 2019 establishes District, State and National Commissions. Under the 2021 Rules, the District Commission hears complaints up to ₹50 lakh, the State Commission above ₹50 lakh up to ₹2 crore, and the National Commission above ₹2 crore. A complaint must be filed within 2 years (s.69) and may be filed where the complainant resides or works (s.34).",tip:"Check the latest notification for the limits."},
 {k:"end",h:"In one line",line:"District → State → National; 2 years; file where you live."}
]},

u5l3:{title:"Motor accident compensation",cards:[
 {k:"big",e:"🚗",h:"Road accident money",p:["India has many road accidents.","The Motor Vehicles Act, 1988 helps victims get money quickly."]},
 {k:"word",w:"Third-party insurance",say:"",parts:[["first party","you"],["second party","insurer"],["third party","others on the road"]],means:"Insurance that pays for harm your vehicle does to OTHER people. Compulsory (s.146).",hook:"You + insurer = 1st and 2nd. Everyone else = the THIRD party."},
 {k:"chapter",n:"Part 1",h:"No-fault liability"},
 {k:"word",w:"No-fault liability",say:"",parts:[["no-fault","fault need not be proved"]],means:"Fixed money paid without proving the driver was careless (s.164).",hook:"Don't argue about who is at fault — pay first."},
 {k:"compare",h:"How much? (s.164)",cols:["Harm","Amount"],rows:[
  ["Death","₹5 lakh"],
  ["Grievous hurt","₹2.5 lakh"]],tip:"5 for death, half of that for grievous hurt."},
 {k:"story",e:"🚦",h:"A sad example",lines:[
  "A truck hits Ramesh. He dies.",
  "His family does not need to prove the driver's fault.",
  "Under s.164, they can get ₹5 lakh.",
  "The owner or the insurer of the truck pays."]},
 {k:"chapter",n:"Part 2",h:"Hit-and-run"},
 {k:"word",w:"Hit-and-run",say:"",parts:[["hit","the accident"],["run","the vehicle escapes"]],means:"The vehicle cannot be traced. Money comes from a fund (s.161, 2022 Scheme).",hook:"No vehicle found? The fund pays."},
 {k:"compare",h:"s.164 vs s.161",cols:["No-fault (s.164)","Hit-and-run (s.161)"],rows:[
  ["Vehicle known?","Yes","No, untraced"],
  ["Death","₹5 lakh","₹2 lakh"],
  ["Grievous hurt","₹2.5 lakh","₹50,000"]],tip:"Hit-and-run amounts are smaller."},
 {k:"word",w:"MACT",say:"M-A-C-T",parts:[["Motor Accidents","road accidents"],["Claims Tribunal","the body that decides claims"]],means:"Motor Accidents Claims Tribunal — where claims are filed (s.165, s.166).",hook:"MACT = the 'court' for motor accident claims."},
 {k:"bucket",h:"Which route?",bins:["s.164 no-fault","s.161 hit-and-run"],items:[
  ["A known bus hits a cyclist, who dies.",0,"Vehicle known: no-fault ₹5 lakh."],
  ["An unknown car hits a walker at night and drives away.",1,"Untraced vehicle: hit-and-run."]]},
 {k:"check",q:"Under s.164, must the family prove the driver was careless?",o:["No","Yes"],a:0,
  yes:"Correct — no-fault.",no:"Not quite. Section 164 is no-fault."},
 {k:"exam",h:"Write this in your exam",line:"Under the Motor Vehicles Act, 1988, third-party insurance is compulsory (s.146). Section 164 provides no-fault compensation of ₹5 lakh for death and ₹2.5 lakh for grievous hurt. Section 161 covers hit-and-run cases (₹2 lakh death, ₹50,000 grievous hurt under the 2022 Scheme). Claims lie before the MACT (ss.165–166).",tip:"Check the latest notifications for amounts."},
 {k:"end",h:"In one line",line:"Insurance compulsory; no-fault ₹5 lakh; hit-and-run fund; claim at the MACT."}
]},

u5l4:{title:"Road accident: help and time limits",cards:[
 {k:"big",e:"🤝",h:"Helping at an accident",p:["Many people walk away from accident victims, fearing police trouble.","The law now protects those who help."]},
 {k:"word",w:"Good Samaritan",say:"sa-MAR-i-tun",parts:[["Samaritan","from an old story of a stranger who helped a hurt traveller"]],means:"A person who helps an accident victim in good faith, without expecting reward.",hook:"A good stranger who stops to help."},
 {k:"word",w:"Good faith",say:"",parts:[["good","honest"],["faith","intention"]],means:"Honestly, with a good intention.",hook:"Helping honestly — not for gain, not to cause harm."},
 {k:"story",e:"🚑",tag:"NH-48",h:"Kavya stops to help",lines:[
  "Kavya sees a bike accident on the highway.",
  "She takes the injured man to hospital in her car.",
  "She acted in good faith.",
  "Under s.134A, she is protected from civil and criminal action."]},
 {k:"chapter",n:"Part 1",h:"Free treatment"},
 {k:"word",w:"Cashless treatment",say:"",parts:[["cashless","no money paid upfront"]],means:"Treatment without the victim paying first (s.162, 2025 Scheme).",hook:"Treat first, pay later — or never, for the victim."},
 {k:"compare",h:"Cashless treatment (2025 Scheme)",cols:["Point","Rule"],rows:[
  ["Limit","Up to ₹1.5 lakh per victim"],
  ["Time","Up to 7 days from the accident"],
  ["Is it a Tribunal award?","No — it is treatment"]]},
 {k:"chapter",n:"Part 2",h:"Don't miss the deadline"},
 {k:"big",e:"⏰",h:"Six months (s.166(3))",p:["A claim must be filed within 6 months.","A 2026 amendment (from 15 August 2026) lets the Tribunal accept a late claim within a further 12 months, for sufficient cause."]},
 {k:"compare",h:"Three sections, three jobs",cols:["Section","Job"],rows:[
  ["s.134A","Protects the helper"],
  ["s.162","Cashless treatment"],
  ["s.164 / s.161","Compensation (no-fault / hit-and-run)"]],tip:"Help (134A) → Heal (162) → Pay (164/161)."},
 {k:"trap",wrong:"Cashless treatment under s.162 is the same as compensation.",right:"It is treatment in hospital. Compensation is a separate claim before the Tribunal."},
 {k:"check",q:"A person helps an accident victim in good faith. Can he be held liable for helping?",o:["No","Yes"],a:0,
  yes:"Correct — s.134A.",no:"Not quite. Section 134A protects a Good Samaritan."},
 {k:"exam",h:"Write this in your exam",line:"Section 134A protects a Good Samaritan who helps an accident victim in good faith from civil and criminal action. Section 162 provides cashless treatment (up to ₹1.5 lakh for up to 7 days under the 2025 Scheme). A claim under s.166 must ordinarily be filed within 6 months (s.166(3)).",tip:"Check the latest notifications before writing exact amounts."},
 {k:"end",h:"In one line",line:"Help freely (s.134A), heal first (s.162), claim within 6 months."}
]}
});
})(window);
