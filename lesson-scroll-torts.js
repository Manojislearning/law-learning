/* Lesson Scroll v86 — Law of Torts, Units 1 and 2 (8 lessons), long beginner versions.
   Method: meet each hard word slowly (say it, split it, remember it), see it in a local story,
   compare look-alike words side by side, sort small stories, then the cases and the exam line.
   Built from the checked notes in torts-path-data.js and the Case Book. Study help, not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT 1 — BASICS OF TORT ═════════════ */
u1l1:{title:"What is a tort?",cards:[
 {k:"big",e:"⚖️",h:"What is a tort?",p:["No law background needed. We go slowly, one idea per screen.","Three parts: the story, the words, the exam answer.","Swipe up to start."]},
 {k:"chapter",n:"Part 1",h:"A story first",p:"Law is easier when you see it happen."},
 {k:"story",e:"🛵",tag:"Jayanagar, Bengaluru",h:"Ravi and Suresh",lines:[
  "Ravi rides his bike fast and carelessly through a narrow road.",
  "He crashes into Suresh's parked car. 💥",
  "The bumper is broken. Suresh pays ₹20,000 at the garage.",
  "Suresh is angry: “Ravi damaged my car. Why should I pay?”"]},
 {k:"think",q:"Ravi has not committed a big crime like theft. He also broke no agreement with Suresh. So can Suresh do anything?",a:"Yes. Ravi did a wrong to Suresh, one person to another. Suresh can file a case in a civil court and ask Ravi to pay. That kind of wrong is called a tort."},
 {k:"big",e:"👉",h:"So, what is a tort?",p:["A tort is a civil wrong done by one person to another.","The person hurt can go to court and ask for money."]},
 {k:"chapter",n:"Part 2",h:"The words, slowly",p:"Each new word gets its own screen."},
 {k:"word",w:"Tort",say:"TORT (rhymes with 'short')",parts:[["tortum","Latin: twisted"]],means:"A civil wrong between people.",ex:"Same root as 'torture' and 'torque' — both are about twisting.",hook:"Tort = TWISTED behaviour. Straight behaviour hurts nobody; twisted behaviour does."},
 {k:"word",w:"Civil wrong",say:"SI-vil wrong",parts:[["civil","between citizens"],["wrong","harm to someone"]],means:"A wrong where the person hurt sues for money, not the State for punishment.",hook:"Civil = Citizen vs Citizen."},
 {k:"reveal",h:"Two people in every case",hint:"Tap each word",items:[
  ["Plaintiff (PLAIN-tiff)","The person who files the case. Here: Suresh. Think: he 'complains' — plaintiff sounds like 'complaint'."],
  ["Defendant (de-FEN-dant)","The person who is sued. Here: Ravi. He has to 'defend' himself."]]},
 {k:"word",w:"Damages",say:"DAM-ij-iz",parts:[["damage","harm, loss"],["-s","plural"]],means:"Money the court orders the wrongdoer to pay.",ex:"Suresh asks for ₹20,000 damages.",hook:"Damage (no s) = the harm. Damages (with s) = the money for the harm."},
 {k:"trap",wrong:"Damage and damages mean the same thing.",right:"Damage = the harm (a broken bumper). Damages = the money the court gives for it (₹20,000)."},
 {k:"word",w:"Unliquidated",say:"un-LIK-wi-day-tid",parts:[["un","not"],["liquidated","fixed, settled"]],means:"Not fixed in advance. The judge decides the amount.",hook:"Liquid money is ready in hand. UN-liquidated = not ready, the judge has to work it out."},
 {k:"compare",h:"Fixed or not fixed?",cols:["Liquidated","Unliquidated"],rows:[
  ["Amount decided","Before, by the parties","Later, by the judge"],
  ["Example","Contract says: delay = ₹500 a day","Tort: the judge decides Suresh's ₹20,000"],
  ["Usually found in","Contracts","Torts"]],tip:"Tort damages are unliquidated."},
 {k:"chapter",n:"Part 3",h:"Tort, crime or contract?",p:"The three are cousins. Learn the difference once and you have it for life."},
 {k:"compare",h:"Three kinds of wrongs",cols:["Tort","Crime","Contract"],rows:[
  ["Wrong against","A person","Society, the State","A party to a promise"],
  ["Who files the case","The person hurt","The State (police)","The other party"],
  ["What the court gives","Money (damages)","Punishment: jail, fine","Damages for the broken promise"],
  ["Example","Careless bike crash","Theft of a phone","Builder misses the agreed date"]],tip:"Ask two questions: who files, and what do they get?"},
 {k:"story",e:"👋",h:"One act, two cases",lines:[
  "In an argument, Ravi slaps Suresh.",
  "Crime: the State can prosecute Ravi for causing hurt.",
  "Tort: Suresh can also sue Ravi for money. This tort is called battery.",
  "So one act can be both a crime and a tort. Two different courts, two different results."]},
 {k:"bucket",h:"Sort them",hint:"Tap Tort or Crime for each",bins:["Tort (sue for money)","Crime (State punishes)"],items:[
  ["A neighbour's loud factory spoils your sleep. You want money and an order to stop.",0,"A private wrong to you: a tort (nuisance)."],
  ["The police file a case against a man for stealing a phone.",1,"The State prosecutes: a crime."],
  ["A careless driver hits your car. You sue for repair costs.",0,"You sue for money: a tort (negligence)."],
  ["The State prosecutes a man for murder.",1,"The State prosecutes and punishes: a crime."]]},
 {k:"check",q:"In a tort case, who files the case?",o:["The person who was hurt","The police"],a:0,
  yes:"Right. In a tort, the person who suffered files the case.",no:"Not this time. The police and the State file crime cases. In a tort, the person who suffered files it."},
 {k:"check",q:"In tort, who decides how much money is paid?",o:["The court","It is fixed before"],a:0,
  yes:"Correct. That is why tort damages are called unliquidated.",no:"Not quite. In tort, the court decides the amount, so the damages are unliquidated."},
 {k:"chapter",n:"Part 4",h:"Write it in the exam"},
 {k:"exam",h:"The definition to learn",line:"Section 2(m) of the Limitation Act, 1963: “tort” means a civil wrong which is not exclusively a breach of contract or breach of trust.",tip:"Write this first. Then explain it in your own words."},
 {k:"reveal",h:"A full answer in 4 steps",hint:"Tap each step",items:[
  ["1. Define","Give the s.2(m) definition."],
  ["2. Explain","A civil wrong; the injured person sues; the court gives unliquidated damages."],
  ["3. Compare","A short table: tort vs crime vs contract."],
  ["4. Example","Ravi's careless bike crash, in your own words."]]},
 {k:"end",h:"In one line",line:"Tort = a civil wrong → the person hurt sues → the court decides the damages."}
]},

u1l2:{title:"Injuria and Damnum",cards:[
 {k:"big",e:"🧩",h:"Injuria and Damnum",p:["These two Latin words confuse almost every first-year student.","We will take them very slowly. By the end, you will never mix them up."]},
 {k:"chapter",n:"Part 1",h:"Word one: Injuria",p:"First one word, then the other, then both together."},
 {k:"word",w:"Injuria",say:"in-JOO-ree-uh",parts:[["in","not"],["jus / juris","right, law"]],means:"A wrong to your LEGAL RIGHT. Something the law says should not be done to you.",ex:"Stopping a voter from voting is injuria — his right to vote is broken.",hook:"Injuria sounds like INJURY. Think: an injury to your RIGHT, not to your body."},
 {k:"trap",wrong:"Injuria means a physical injury, like a cut or a broken leg.",right:"Injuria means a legal injury — your right was broken. You may not be hurt at all."},
 {k:"word",w:"Damnum",say:"DAM-num",parts:[["damnum","Latin: loss"]],means:"LOSS or harm you actually suffer — money, comfort, health.",ex:"A shop losing customers suffers damnum.",hook:"Damnum sounds like DAMAGE. Damnum = damage = loss."},
 {k:"compare",h:"The two words side by side",cols:["Injuria","Damnum"],rows:[
  ["Simple meaning","Your right is broken","You suffer a loss"],
  ["Sounds like","Injury (to a right)","Damage (to your pocket)"],
  ["Question it answers","Did the law protect this?","Did I lose something?"]],tip:"Injuria = Is it Illegal? Damnum = Did I lose?"},
 {k:"word",w:"Sine",say:"SY-nee (some say SEE-nay)",parts:[["sine","Latin: without"]],means:"Without.",hook:"Sine = without. The French 'sans' and the English 'sans-serif' come from the same idea."},
 {k:"chapter",n:"Part 2",h:"The reading trick",p:"Read each phrase left to right, like a sentence."},
 {k:"story",e:"🔑",h:"How to read the phrases",lines:[
  "The FIRST word is what you HAVE.",
  "'Sine' means WITHOUT.",
  "The LAST word is what is MISSING.",
  "So: Injuria sine damno = injury to a right WITHOUT loss. Damnum sine injuria = loss WITHOUT injury to a right."]},
 {k:"word",w:"Injuria sine damno",say:"in-JOO-ree-uh SY-nee DAM-no",parts:[["injuria","right broken"],["sine","without"],["damno","loss"]],means:"Your right was broken, but you lost nothing. You CAN sue.",hook:"Right broken = enough. The court protects rights, even without loss."},
 {k:"word",w:"Damnum sine injuria",say:"DAM-num SY-nee in-JOO-ree-uh",parts:[["damnum","loss"],["sine","without"],["injuria","right broken"]],means:"You lost something, but no right was broken. You CANNOT sue.",hook:"Only loss = not enough. Life has many losses the law does not pay for."},
 {k:"compare",h:"The final comparison",cols:["Injuria sine damno","Damnum sine injuria"],rows:[
  ["Right broken?","Yes ✅","No ❌"],
  ["Loss suffered?","No","Yes"],
  ["Can you sue?","YES","NO"],
  ["Famous case","Ashby v White","Gloucester School case"]],tip:"Whichever phrase STARTS with injuria wins. Starts with damnum? Loses."},
 {k:"chapter",n:"Part 3",h:"The cases",p:"One case for each phrase."},
 {k:"casecard",id:"ashby",line:"A voter was wrongly stopped from voting. His candidate won anyway, so he lost nothing. Could he still sue?"},
 {k:"casecard",id:"gloucester",line:"A new school opened next door, and the old school lost its students and fees. Could it sue the new teacher?"},
 {k:"casecard",id:"bhimsingh",line:"An MLA was wrongly kept by the police and missed the Assembly. What did the Supreme Court do?"},
 {k:"chapter",n:"Part 4",h:"Practise"},
 {k:"bucket",h:"Can they sue?",bins:["Can sue (injuria)","Cannot sue (only damnum)"],items:[
  ["Ramesh opens a tuition centre in Dharwad. Shankar's students move to Ramesh.",1,"Loss, but competition breaks no right."],
  ["A clerk wrongly refuses Kavya's valid vote. Her candidate still wins.",0,"Her right to vote was broken. Loss is not needed."],
  ["Lakshmi walks through your empty field without permission. Nothing is damaged.",0,"Your right over your land was broken (trespass)."],
  ["A new mall opens and your small shop's sales drop.",1,"Loss from lawful competition: no right broken."]]},
 {k:"check",q:"Loss without violation of a legal right is called…",o:["Damnum sine injuria","Injuria sine damno"],a:0,
  yes:"Correct. Loss first, then 'without' injury to a right.",no:"Not quite. Read left to right: damnum (loss) sine (without) injuria (right broken)."},
 {k:"check",q:"In injuria sine damno, must the plaintiff prove money loss?",o:["No","Yes"],a:0,
  yes:"Right. Breaking the right is enough.",no:"Not quite. 'Sine damno' means without loss. No loss is needed."},
 {k:"exam",h:"Write this in your exam",line:"In tort, the plaintiff must show that a legal right was violated. Injuria sine damno (violation of a legal right without loss) is actionable — Ashby v White. Damnum sine injuria (loss without violation of a legal right) is not actionable — Gloucester Grammar School case.",tip:"Draw the comparison table. Examiners love it."},
 {k:"end",h:"In one line",line:"Right broken = you can sue. Only loss = you cannot."}
]},

u1l3:{title:"Malice, motive and intention",cards:[
 {k:"big",e:"🤔",h:"Does a bad heart make a bad act?",p:["If you do a lawful act for a bad reason, is it a tort?","In tort, the usual answer is: no. Let us see why."]},
 {k:"chapter",n:"Part 1",h:"Three words that sound alike"},
 {k:"word",w:"Motive",say:"MOH-tiv",parts:[["movere","Latin: to move"]],means:"The REASON why you act — what moves you.",ex:"Pickles dug on his land. His motive: to get a high price.",hook:"Motive = what MOVES you. The 'why'."},
 {k:"word",w:"Intention",say:"in-TEN-shun",parts:[["intendere","Latin: to aim at"]],means:"What you MEAN to do by your act — your aim.",ex:"Pickles intended to cut off the water.",hook:"Intention = what you AIM at. The 'what'."},
 {k:"word",w:"Malice",say:"MAL-iss",parts:[["malus","Latin: bad"]],means:"A bad or spiteful motive.",ex:"Same root as 'malpractice' and 'malfunction'.",hook:"Mal = bad (as in malfunction). Malice = a bad motive."},
 {k:"compare",h:"Motive vs intention",cols:["Intention","Motive"],rows:[
  ["Question","What did you aim to do?","Why did you do it?"],
  ["Pickles","To cut off the water","To force a high price"],
  ["Matters in tort?","Sometimes","Usually not"]],tip:"Intention = WHAT. Motive = WHY."},
 {k:"chapter",n:"Part 2",h:"The rule"},
 {k:"big",e:"⚖️",h:"The general rule",p:["A lawful act does not become a tort because of a bad motive.","And a wrongful act is not excused by a good motive."]},
 {k:"casecard",id:"bradford",line:"Pickles cut off the town's water by digging on his own land — only to force them to buy his land. Was it a tort?"},
 {k:"think",q:"Rahul plants tall trees on his own land only to block his neighbour's view. No law forbids such trees. Is it a tort?",a:"Generally no. Planting trees on your own land is lawful. A spiteful motive does not change a lawful act into a tort — the same idea as Pickles."},
 {k:"trap",wrong:"A good motive makes a wrong act okay.",right:"No. Taking your neighbour's bike without asking is still a wrong, even if you meant to take a sick friend to hospital."},
 {k:"chapter",n:"Part 3",h:"Where malice DOES matter"},
 {k:"reveal",h:"The exceptions",hint:"Tap each one",items:[
  ["Malicious prosecution","You must prove the defendant acted with malice when he started a false criminal case."],
  ["Defamation","Proof of malice can defeat defences like fair comment and qualified privilege."]]},
 {k:"bucket",h:"Does the motive change the result?",bins:["No, motive ignored","Yes, malice matters"],items:[
  ["A man lawfully digs a well on his land to annoy his neighbour.",0,"Lawful act; motive ignored (like Pickles)."],
  ["A man files a false police case against his rival, out of spite.",1,"Malicious prosecution needs malice."],
  ["A shop cuts prices to win customers from a rival.",0,"Lawful competition; motive does not matter."]]},
 {k:"check",q:"In Bradford Corporation v Pickles, why was Pickles not liable?",o:["He did a lawful act on his own land","He had a good motive"],a:0,
  yes:"Correct. His act was lawful; his bad motive did not change that.",no:"Not quite. His motive was bad. He won because the act itself was lawful."},
 {k:"exam",h:"Write this in your exam",line:"Generally, motive is irrelevant in tort: a lawful act does not become unlawful because of a bad motive (Bradford Corporation v Pickles), and a wrongful act is not excused by a good motive. Malice is relevant in a few torts, such as malicious prosecution and defamation.",tip:"Define motive and intention first, then the rule, then the exceptions."},
 {k:"end",h:"In one line",line:"Judge the act, not the motive — except in a few torts like malicious prosecution."}
]},

u1l4:{title:"Remedies in tort",cards:[
 {k:"big",e:"🩹",h:"What does the court give?",p:["A wrong has happened. Now what?","A remedy is what the law gives you to set things right."]},
 {k:"word",w:"Remedy",say:"REM-uh-dee",parts:[["re","again"],["mederi","to heal"]],means:"What the law gives to set right a wrong.",hook:"A medicine REMEDY heals the body. A legal remedy heals the wrong."},
 {k:"sort",h:"Three remedies",hint:"Tap each card",items:[
  ["💰","Damages","Money for the harm. The main remedy."],
  ["🛑","Injunction","A court order to do or stop doing something."],
  ["✋","Self-help","You act yourself, carefully, without going to court."]]},
 {k:"chapter",n:"Part 1",h:"Four kinds of damages",p:"Each has a different purpose. Learn the purpose, not just the name."},
 {k:"word",w:"Compensatory damages",say:"com-PEN-sa-tor-ee",parts:[["compensate","make up for"]],means:"Money to cover the real loss.",ex:"Hospital bills and lost wages after an accident.",hook:"Compensatory = Covers the loss."},
 {k:"word",w:"Nominal damages",say:"NOM-in-ul",parts:[["nomen","Latin: name"]],means:"A tiny amount, just to say: your right was broken.",ex:"₹1 to a voter who was stopped but lost nothing.",hook:"Nominal = in NAME only. The money is small; the message is big."},
 {k:"word",w:"Contemptuous damages",say:"con-TEMP-choo-us",parts:[["contempt","looking down on"]],means:"A tiny amount because the court dislikes the plaintiff's own conduct.",ex:"He won on paper, but behaved badly himself.",hook:"Contemptuous = the court shows CONTEMPT for the plaintiff."},
 {k:"word",w:"Exemplary damages",say:"ig-ZEM-pla-ree",parts:[["example","a lesson for others"]],means:"Extra money to punish a very bad defendant and warn others.",ex:"Also called punitive damages.",hook:"Exemplary = make an EXAMPLE of him."},
 {k:"compare",h:"Nominal vs contemptuous",cols:["Nominal","Contemptuous"],rows:[
  ["Amount","Very small","Very small"],
  ["Why small?","No real loss","Plaintiff behaved badly"],
  ["Court's feeling","Your right matters","We don't like you"]],tip:"Both tiny. The REASON is different."},
 {k:"bucket",h:"Which damages?",bins:["Nominal","Exemplary"],items:[
  ["A right was broken but there was no loss. Court gives ₹1.",0,"Only recognising the right."],
  ["A company knowingly sold poison food. Court adds a big extra sum to punish.",1,"Extra money to punish and warn."],
  ["A trespasser walked across an empty field. Court gives a token sum.",0,"No loss, right recognised."]]},
 {k:"chapter",n:"Part 2",h:"Injunction"},
 {k:"word",w:"Injunction",say:"in-JUNK-shun",parts:[["injungere","Latin: to order"]],means:"A court order to do, or not to do, something.",ex:"'Stop the loud music after 10 pm.'",hook:"Injunction = the court INSTRUCTS."},
 {k:"compare",h:"Two kinds of injunction",cols:["Temporary","Permanent"],rows:[
  ["When","During the case","At the end of the case"],
  ["Lasts","Till the case is decided","For good"],
  ["Purpose","Stop harm while we wait","Final relief"]]},
 {k:"chapter",n:"Part 3",h:"Self-help"},
 {k:"reveal",h:"Three kinds of self-help",hint:"Tap each one",items:[
  ["Abatement of nuisance","Removing the nuisance yourself — e.g. cutting a branch that hangs over your wall."],
  ["Re-entry on land","Peacefully going back onto your own land."],
  ["Recaption of goods","Taking back your own goods from someone who took them."]]},
 {k:"trap",wrong:"Self-help means I can use any force to get my things back.",right:"Only reasonable force — never more than needed."},
 {k:"check",q:"The court orders a factory to stop making noise at night. Which remedy?",o:["Injunction","Damages"],a:0,
  yes:"Right. An order to stop is an injunction.",no:"Not quite. Damages are money. An order to stop is an injunction."},
 {k:"exam",h:"Write this in your exam",line:"Remedies in tort are judicial — damages (compensatory, nominal, contemptuous, exemplary) and injunction (temporary or permanent) — and extra-judicial, i.e. self-help: abatement of nuisance, re-entry on land and recaption of goods, using only reasonable force.",tip:"Give one line on each kind of damages."},
 {k:"end",h:"In one line",line:"Money (damages), an order (injunction), or careful self-help."}
]},

/* ═════════════ UNIT 2 — DEFENCES, VICARIOUS AND STATE LIABILITY ═════════════ */
u2l1:{title:"Volenti non fit injuria",cards:[
 {k:"big",e:"🙋",h:"You agreed to it",p:["If you freely agree to a risk, can you complain later?","This defence has a long Latin name. We will break it into pieces."]},
 {k:"word",w:"Defence",say:"de-FENCE",parts:[["defend","protect"]],means:"A reason the defendant gives so that he is not liable.",hook:"Like a fence around the defendant."},
 {k:"chapter",n:"Part 1",h:"Break the Latin"},
 {k:"word",w:"Volenti non fit injuria",say:"vo-LEN-tee non fit in-JOO-ree-uh",parts:[["volenti","to a willing person"],["non fit","is not done"],["injuria","legal injury"]],means:"To a willing person, no legal injury is done.",ex:"You agreed to the risk, so you cannot sue for it.",hook:"VOLENTI sounds like VOLUNTEER. A volunteer chose it — so no complaint."},
 {k:"story",e:"🏏",tag:"Chinnaswamy Stadium",h:"A cricket picture",lines:[
  "Kavya buys a ticket and sits near the boundary.",
  "A big six comes flying and hits her shoulder.",
  "She knew balls fly into the stands and still chose to sit there.",
  "She accepted that risk. She cannot sue the players."]},
 {k:"reveal",h:"Two ways to agree",hint:"Tap each",items:[
  ["Express consent","You say or sign it: 'I agree to the risk.'"],
  ["Implied consent","Your conduct shows it, like buying a ticket to watch a risky sport."]]},
 {k:"casecard",id:"hall",line:"A spectator at a car race was hurt when a car flew into the crowd. Could he sue the club?"},
 {k:"chapter",n:"Part 2",h:"Knowing is NOT agreeing",p:"The most important point in this lesson."},
 {k:"trap",wrong:"If you knew about the danger, you agreed to it.",right:"Knowing a risk is not the same as freely agreeing to it."},
 {k:"word",w:"Scienti non fit injuria",say:"SY-en-tee non fit in-JOO-ree-uh",parts:[["scienti","to one who knows"],["non fit injuria","no injury is done"]],means:"'To one who KNOWS, no injury is done' — this is NOT the law.",hook:"SCIENTI = SCIENCE = knowledge. Knowledge alone is not consent."},
 {k:"casecard",id:"smithbaker",line:"A quarry worker knew stones swung over his head. One fell on him. Had he agreed to the risk?"},
 {k:"compare",h:"Hall vs Smith",cols:["Hall v Brooklands","Smith v Baker"],rows:[
  ["Knew the risk?","Yes","Yes"],
  ["Freely agreed?","Yes, by buying a ticket","No, he needed the job"],
  ["Result","Not liable","Employer liable"]],tip:"Same knowledge, different freedom."},
 {k:"chapter",n:"Part 3",h:"Rescuers"},
 {k:"casecard",id:"haynes",line:"A policeman ran into the path of bolting horses to save people, and got hurt. Did he 'agree' to the risk?"},
 {k:"big",e:"🦸",h:"The rescue rule",p:["A rescuer acts from duty or kindness, not free choice of risk.","So volenti does not apply to rescuers."]},
 {k:"bucket",h:"Does volenti work?",bins:["Yes, defence works","No, still liable"],items:[
  ["A boxer is hurt by a fair punch in a match.",0,"He agreed to normal blows in the sport."],
  ["A worker knew a machine was unsafe but had to keep working.",1,"Knowledge is not free consent (Smith v Baker)."],
  ["A passer-by is hurt while pulling a child away from a runaway lorry.",1,"Rescuers are not treated as volunteers."],
  ["A spectator is hit by a normal ball in the stands.",0,"Normal risk of the game, accepted."]]},
 {k:"check",q:"Volenti non fit injuria means…",o:["To a willing person, no injury is done","No injury without loss"],a:0,
  yes:"Correct.",no:"Not quite. That is the idea of damnum. Volenti = to a willing person."},
 {k:"exam",h:"Write this in your exam",line:"Volenti non fit injuria: a person who freely consents, expressly or impliedly, to a risk cannot claim damages for harm from it (Hall v Brooklands). Consent must be free; mere knowledge is not enough (Smith v Baker). The defence does not apply to rescuers (Haynes v Harwood).",tip:"Mention 'scienti non fit injuria is not the law'."},
 {k:"end",h:"In one line",line:"Freely agreed = no case. Only knew = still a case. Rescuer = always protected."}
]},

u2l2:{title:"Other general defences",cards:[
 {k:"big",e:"🛡️",h:"More ways to escape liability",p:["Five more defences.","Each with a story and a trick to remember."]},
 {k:"chapter",n:"Part 1",h:"Inevitable accident"},
 {k:"word",w:"Inevitable accident",say:"in-EV-i-ta-bul",parts:[["in","not"],["evitable","avoidable"]],means:"An accident that could not be avoided even with reasonable care.",hook:"In-EVITABLE = cannot be EVADED."},
 {k:"casecard",id:"stanley",line:"A shooting pellet bounced off a tree and hit a man. Was the shooter liable?"},
 {k:"chapter",n:"Part 2",h:"Act of God"},
 {k:"word",w:"Act of God (vis major)",say:"vis MAY-jor",parts:[["vis","force"],["major","greater"]],means:"A natural force so unusual nobody could expect it or guard against it.",ex:"An extraordinary flood or storm.",hook:"Vis MAJOR = a MAJOR force of nature, bigger than any human care."},
 {k:"casecard",id:"nichols",line:"Rain heavier than anyone could remember broke a man's artificial lakes and washed away bridges. Was he liable?"},
 {k:"compare",h:"Do not mix these up",cols:["Inevitable accident","Act of God"],rows:[
  ["Cause","Human act","Natural force"],
  ["Key idea","Care could not prevent it","Nobody could expect it"],
  ["Case","Stanley v Powell","Nichols v Marsland"]],tip:"Human hand = inevitable accident. Nature's hand = Act of God."},
 {k:"trap",wrong:"Every heavy rain is an Act of God.",right:"Only extraordinary rain that nobody could expect. Normal monsoon rain is expected — no defence."},
 {k:"chapter",n:"Part 3",h:"Statutory authority"},
 {k:"word",w:"Statutory authority",say:"STAT-choo-tor-ee",parts:[["statute","an Act of Parliament"],["authority","permission"]],means:"A law itself allows the work, so unavoidable harm from it is not actionable.",hook:"The STATUTE says yes, so the court can't say no — unless you were careless."},
 {k:"casecard",id:"vaughan",line:"Sparks from a train set fire to woods near the line. The railway ran under an Act. Was it liable?"},
 {k:"chapter",n:"Part 4",h:"Private defence and necessity"},
 {k:"compare",h:"Two more",cols:["Private defence","Necessity"],rows:[
  ["Meaning","Reasonable force to protect yourself or property","Some harm to stop a bigger harm"],
  ["Example","Pushing away an attacker","Pulling down a hut to stop a fire spreading"],
  ["Limit","No more force than needed","Must be a real, bigger danger"]]},
 {k:"bucket",h:"Which defence?",bins:["Act of God","Inevitable accident"],items:[
  ["A once-in-100-years cyclone breaks a strong wall.",0,"Extraordinary natural force."],
  ["A careful driver's tyre bursts suddenly, though it was new and checked.",1,"A human activity; care could not prevent it."],
  ["A sudden earthquake brings down a well-built water tank.",0,"Natural, unexpected force."]]},
 {k:"check",q:"An Act of Parliament allows trains. Sparks cause a fire though all care was taken. Defence?",o:["Statutory authority","Volenti"],a:0,
  yes:"Correct (Vaughan v Taff Vale Railway).",no:"Not quite. Nobody agreed to a risk. The law itself allowed the work: statutory authority."},
 {k:"exam",h:"Write this in your exam",line:"General defences include inevitable accident (Stanley v Powell), Act of God or vis major (Nichols v Marsland), statutory authority (Vaughan v Taff Vale Railway), private defence and necessity.",tip:"For each: meaning in one line + case in one line."},
 {k:"end",h:"In one line",line:"Unavoidable accident, God's force, a law's permission, self-protection, necessity."}
]},

u2l3:{title:"Vicarious liability",cards:[
 {k:"big",e:"👔",h:"Paying for someone else's wrong",p:["Usually you pay only for your own wrong.","Sometimes the law makes you pay for another person's wrong."]},
 {k:"word",w:"Vicarious",say:"vy-KAIR-ee-us",parts:[["vicarius","Latin: a substitute"]],means:"In place of another.",ex:"A vicar acts in place of a bishop.",hook:"VICARious = through someone else — like watching a movie and feeling the hero's joy 'vicariously'."},
 {k:"word",w:"Vicarious liability",say:"vy-KAIR-ee-us ly-a-BIL-i-tee",parts:[["vicarious","for another"],["liability","duty to pay"]],means:"One person is liable for the tort of another.",ex:"Most common: the employer pays for the employee's wrong.",hook:"The employee does it; the employer pays."},
 {k:"reveal",h:"Old words, still used",hint:"Tap each",items:[
  ["Master","The employer."],
  ["Servant","The employee. (Old words; no insult meant.)"]]},
 {k:"think",q:"Why should an employer pay for what an employee did?",a:"He gets the benefit of the work, he controls how it is done, and he usually has more money or insurance. So the victim is not left empty-handed."},
 {k:"chapter",n:"Part 1",h:"The test"},
 {k:"word",w:"Course of employment",say:"",parts:[["course","path, during"],["employment","the job"]],means:"While doing the job — even if done in a careless or forbidden way.",hook:"Ask: was he doing the boss's work, even badly? Then yes."},
 {k:"casecard",id:"century",line:"A tanker driver lit a cigarette while unloading petrol. Fire! Was his employer liable?"},
 {k:"casecard",id:"limpus",line:"A bus driver raced a rival bus against clear orders and crashed. Did the company pay?"},
 {k:"casecard",id:"lloyd",line:"A solicitor's clerk cheated a client for his own benefit. Was the firm liable?"},
 {k:"compare",h:"Careless way vs forbidden way",cols:["Century Insurance","Limpus"],rows:[
  ["What he was doing","Unloading petrol","Driving the bus"],
  ["The wrong","Careless: smoking","Forbidden: racing"],
  ["Still the job?","Yes","Yes"],
  ["Employer liable?","Yes","Yes"]],tip:"Careless OR forbidden — if it's still the job, the employer pays."},
 {k:"chapter",n:"Part 2",h:"When the employer does NOT pay"},
 {k:"compare",h:"Servant vs independent contractor",cols:["Servant (employee)","Independent contractor"],rows:[
  ["Who controls the work?","The employer","The contractor himself"],
  ["Example","Your company driver","A plumber called for one job"],
  ["Employer liable?","Yes, generally","No, generally"]]},
 {k:"trap",wrong:"If the employee breaks the boss's rules, the boss is never liable.",right:"Breaking rules while doing the job still counts (Limpus). Only a 'frolic of his own' — totally his own business — takes it outside."},
 {k:"bucket",h:"Is the employer liable?",bins:["Yes","No"],items:[
  ["A company driver, on duty, drives rashly and hits a pedestrian.",0,"Doing his job, carelessly."],
  ["A delivery boy, on his day off, uses his own bike and hits someone.",1,"Not doing the employer's work."],
  ["A plumber you called once floods your neighbour's flat.",1,"Independent contractor: generally no."],
  ["A bank clerk cheats a customer while handling her account.",0,"Within the job (Lloyd v Grace)."]]},
 {k:"check",q:"The test for vicarious liability of an employer is…",o:["Was it done in the course of employment?","Did the employer order the wrong?"],a:0,
  yes:"Correct.",no:"Not quite. The employer need not order it. The question is whether it was in the course of employment."},
 {k:"exam",h:"Write this in your exam",line:"Vicarious liability makes the master liable for the tort of his servant committed in the course of employment, even if done negligently (Century Insurance), in a prohibited manner (Limpus) or by fraud for the servant's own benefit (Lloyd v Grace, Smith & Co). Generally there is no liability for an independent contractor.",tip:"Draw the servant vs contractor table."},
 {k:"end",h:"In one line",line:"Employee's wrong on the job — careless or forbidden — the employer also pays."}
]},

u2l4:{title:"Liability of the State",cards:[
 {k:"big",e:"🏛️",h:"Can you sue the Government?",p:["Yes. Article 300 of the Constitution says the Government can sue and be sued.","The hard question: when must it pay?"]},
 {k:"word",w:"Sovereign",say:"SOV-rin",parts:[["sovereign","supreme ruler"]],means:"The supreme power of a State.",hook:"The SOVEREIGN is the one on top — no one above."},
 {k:"word",w:"Sovereign function",say:"SOV-rin FUNK-shun",parts:[["sovereign","only a State can"],["function","work"]],means:"Work only a State can do: police, army, courts, making laws.",ex:"A private company cannot arrest people. Only the State can.",hook:"Could a private company do it? If NO, it is probably sovereign."},
 {k:"word",w:"Sovereign immunity",say:"SOV-rin i-MEW-ni-tee",parts:[["sovereign","the State"],["immunity","protection, freedom from"]],means:"The old idea that the State is not liable for wrongs in sovereign functions.",hook:"Immunity = like immunity from a disease — the State 'can't catch' liability."},
 {k:"chapter",n:"Part 1",h:"Two cases that seem to disagree"},
 {k:"casecard",id:"vidyawati",line:"A Government jeep driver hit and killed a man on the footpath. Did the State have to pay?"},
 {k:"casecard",id:"kasturilal",line:"Police seized a jeweller's gold. A constable ran away with it. Did the State have to pay?"},
 {k:"compare",h:"Vidyawati vs Kasturi Lal",cols:["Vidyawati (1962)","Kasturi Lal (1965)"],rows:[
  ["What happened","Jeep driver killed a man","Police lost seized gold"],
  ["Type of work","Ordinary (non-sovereign)","Police power (sovereign)"],
  ["State liable?","Yes","No"]],tip:"Ask: could a private company do this work? Driving — yes. Seizing property — no."},
 {k:"chapter",n:"Part 2",h:"Then the law changed"},
 {k:"word",w:"Constitutional tort",say:"",parts:[["constitutional","under the Constitution"],["tort","wrong"]],means:"Compensation the courts order when the State breaks a fundamental right.",hook:"Fundamental right broken by the State → the State pays. No 'sovereign' excuse."},
 {k:"casecard",id:"rudulsah",line:"A man was acquitted, but the State kept him in jail for about 14 more years. Was release enough?"},
 {k:"casecard",id:"nilabati",line:"A young man died in police custody. Could the State say 'sovereign function' and escape?"},
 {k:"compare",h:"Old view vs new view",cols:["Old view","New view"],rows:[
  ["Key case","Kasturi Lal","Rudul Sah, Nilabati Behera"],
  ["Sovereign function","Full protection","No protection when fundamental rights are broken"],
  ["Victim gets","Often nothing","Compensation"]]},
 {k:"bucket",h:"Will the State pay?",bins:["Yes","Old view: no"],items:[
  ["A Government bus driver, on duty, hits a cyclist.",0,"Ordinary work, like Vidyawati."],
  ["A prisoner dies from police beating in custody.",0,"Fundamental right broken: Nilabati Behera."],
  ["Seized goods are lost from a police station (1960s view).",1,"Kasturi Lal's old sovereign immunity view."]]},
 {k:"check",q:"After Nilabati Behera, is sovereign immunity a defence when the State breaks a fundamental right?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. For violation of fundamental rights, sovereign immunity is no defence."},
 {k:"exam",h:"Write this in your exam",line:"Under Article 300 the State can be sued. Vidyawati held the State liable for its driver's tort in non-sovereign work; Kasturi Lal applied sovereign immunity. Later, Rudul Sah and Nilabati Behera held that the State must pay compensation for violation of fundamental rights, and sovereign immunity is no defence there.",tip:"Write it as a timeline: 1962 → 1965 → 1983 → 1993."},
 {k:"end",h:"In one line",line:"The State can be sued; for broken fundamental rights, it must pay."}
]}
});
})(window);
