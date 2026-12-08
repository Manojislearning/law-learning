/* Lesson Scroll v85 — Law of Torts, lessons 2 to 20 (lesson 1 is in lesson-scroll-data.js).
   Beginner stories in simple English, built only from the checked notes in torts-path-data.js.
   Same card kinds as lesson-scroll-data.js. Study help, not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ───── Unit 1 ───── */
u1l2:{title:"Injuria and Damnum",minutes:2,cards:[
 {k:"big",e:"🧩",h:"Injuria and Damnum",p:["Two Latin words. Once you get them, half of Unit 1 is easy.","Swipe up."]},
 {k:"reveal",h:"The two words",hint:"Tap each word",items:[
  ["Injuria","Your legal right is broken. Example: someone stops you from voting."],
  ["Damnum","You suffer a loss: money, comfort or health."]]},
 {k:"big",e:"🔑",h:"The big rule",p:["The court asks one question first: was a legal right broken?","Loss alone is not enough to sue."]},
 {k:"story",e:"🗳️",h:"Right broken, no loss",lines:[
  "An officer wrongly stops Ashby from voting.",
  "Ashby's candidate wins anyway. So Ashby lost nothing.",
  "Still, Ashby can sue. His right to vote was broken.",
  "This is injuria sine damno: injury to a right, without loss. Case: Ashby v White."]},
 {k:"story",e:"🏫",h:"Loss, but no right broken",lines:[
  "A teacher opens a new school next to an old school.",
  "Students move. The old school has to cut its fees.",
  "The old school lost money, but no right was broken. Competition is allowed.",
  "This is damnum sine injuria: loss without injury to a right. No case. (Gloucester Grammar School case.)"]},
 {k:"check",q:"Ramesh opens a tuition centre in Dharwad. Shankar's students join Ramesh. Can Shankar sue?",o:["No","Yes"],a:0,
  yes:"Right. Shankar lost money, but no legal right was broken.",no:"Not quite. Loss alone is not enough. No legal right of Shankar was broken."},
 {k:"big",e:"🇮🇳",h:"An Indian example",p:["Bhim Singh, an MLA, was wrongly held by the police and missed the Assembly.","The Supreme Court gave him money as compensation. His liberty was broken."]},
 {k:"sort",h:"Side by side",hint:"Tap each card",items:[
  ["✅","Injuria sine damno","Right broken, no loss. You CAN sue. (Ashby v White)"],
  ["❌","Damnum sine injuria","Loss, no right broken. You CANNOT sue. (Gloucester case)"]]},
 {k:"exam",h:"Write this in your exam",line:"In tort, the plaintiff must show that a legal right was violated. Injuria sine damno is actionable (Ashby v White); damnum sine injuria is not (Gloucester Grammar School case).",tip:"Then add one example from daily life in your own words."},
 {k:"end",h:"In one line",line:"Right broken = you can sue. Only loss = you cannot."}
]},

u1l3:{title:"Malice, motive and intention",minutes:2,cards:[
 {k:"big",e:"🤔",h:"Does a bad motive matter?",p:["Motive = the reason why you do something.","In tort, the answer is usually: no."]},
 {k:"big",e:"⚖️",h:"The rule",p:["A lawful act does not become a tort just because the motive is bad.","And a wrong act is not excused just because the motive is good."]},
 {k:"story",e:"💧",h:"The Pickles story",lines:[
  "Water flowed under Pickles' land into the town's reservoir.",
  "Pickles dug on his own land and cut off the water.",
  "His aim: force the town to buy his land at a high price.",
  "Bad motive. But digging on his own land was lawful. Not liable. (Bradford Corporation v Pickles)"]},
 {k:"check",q:"A man does a lawful act only to trouble his neighbour. Is it a tort just because of the bad motive?",o:["No","Yes"],a:0,
  yes:"Correct. Generally motive does not matter in tort.",no:"Not quite. A lawful act stays lawful even with a bad motive."},
 {k:"reveal",h:"Words to know",hint:"Tap each word",items:[
  ["Malice","A bad or wrongful motive, like spite."],
  ["Intention","What you mean to do by your act."]]},
 {k:"big",e:"⚠️",h:"Where malice DOES matter",p:["A few torts need malice, like malicious prosecution.","In defamation, malice can defeat some defences."]},
 {k:"exam",h:"Write this in your exam",line:"Generally, motive is irrelevant in tort: a lawful act does not become unlawful because of a bad motive (Bradford Corporation v Pickles). Malice is relevant in a few torts, such as malicious prosecution.",tip:"Add: a good motive does not excuse a wrongful act."},
 {k:"end",h:"In one line",line:"In tort, judge the act, not the motive — except in a few torts like malicious prosecution."}
]},

u1l4:{title:"Remedies in tort",minutes:2,cards:[
 {k:"big",e:"🩹",h:"What can the court give?",p:["A remedy = what the law gives you when you are wronged.","Three remedies: damages, injunction, self-help."]},
 {k:"big",e:"💰",h:"1. Damages",p:["Money for the harm. This is the main remedy in tort."]},
 {k:"reveal",h:"Four kinds of damages",hint:"Tap each one",items:[
  ["Compensatory","To cover the real loss. Car repair cost, hospital bill."],
  ["Nominal","A very small amount, just to say: your right was broken."],
  ["Contemptuous","A very small amount because the court does not like the plaintiff's own conduct."],
  ["Exemplary","Extra money to punish a very bad defendant."]]},
 {k:"check",q:"The court gives ₹1 to show the plaintiff's right was broken, though he lost nothing. Which damages?",o:["Nominal","Exemplary"],a:0,
  yes:"Right. Nominal damages recognise the right.",no:"Not this one. Exemplary damages punish. Here the tiny amount only recognises the right: nominal."},
 {k:"big",e:"🛑",h:"2. Injunction",p:["A court order to do, or not to do, something.","Example: stop playing loud music at night."]},
 {k:"sort",h:"Two kinds of injunction",hint:"Tap each card",items:[
  ["⏳","Temporary","Given during the case, till it is decided."],
  ["📌","Permanent","Given at the end of the case."]]},
 {k:"big",e:"✋",h:"3. Self-help",p:["Sometimes you can act yourself: remove a nuisance, re-enter your land, take back your goods.","But never use more force than needed."]},
 {k:"exam",h:"Write this in your exam",line:"Remedies in tort are judicial (damages and injunction) and extra-judicial (self-help, such as abatement of nuisance, re-entry on land and recaption of goods).",tip:"List the four kinds of damages with one line each."},
 {k:"end",h:"In one line",line:"Remedies = damages (money) + injunction (court order) + self-help (careful)."}
]},

/* ───── Unit 2 ───── */
u2l1:{title:"Volenti non fit injuria",minutes:2,cards:[
 {k:"big",e:"🙋",h:"Volenti non fit injuria",p:["Meaning: to a willing person, no injury is done.","If you freely agree to a risk, you cannot sue later."]},
 {k:"story",e:"🏏",h:"Think of a cricket match",lines:[
  "You go to watch a match from the stands.",
  "A ball hits you in the normal course of the game.",
  "You knew this could happen and chose to sit there.",
  "So you cannot sue. You accepted the risk."]},
 {k:"story",e:"🏎️",h:"The real case",lines:[
  "Hall paid to watch a car race.",
  "Two cars touched. One flew into the crowd and hurt him.",
  "The court said: spectators accept this risk. Not liable.",
  "Case: Hall v Brooklands Auto Racing Club."]},
 {k:"big",e:"⚠️",h:"Knowing is not agreeing",p:["Only knowing about a risk is not enough.","The person must freely agree to it."]},
 {k:"story",e:"🪨",h:"The quarry worker",lines:[
  "Smith drilled rocks. A crane swung stones over his head.",
  "He knew about it, but he never agreed to the danger.",
  "A stone fell and hurt him. Employer liable.",
  "Case: Smith v Baker."]},
 {k:"check",q:"A worker knows about a danger at work but never agreed to it. Can the employer use volenti?",o:["No","Yes"],a:0,
  yes:"Correct. Knowledge is not consent (Smith v Baker).",no:"Not quite. Only knowing is not agreeing. Volenti fails (Smith v Baker)."},
 {k:"story",e:"🐎",h:"Rescuers are protected",lines:[
  "Horses ran wild on a busy street.",
  "A policeman ran to stop them and got hurt.",
  "Volenti did not apply. A rescuer is not treated as a willing person.",
  "Case: Haynes v Harwood."]},
 {k:"exam",h:"Write this in your exam",line:"Volenti non fit injuria: a person who freely consents to a risk cannot claim damages for harm from it. Consent must be free; mere knowledge is not enough (Smith v Baker). The defence does not apply to rescuers (Haynes v Harwood).",tip:"Use Hall v Brooklands as the main example."},
 {k:"end",h:"In one line",line:"Freely agreed to the risk = no case. Only knew about it = still a case."}
]},

u2l2:{title:"Other general defences",minutes:2,cards:[
 {k:"big",e:"🛡️",h:"More defences",p:["A defence = a reason the defendant gives to escape liability.","Let us see four more."]},
 {k:"story",e:"🎯",h:"1. Inevitable accident",lines:[
  "Powell fired at a bird during a shoot.",
  "The pellet bounced off a tree and hit Stanley.",
  "No amount of care could have stopped it. Not liable.",
  "Case: Stanley v Powell."]},
 {k:"story",e:"🌧️",h:"2. Act of God",lines:[
  "Marsland had lakes on his land.",
  "Rain came, heavier than anyone could remember.",
  "The banks broke. Nobody could expect such rain. Not liable.",
  "Case: Nichols v Marsland. Also called vis major."]},
 {k:"check",q:"An extraordinary flood, beyond anyone's imagination, causes damage. Which defence?",o:["Act of God","Volenti"],a:0,
  yes:"Right. A natural force so unusual nobody could expect it.",no:"Not this one. Nobody agreed to a risk here. It is an Act of God."},
 {k:"story",e:"🚂",h:"3. Statutory authority",lines:[
  "A law allowed a railway to run trains.",
  "Sparks from an engine burnt Vaughan's woods.",
  "The company took all care. Harm that cannot be avoided is not actionable.",
  "Case: Vaughan v Taff Vale Railway."]},
 {k:"sort",h:"4. Two more",hint:"Tap each card",items:[
  ["🤺","Private defence","Reasonable force to protect yourself or your property."],
  ["🔥","Necessity","Some harm done to stop a bigger harm."]]},
 {k:"reveal",h:"Do not mix these up",hint:"Tap each word",items:[
  ["Inevitable accident","A human act; harm could not be avoided even with care."],
  ["Act of God","A natural force, so unusual no one could expect it."]]},
 {k:"exam",h:"Write this in your exam",line:"General defences include inevitable accident (Stanley v Powell), Act of God (Nichols v Marsland), statutory authority (Vaughan v Taff Vale Railway), private defence and necessity.",tip:"Give one line of facts for each case."},
 {k:"end",h:"In one line",line:"Accident nobody could avoid, God's force, a law's permission, self-protection, necessity."}
]},

u2l3:{title:"Vicarious liability",minutes:2,cards:[
 {k:"big",e:"👔",h:"Vicarious liability",p:["One person pays for another person's tort.","Most common: the employer pays for the employee's wrong."]},
 {k:"story",e:"🚌",h:"A simple picture",lines:[
  "Raju drives a bus for a company in Hubballi.",
  "While on duty, he drives rashly and hits a car.",
  "The car owner can sue the bus company too.",
  "Why? Raju did it in the course of his job."]},
 {k:"big",e:"🔍",h:"The test",p:["Was the wrong done in the course of employment?","Even a wrong way of doing the job counts."]},
 {k:"story",e:"🚬",h:"Petrol and a match",lines:[
  "A tanker driver was unloading petrol at a garage.",
  "He lit a cigarette and threw the match. Fire!",
  "Unloading was his job; he just did it carelessly.",
  "Employer liable. (Century Insurance case)"]},
 {k:"story",e:"🏁",h:"Racing against orders",lines:[
  "A bus company told drivers not to race other buses.",
  "A driver raced anyway and caused a crash.",
  "He was still driving the bus for the company.",
  "Employer liable. (Limpus v London General Omnibus)"]},
 {k:"check",q:"An employee breaks the employer's rule while doing his job and causes harm. Is the employer liable?",o:["Yes","No"],a:0,
  yes:"Correct. A wrong way of doing the job is still in the course of employment.",no:"Not quite. A forbidden way of doing the job still counts (Limpus case)."},
 {k:"big",e:"📄",h:"Even fraud for himself",p:["A clerk cheated a client to take her property for himself.","The firm was still liable. (Lloyd v Grace, Smith & Co)"]},
 {k:"big",e:"🧰",h:"The usual exception",p:["Generally, you are not liable for an independent contractor.","Example: a plumber you call for one job is not your servant."]},
 {k:"exam",h:"Write this in your exam",line:"Vicarious liability makes the master liable for the tort of his servant done in the course of employment, even if done in a wrongful or forbidden way (Century Insurance; Limpus).",tip:"Mention that there is generally no liability for an independent contractor."},
 {k:"end",h:"In one line",line:"Employee's wrong on the job = employer also pays."}
]},

u2l4:{title:"Liability of the State",minutes:2,cards:[
 {k:"big",e:"🏛️",h:"Can you sue the Government?",p:["Yes. Article 300 of the Constitution says the Government can sue and be sued.","But when is it liable? Let us see."]},
 {k:"story",e:"🚙",h:"State liable",lines:[
  "A Government jeep was coming back from repair.",
  "The driver drove rashly and hit a man on the footpath. He died.",
  "The Supreme Court said: the State must pay.",
  "Case: State of Rajasthan v Vidyawati (1962)."]},
 {k:"story",e:"🪙",h:"State not liable",lines:[
  "Police took a jeweller's gold into custody.",
  "A constable ran away with it.",
  "The Court said: keeping seized goods is a sovereign function. State not liable.",
  "Case: Kasturi Lal v State of UP (1965)."]},
 {k:"reveal",h:"Key word",hint:"Tap it",items:[
  ["Sovereign function","A power only a State has, like police, army or courts. Old view: no liability for these."]]},
 {k:"big",e:"🔄",h:"Then the law moved on",p:["When the State breaks a fundamental right, it must pay compensation.","Sovereign immunity is no defence there."]},
 {k:"sort",h:"Two big cases",hint:"Tap each card",items:[
  ["⛓️","Rudul Sah (1983)","Kept in jail for years after acquittal. Compensation ordered."],
  ["⚖️","Nilabati Behera (1993)","Son died in police custody. State must pay."]]},
 {k:"check",q:"A person dies in police custody. Can the State say 'sovereign function' and escape?",o:["No","Yes"],a:0,
  yes:"Correct. For violation of fundamental rights, the State must pay (Nilabati Behera).",no:"Not today. After Nilabati Behera, sovereign immunity is no defence for violation of fundamental rights."},
 {k:"exam",h:"Write this in your exam",line:"Under Article 300, the State can be sued. Vidyawati held the State liable; Kasturi Lal applied sovereign immunity; later, Rudul Sah and Nilabati Behera held that the State must compensate for violation of fundamental rights.",tip:"Show the change over time: old view → new view."},
 {k:"end",h:"In one line",line:"State can be sued; for broken fundamental rights, it must pay."}
]},

/* ───── Unit 3 ───── */
u3l1:{title:"Negligence",minutes:2,cards:[
 {k:"big",e:"🍺",h:"Negligence",p:["The most common tort in real life.","Simple meaning: not taking the care you should have taken."]},
 {k:"big",e:"📋",h:"Three things to prove",p:["1. The defendant had a duty of care.","2. He broke that duty.","3. Damage was caused by that breach."]},
 {k:"story",e:"🐌",h:"The snail in the bottle",lines:[
  "A friend bought Mrs Donoghue a bottle of ginger beer.",
  "The bottle was dark. She drank some, then found a dead snail.",
  "She fell ill. She had no contract with the maker.",
  "Still, the maker owed her a duty of care. Case: Donoghue v Stevenson (1932)."]},
 {k:"reveal",h:"The neighbour principle",hint:"Tap it",items:[
  ["Who is my 'neighbour'?","Anyone so closely affected by my act that I should keep them in mind. The maker must think of the person who drinks."]]},
 {k:"big",e:"🧑",h:"The standard",p:["What would a reasonable, careful person do in the same situation?","If you fall below that, you broke the duty."]},
 {k:"check",q:"Duty and breach are proved, but no damage was caused. Is negligence complete?",o:["No","Yes"],a:0,
  yes:"Right. All three are needed: duty, breach and damage.",no:"Not quite. Negligence needs damage caused by the breach."},
 {k:"story",e:"🛵",h:"Try it yourself",lines:[
  "Kavya rides fast in rain near a school in Mysuru.",
  "Duty: riders must take care of people on the road.",
  "Breach: a careful rider would slow down.",
  "Damage: a child is hurt. Negligence is complete."]},
 {k:"exam",h:"Write this in your exam",line:"Negligence is the breach of a legal duty to take care which results in damage to the plaintiff. The plaintiff must prove duty, breach and consequent damage (Donoghue v Stevenson).",tip:"Explain the neighbour principle in two lines."},
 {k:"end",h:"In one line",line:"Negligence = duty + breach + damage."}
]},

u3l2:{title:"Res ipsa loquitur and remoteness",minutes:2,cards:[
 {k:"big",e:"🗣️",h:"Res ipsa loquitur",p:["Meaning: the thing speaks for itself.","Sometimes the accident itself shows someone was careless."]},
 {k:"story",e:"🛢️",h:"The falling barrel",lines:[
  "Byrne was walking past a warehouse.",
  "A heavy barrel fell from a window and hit him.",
  "He could not say how it fell.",
  "Barrels do not fall without carelessness. Negligence presumed. (Byrne v Boadle)"]},
 {k:"big",e:"✅",h:"When it applies",p:["1. Such an accident normally does not happen without negligence.","2. The thing was under the defendant's control."]},
 {k:"story",e:"🕰️",h:"An Indian example",lines:[
  "A clock tower in Chandni Chowk, Delhi, suddenly fell.",
  "People died. The Municipal Corporation controlled it.",
  "Strong towers do not fall without poor care.",
  "Corporation liable. (MCD v Subhagwanti, 1966)"]},
 {k:"big",e:"📏",h:"Now: remoteness",p:["Even if you are negligent, you do not pay for every far-away result.","You pay only for damage that is not too remote."]},
 {k:"sort",h:"Two tests",hint:"Tap each card",items:[
  ["🔥","Re Polemis","Old test: liable for all direct results. A dropped plank caused a spark and the ship burnt."],
  ["🛳️","Wagon Mound","Main test now: liable only for damage that was reasonably foreseeable."]]},
 {k:"check",q:"Which test is mainly used now for remoteness?",o:["Reasonable foreseeability","All direct consequences"],a:0,
  yes:"Correct. Wagon Mound's foreseeability test.",no:"Not quite. The direct-consequence test (Re Polemis) is the older one."},
 {k:"exam",h:"Write this in your exam",line:"Res ipsa loquitur applies where the accident would not ordinarily happen without negligence and the thing was under the defendant's control (Byrne v Boadle; MCD v Subhagwanti). For remoteness, the test is reasonable foreseeability (Wagon Mound).",tip:"Contrast Re Polemis with Wagon Mound."},
 {k:"end",h:"In one line",line:"The accident can show carelessness; you pay only for what you could foresee."}
]},

u3l3:{title:"Nuisance",minutes:2,cards:[
 {k:"big",e:"🔊",h:"Nuisance",p:["Unlawful interference with a person's use or enjoyment of land.","Think: smoke, smell, noise, dust, shaking."]},
 {k:"story",e:"🏭",h:"A simple story",lines:[
  "A small factory opens next to Lakshmi's house in Mangaluru.",
  "Every night: loud machines and thick smoke.",
  "She cannot sleep or open her windows.",
  "This unreasonable interference is a private nuisance."]},
 {k:"sort",h:"Two kinds",hint:"Tap each card",items:[
  ["🏠","Private nuisance","Affects a person's use of his land. Must be unreasonable."],
  ["🛣️","Public nuisance","Affects the public at large, like blocking a road. Also a crime (BNS, 2023, s.270)."]]},
 {k:"big",e:"☝️",h:"Public nuisance: who can sue?",p:["A private person can sue only if he suffers special damage, more than others."]},
 {k:"check",q:"A road is blocked. Everyone is delayed equally. Can one person sue for public nuisance?",o:["No","Yes"],a:0,
  yes:"Right. He needs special damage, more than the public.",no:"Not quite. Without special damage beyond others, a private person cannot sue."},
 {k:"big",e:"🚫",h:"A defence that does NOT work",p:["'You came to the nuisance': you moved in after the factory started.","This is not a defence."]},
 {k:"reveal",h:"Remedies",hint:"Tap each one",items:[
  ["Damages","Money for the harm."],
  ["Injunction","Court order to stop the nuisance."],
  ["Abatement","Removing the nuisance yourself, without extra force."]]},
 {k:"exam",h:"Write this in your exam",line:"Nuisance is an unlawful interference with a person's use or enjoyment of land or of a right over it. Public nuisance is also an offence under the BNS, 2023 (s.270); a private person may sue for it only on proof of special damage.",tip:"Mention that coming to the nuisance is no defence."},
 {k:"end",h:"In one line",line:"Nuisance = unreasonable disturbance of your land; public one needs special damage to sue."}
]},

u3l4:{title:"Strict and absolute liability",minutes:2,cards:[
 {k:"big",e:"☣️",h:"Liable even without fault",p:["Usually you must prove carelessness.","For dangerous things, the law is stricter."]},
 {k:"story",e:"🌊",h:"Rylands v Fletcher (1868)",lines:[
  "Rylands built a reservoir on his land.",
  "Water went through hidden old mine shafts.",
  "It flooded Fletcher's coal mine nearby.",
  "Rylands was not careless, but still liable. This is strict liability."]},
 {k:"reveal",h:"Three essentials",hint:"Tap each one",items:[
  ["Dangerous thing","Something likely to do harm if it escapes: water, gas, chemicals."],
  ["Escape","It must get out of the defendant's land."],
  ["Non-natural use","Special use of land, not ordinary use."]]},
 {k:"big",e:"🚪",h:"Strict liability has exceptions",p:["Plaintiff's own fault, Act of God, act of a stranger, consent, statutory authority."]},
 {k:"story",e:"🏭",h:"India goes further",lines:[
  "1985: oleum gas leaked from a factory in Delhi.",
  "The Supreme Court made a new rule: absolute liability.",
  "Hazardous industries are liable with NO exceptions.",
  "Case: M.C. Mehta v Union of India (1987)."]},
 {k:"sort",h:"Side by side",hint:"Tap each card",items:[
  ["🇬🇧","Strict liability","Rylands v Fletcher. Liable without fault, but exceptions allowed."],
  ["🇮🇳","Absolute liability","M.C. Mehta. Hazardous industry: no exceptions; bigger enterprise, bigger compensation."]]},
 {k:"check",q:"A hazardous chemical factory pleads 'Act of God'. Under M.C. Mehta, does it escape?",o:["No","Yes"],a:0,
  yes:"Correct. Absolute liability allows no exceptions.",no:"Not quite. Under absolute liability, no exception is allowed."},
 {k:"exam",h:"Write this in your exam",line:"Under Rylands v Fletcher, one who brings a dangerous thing on land for non-natural use is liable if it escapes, subject to exceptions. M.C. Mehta v Union of India laid down absolute liability for hazardous industries, with no exceptions.",tip:"Draw a two-column table: strict vs absolute."},
 {k:"end",h:"In one line",line:"Strict = no fault needed, exceptions allowed. Absolute = no exceptions at all."}
]},

/* ───── Unit 4 ───── */
u4l1:{title:"Assault and battery",minutes:2,cards:[
 {k:"big",e:"✊",h:"Assault and battery",p:["Two torts that often come together.","One is fear. The other is touch."]},
 {k:"sort",h:"The difference",hint:"Tap each card",items:[
  ["😨","Assault","An act that makes you reasonably fear immediate force. No touching needed."],
  ["👊","Battery","Actually using force on you without lawful reason. Even a small touch in anger."]]},
 {k:"story",e:"🪑",h:"The raised fist",lines:[
  "At a meeting, Myers got angry.",
  "He rushed at the chairman with his fist raised.",
  "Others stopped him just before he reached.",
  "No touch, but real fear: assault. (Stephens v Myers)"]},
 {k:"check",q:"Ravi swings a stick at Suresh and misses. Suresh was afraid. What is it?",o:["Assault","Battery"],a:0,
  yes:"Right. Fear of immediate force, no touch: assault.",no:"Not quite. Battery needs actual force. Here there was only fear."},
 {k:"check",q:"Ravi angrily pushes Suresh's shoulder. What is it?",o:["Battery","Only assault"],a:0,
  yes:"Correct. Actual force, even small, in anger: battery.",no:"Not quite. He actually touched him with force. That is battery."},
 {k:"big",e:"💬",h:"Words alone?",p:["Mere words are usually not assault.","Words can even remove the fear: 'If you were not my friend, I would beat you.'"]},
 {k:"exam",h:"Write this in your exam",line:"Assault is an act causing reasonable apprehension of immediate force (Stephens v Myers). Battery is the intentional application of force to another without lawful justification.",tip:"Add: every battery usually includes an assault, but not every assault is a battery."},
 {k:"end",h:"In one line",line:"Assault = fear of force. Battery = actual force."}
]},

u4l2:{title:"False imprisonment and malicious prosecution",minutes:2,cards:[
 {k:"big",e:"🔒",h:"False imprisonment",p:["Total restraint of a person's movement without lawful reason.","Even for a short time. No jail is needed."]},
 {k:"story",e:"🌉",h:"One way blocked",lines:[
  "Part of a bridge was fenced off for a boat race.",
  "Bird was stopped from going forward.",
  "But he was free to go back the way he came.",
  "Not complete restraint, so not false imprisonment. (Bird v Jones)"]},
 {k:"story",e:"🚪",h:"He did not even know",lines:[
  "Meering was asked to wait in a room.",
  "Two guards stood outside to stop him leaving.",
  "He did not know they were there.",
  "Still false imprisonment. (Meering v Grahame-White)"]},
 {k:"check",q:"A shop locks Ramesh in a room for 10 minutes without reason. Is it false imprisonment?",o:["Yes","No"],a:0,
  yes:"Correct. Total restraint, even for a short time.",no:"Not quite. A short time is enough if the restraint is total and unlawful."},
 {k:"big",e:"⚖️",h:"Malicious prosecution",p:["Someone drags you to a criminal case without reason, out of malice.","You can sue them after the case ends."]},
 {k:"reveal",h:"Five things to prove",hint:"Tap each one",items:[
  ["1. Prosecution","The defendant started it."],
  ["2. No reasonable cause","No reasonable and probable cause."],
  ["3. Malice","A wrong motive."],
  ["4. Ended for you","The case ended in the plaintiff's favour."],
  ["5. Damage","Loss to name, body or money."]]},
 {k:"exam",h:"Write this in your exam",line:"False imprisonment is the total restraint of a person's liberty without lawful justification (Bird v Jones; Meering v Grahame-White). Malicious prosecution requires prosecution by the defendant, absence of reasonable and probable cause, malice, termination in the plaintiff's favour, and damage.",tip:"Number the five essentials."},
 {k:"end",h:"In one line",line:"Complete restraint = false imprisonment. Case filed with malice, no cause, lost = malicious prosecution."}
]},

u4l3:{title:"Defamation",minutes:2,cards:[
 {k:"big",e:"🗞️",h:"Defamation",p:["Publishing a false statement that lowers a person's name in the eyes of right-thinking people."]},
 {k:"sort",h:"Two forms",hint:"Tap each card",items:[
  ["✍️","Libel","Permanent form: writing, print, picture, online post."],
  ["🗣️","Slander","Spoken words or gestures."]]},
 {k:"check",q:"A false post on Instagram says a doctor sells fake medicine. Libel or slander?",o:["Libel","Slander"],a:0,
  yes:"Right. An online post is permanent: libel.",no:"Not quite. A post stays; it is a permanent form: libel."},
 {k:"reveal",h:"Three essentials",hint:"Tap each one",items:[
  ["Defamatory","The statement lowers his reputation."],
  ["Refers to him","People understand it is about the plaintiff."],
  ["Published","Told to at least one third person."]]},
 {k:"story",e:"✉️",h:"Is a private letter enough?",lines:[
  "Ravi writes a false, insulting letter only to Suresh.",
  "No one else reads it.",
  "No third person, so no publication.",
  "So no defamation."]},
 {k:"sort",h:"Defences",hint:"Tap each card",items:[
  ["✅","Truth","Also called justification."],
  ["🗳️","Fair comment","Honest opinion on a public matter."],
  ["🏛️","Privilege","Absolute (Parliament, courts) or qualified (a duty to tell)."]]},
 {k:"big",e:"🚔",h:"Also a crime",p:["Defamation is also an offence under the BNS, 2023 (s.356)."]},
 {k:"exam",h:"Write this in your exam",line:"Defamation is the publication of a false statement which lowers a person's reputation in the estimation of right-thinking members of society. Essentials: defamatory statement, reference to the plaintiff, publication. Defences: truth, fair comment and privilege.",tip:"Add libel vs slander with one example each."},
 {k:"end",h:"In one line",line:"False + lowers name + about him + told to others = defamation."}
]},

u4l4:{title:"Trespass",minutes:2,cards:[
 {k:"big",e:"🚧",h:"Trespass to land",p:["Entering or staying on someone's land without permission, or putting something on it."]},
 {k:"big",e:"⚡",h:"No loss needed",p:["Trespass is actionable per se.","You can sue even if nothing was damaged."]},
 {k:"check",q:"Suresh walks across Ravi's field without permission. Nothing is damaged. Can Ravi sue?",o:["Yes","No"],a:0,
  yes:"Correct. Trespass is actionable per se.",no:"Not quite. For trespass, no loss is needed."},
 {k:"story",e:"🎫",h:"Trespass ab initio",lines:[
  "An officer enters a shop with legal authority.",
  "Then he misuses that authority inside.",
  "The law treats him as a trespasser from the beginning.",
  "Ab initio = from the start."]},
 {k:"big",e:"📦",h:"Trespass to goods",p:["Wrongful interference with goods in another's possession.","Example: taking someone's bike without asking."]},
 {k:"sort",h:"Two more wrongs to goods",hint:"Tap each card",items:[
  ["💸","Conversion","Dealing with someone's goods as your own: selling, destroying, keeping."],
  ["🙅","Detinue","Wrongly keeping goods after the owner asks for them."]]},
 {k:"exam",h:"Write this in your exam",line:"Trespass to land is an unjustified entry on, or interference with, land in another's possession. It is actionable per se. Abuse of authority given by law makes a person a trespasser ab initio.",tip:"Add conversion and detinue in one line each."},
 {k:"end",h:"In one line",line:"Entering without permission = trespass, even without loss."}
]},

/* ───── Unit 5 ───── */
u5l1:{title:"Who is a consumer?",minutes:2,cards:[
 {k:"big",e:"🛒",h:"Who is a consumer?",p:["Use the Consumer Protection Act, 2019.","The old 1986 Act is repealed."]},
 {k:"big",e:"🧾",h:"The meaning (s.2(7))",p:["A person who buys goods or hires services, for payment.","Online purchases are included."]},
 {k:"story",e:"📱",h:"A simple story",lines:[
  "Kavya buys a phone online for her own use.",
  "It stops working in a week. The seller ignores her.",
  "She paid, and bought for herself.",
  "She is a consumer. She can complain."]},
 {k:"big",e:"🏪",h:"Who is NOT a consumer",p:["One who buys for resale or for a commercial purpose.","But buying to earn a living by self-employment is allowed."]},
 {k:"check",q:"A shopkeeper buys 100 phones to sell in his shop. Is he a consumer for those phones?",o:["No","Yes"],a:0,
  yes:"Right. Buying for resale is excluded.",no:"Not quite. Goods bought for resale are excluded."},
 {k:"check",q:"Raju buys one auto-rickshaw to drive himself and earn a living. Consumer?",o:["Yes","No"],a:0,
  yes:"Correct. Self-employment for livelihood is allowed.",no:"Not quite. Buying to earn a livelihood by self-employment is allowed."},
 {k:"reveal",h:"What can you complain about?",hint:"Tap each one",items:[
  ["Defect","A fault in goods."],
  ["Deficiency","A fault in service."],
  ["Unfair trade practice","Cheating ways of selling, false claims."],
  ["Overcharging","Taking more than the price allowed."]]},
 {k:"big",e:"🩺",h:"Doctors too",p:["Paid medical services are covered.","Case: IMA v V.P. Shantha."]},
 {k:"exam",h:"Write this in your exam",line:"Under s.2(7) of the Consumer Protection Act, 2019, a consumer is one who buys goods or hires services for consideration, including online, but not for resale or commercial purpose (self-employment for livelihood is allowed).",tip:"Cite IMA v V.P. Shantha for medical services."},
 {k:"end",h:"In one line",line:"Paid for own use = consumer. Bought to resell = not."}
]},

u5l2:{title:"Consumer Commissions",minutes:2,cards:[
 {k:"big",e:"🏢",h:"Where to complain",p:["Consumer cases go to Consumer Commissions.","There are three levels."]},
 {k:"sort",h:"Three levels",hint:"Tap each card",items:[
  ["1️⃣","District Commission","Value up to ₹50 lakh."],
  ["2️⃣","State Commission","Above ₹50 lakh, up to ₹2 crore."],
  ["3️⃣","National Commission","Above ₹2 crore. Also called NCDRC."]]},
 {k:"check",q:"Kavya paid ₹80,000 for a phone. Which Commission?",o:["District","National"],a:0,
  yes:"Right. Up to ₹50 lakh goes to the District Commission.",no:"Not quite. ₹80,000 is well within the District limit of ₹50 lakh."},
 {k:"big",e:"⏰",h:"Time limit",p:["File within 2 years from the cause of action (s.69).","Late filing can be allowed for sufficient cause."]},
 {k:"big",e:"📍",h:"Where to file",p:["You can file where you live or work (s.34).","No need to go to the seller's city."]},
 {k:"reveal",h:"Do not confuse",hint:"Tap it",items:[
  ["CCPA","Central Consumer Protection Authority. A different body. It acts on unfair trade practices and misleading ads."]]},
 {k:"exam",h:"Write this in your exam",line:"The 2019 Act sets up District, State and National Commissions. Under the 2021 Rules, the District Commission hears complaints up to ₹50 lakh, the State above ₹50 lakh up to ₹2 crore, and the National above ₹2 crore. Limitation: 2 years (s.69).",tip:"Check the latest notification for limits before the exam."},
 {k:"end",h:"In one line",line:"District → State → National; 2 years; file where you live."}
]},

u5l3:{title:"Motor accident compensation",minutes:2,cards:[
 {k:"big",e:"🚗",h:"Motor accident compensation",p:["The law: Motor Vehicles Act, 1988.","It helps road accident victims get money."]},
 {k:"big",e:"🛡️",h:"Insurance is a must",p:["Third-party insurance is compulsory (s.146).","It pays for harm to other people on the road."]},
 {k:"story",e:"🚦",h:"No-fault liability (s.164)",lines:[
  "A truck hits Ramesh. He dies.",
  "His family does not need to prove the driver's fault.",
  "They can get ₹5 lakh for death.",
  "For grievous hurt: ₹2.5 lakh."]},
 {k:"check",q:"Under no-fault liability, must the family prove the driver was careless?",o:["No","Yes"],a:0,
  yes:"Correct. That is why it is called no-fault.",no:"Not quite. Under s.164, fault need not be proved."},
 {k:"story",e:"❓",h:"Hit-and-run (s.161)",lines:[
  "A vehicle hits Suresh and drives away.",
  "Nobody can trace the vehicle.",
  "Under the 2022 Scheme: ₹2 lakh for death, ₹50,000 for grievous hurt."]},
 {k:"reveal",h:"Where to claim",hint:"Tap it",items:[
  ["MACT","Motor Accidents Claims Tribunal. Claims go here under s.165 and s.166."]]},
 {k:"exam",h:"Write this in your exam",line:"Under the Motor Vehicles Act, 1988, third-party insurance is compulsory (s.146). Section 164 gives no-fault compensation (₹5 lakh death, ₹2.5 lakh grievous hurt); s.161 covers hit-and-run. Claims lie before the MACT (ss.165–166).",tip:"Check the latest notifications for amounts."},
 {k:"end",h:"In one line",line:"Insurance compulsory; no-fault ₹5 lakh death; hit-and-run fund; claim at MACT."}
]},

u5l4:{title:"Road accident: help and time limits",minutes:2,cards:[
 {k:"big",e:"🤝",h:"Helping at an accident",p:["Many people fear trouble if they help.","The law protects them."]},
 {k:"story",e:"🚑",h:"Good Samaritan (s.134A)",lines:[
  "Kavya sees a bike accident on the highway.",
  "She takes the injured man to hospital.",
  "She helped in good faith.",
  "She is protected from civil and criminal action."]},
 {k:"check",q:"A person helps an accident victim in good faith. Can he be held liable for helping?",o:["No","Yes"],a:0,
  yes:"Correct. Section 134A protects a Good Samaritan.",no:"Not quite. A Good Samaritan who helps in good faith is protected."},
 {k:"big",e:"🏥",h:"Cashless treatment (s.162)",p:["Under the 2025 Scheme: up to ₹1.5 lakh per victim, for up to 7 days from the accident.","This is treatment, not a Tribunal award."]},
 {k:"big",e:"⏰",h:"Time to claim",p:["Apply within 6 months (s.166(3)).","A 2026 amendment (from 15 August 2026) lets the Tribunal accept a late claim within a further 12 months, for sufficient cause."]},
 {k:"sort",h:"Do not mix up",hint:"Tap each card",items:[
  ["🚦","s.164","No-fault compensation."],
  ["❓","s.161","Hit-and-run compensation."],
  ["🏥","s.162","Cashless treatment."]]},
 {k:"exam",h:"Write this in your exam",line:"Section 134A protects a Good Samaritan who helps an accident victim in good faith. Section 162 provides cashless treatment. A claim under s.166 must be filed within 6 months (s.166(3)).",tip:"Check the latest notifications before writing exact amounts."},
 {k:"end",h:"In one line",line:"Help freely (s.134A), free treatment (s.162), claim within 6 months."}
]}
});
})(window);
