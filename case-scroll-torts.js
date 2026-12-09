/* Case Stories v86 — Law of Torts, part 1 (Units 1–2 cases).
   Each case told as a short story: the scene, "what would you decide?", the decision, why, the key
   word, and how to use it in an exam. Facts follow the Case Book (cases-data.js). Not legal advice.
   Key: "case-" + Case Book id. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:"Law of Torts",year:year,court:court,cards:cards};}

C("ashby","Ashby v White",1703,"House of Lords, England",[
 {k:"casehead",name:"Ashby v White",year:"1703",court:"House of Lords, England",subject:"Torts — Injuria sine damno",p:"The voter who lost nothing — and still won."},
 {k:"story",e:"🗳️",tag:"Scene 1 · Aylesbury, England, around 1701",h:"Election day",lines:[
  "Matthew Ashby is a qualified voter in the town of Aylesbury.",
  "He goes to vote in a parliamentary election.",
  "The returning officer, White, refuses to let him vote — wrongly.",
  "Ashby goes home without casting his vote."]},
 {k:"story",e:"🎉",tag:"Scene 2 · The result",h:"His candidate wins anyway",lines:[
  "The votes are counted.",
  "The candidate Ashby wanted to vote for wins.",
  "So Ashby lost nothing. No money, no harm.",
  "Still, he sues White."]},
 {k:"think",q:"Ashby lost nothing at all. Should the court help him?",a:"Yes. His legal right to vote was broken. The court said every violation of a legal right can be sued on, even without loss. Ashby got damages."},
 {k:"big",e:"⚖️",h:"The decision",p:["Ashby won.","Breaking a legal right is enough. Loss is not needed."]},
 {k:"word",w:"Ubi jus ibi remedium",say:"OO-bee yoos IB-ee re-MAY-dee-um",parts:[["ubi jus","where there is a right"],["ibi remedium","there is a remedy"]],means:"Where there is a right, there is a remedy.",ex:"Chief Justice Holt's famous idea in this case.",hook:"A right without a remedy is like a lock without a key — useless."},
 {k:"word",w:"Injuria sine damno",say:"in-JOO-ree-uh SY-nee DAM-no",parts:[["injuria","right broken"],["sine","without"],["damno","loss"]],means:"Right broken, no loss — you CAN sue.",hook:"Starts with injuria → wins."},
 {k:"compare",h:"Ashby vs Gloucester",cols:["Ashby v White","Gloucester case"],rows:[
  ["Right broken?","Yes — right to vote","No — competition is lawful"],
  ["Loss?","No","Yes — fees fell"],
  ["Result","Can sue","Cannot sue"]]},
 {k:"check",q:"What did Ashby lose?",o:["Nothing, but his right was broken","Money"],a:0,
  yes:"Correct. That is why it is injuria sine damno.",no:"Not quite. His candidate won; he lost nothing. Only his right was broken."},
 {k:"exam",h:"Use it in your exam",line:"In Ashby v White, a voter wrongly refused his vote could sue though his candidate won; violation of a legal right is actionable without proof of damage — injuria sine damno.",tip:"Use it in any answer on injuria, damnum, or 'where there is a right there is a remedy'."},
 {k:"end",h:"Remember",line:"Ashby lost nothing, but his right was broken — so he won."}
]),

C("gloucester","Gloucester Grammar School case",1410,"Court of Common Pleas, England",[
 {k:"casehead",name:"Gloucester Grammar School case",year:"1410",court:"Court of Common Pleas, England",subject:"Torts — Damnum sine injuria",p:"The old school that lost its students — and lost the case."},
 {k:"story",e:"🏫",tag:"Scene 1 · Gloucester, England, 1410",h:"The old school",lines:[
  "The Gloucester Grammar School has taught boys for many years.",
  "It charges 40 pence per student each term.",
  "Then a schoolmaster opens a NEW school right next to it."]},
 {k:"story",e:"📉",tag:"Scene 2",h:"Students move",lines:[
  "Many students leave the old school for the new one.",
  "To keep students, the old school cuts its fee from 40 pence to 12 pence.",
  "It loses a lot of money.",
  "The old school's masters sue the new schoolmaster."]},
 {k:"think",q:"The old school really lost money. Should the new teacher pay?",a:"No. Opening a school is lawful. Fair competition breaks no legal right. Loss alone is not enough."},
 {k:"big",e:"⚖️",h:"The decision",p:["The old school lost.","There was loss, but no legal right was violated."]},
 {k:"word",w:"Damnum sine injuria",say:"DAM-num SY-nee in-JOO-ree-uh",parts:[["damnum","loss"],["sine","without"],["injuria","right broken"]],means:"Loss without violation of a legal right — you CANNOT sue.",ex:"Also called 'damnum absque injuria' (absque = without).",hook:"Starts with damnum → loses."},
 {k:"story",e:"🏪",h:"Today's version",lines:[
  "A big supermarket opens near your small kirana shop.",
  "Your sales drop.",
  "Can you sue the supermarket? No.",
  "Same rule as Gloucester: competition is not a tort."]},
 {k:"check",q:"Why did the old school lose the case?",o:["No legal right was broken","It lost too little money"],a:0,
  yes:"Correct.",no:"Not quite. It lost a lot. But loss alone is not enough without a broken right."},
 {k:"exam",h:"Use it in your exam",line:"In the Gloucester Grammar School case (1410), a rival school caused the plaintiffs to reduce fees, but no action lay: loss caused by lawful competition is damnum sine injuria and is not actionable.",tip:"Always pair it with Ashby v White."},
 {k:"end",h:"Remember",line:"Lost money, but no right broken — so the old school lost."}
]),

C("bhimsingh","Bhim Singh v State of J&K",1985,"Supreme Court of India",[
 {k:"casehead",name:"Bhim Singh v State of J&K",year:"1985 (AIR 1986 SC 494)",court:"Supreme Court of India",subject:"Torts — Constitutional tort",p:"The MLA who was stopped from reaching the Assembly."},
 {k:"story",e:"🏛️",tag:"Scene 1 · Jammu and Kashmir, 1985",h:"On the way to the Assembly",lines:[
  "Bhim Singh is an elected MLA.",
  "He is on his way to attend the Assembly session.",
  "The police arrest him on the way."]},
 {k:"story",e:"⛓️",tag:"Scene 2",h:"Kept without a magistrate",lines:[
  "The law says an arrested person must be produced before a magistrate quickly.",
  "Bhim Singh is not produced in time.",
  "He misses the Assembly session.",
  "The case reaches the Supreme Court."]},
 {k:"think",q:"He has now been released. Is release enough, or should he get money?",a:"Release is not enough. His personal liberty was violated with mischief. The Supreme Court ordered the State to pay him ₹50,000 as compensation."},
 {k:"big",e:"⚖️",h:"The decision",p:["The State had to pay ₹50,000.","Money can be awarded when the State breaks fundamental rights."]},
 {k:"word",w:"Constitutional tort",say:"",parts:[["constitutional","under the Constitution"],["tort","wrong"]],means:"Compensation ordered by the courts when the State violates a fundamental right.",hook:"State breaks a fundamental right → State pays."},
 {k:"reveal",h:"Which rights?",hint:"Tap each",items:[
  ["Article 21","Right to life and personal liberty."],
  ["Article 22(2)","An arrested person must be produced before a magistrate within 24 hours."]]},
 {k:"check",q:"How much did the Supreme Court award Bhim Singh?",o:["₹50,000","Nothing"],a:0,
  yes:"Correct.",no:"Not quite. The Court awarded ₹50,000."},
 {k:"exam",h:"Use it in your exam",line:"In Bhim Singh v State of J&K, an MLA illegally detained and prevented from attending the Assembly was awarded ₹50,000 as compensation for violation of personal liberty.",tip:"Use it for injuria sine damno, and for State liability with Rudul Sah and Nilabati Behera."},
 {k:"end",h:"Remember",line:"Liberty broken by the State → the State pays."}
]),

C("bradford","Bradford Corporation v Pickles",1895,"House of Lords",[
 {k:"casehead",name:"Bradford Corporation v Pickles",year:"1895",court:"House of Lords",subject:"Torts — Malice and motive",p:"The man who cut off a town's water — and got away with it."},
 {k:"story",e:"💧",tag:"Scene 1 · Bradford, England",h:"Water under the ground",lines:[
  "Edward Pickles owns land on a hillside.",
  "Water seeps through his land, underground, to springs below.",
  "The Bradford Corporation uses those springs for the town's water supply."]},
 {k:"story",e:"⛏️",tag:"Scene 2",h:"A clever plan",lines:[
  "Pickles digs shafts on his own land.",
  "The underground water stops reaching the town's springs.",
  "His aim: force the Corporation to buy his land at a high price.",
  "The Corporation sues to stop him."]},
 {k:"think",q:"Pickles acted only out of greed and spite. Should that make him liable?",a:"No. He used his own land in a lawful way. Nobody had a right to that seeping water. A bad motive cannot turn a lawful act into a tort."},
 {k:"big",e:"⚖️",h:"The decision",p:["Pickles won.","A lawful act does not become unlawful because of a bad motive."]},
 {k:"word",w:"Malice",say:"MAL-iss",parts:[["malus","bad"]],means:"A bad or spiteful motive.",hook:"Mal = bad. In tort, malice usually doesn't matter."},
 {k:"word",w:"Percolating water",say:"PER-ko-lay-ting",parts:[["percolate","to seep through"]],means:"Water seeping through soil, not in a defined channel. Nobody owns it until it is collected.",hook:"Like coffee PERCOLATING through a filter."},
 {k:"trap",wrong:"Pickles lost because his motive was bad.",right:"Pickles WON. His motive was bad, but his act was lawful."},
 {k:"check",q:"What made the difference in Pickles' case?",o:["His act was lawful","His motive was good"],a:0,
  yes:"Correct.",no:"Not quite. His motive was bad — the act itself was lawful."},
 {k:"exam",h:"Use it in your exam",line:"In Bradford Corporation v Pickles, the defendant drained percolating water on his own land to force the Corporation to buy it; he was not liable, as motive is generally irrelevant in tort and a lawful act does not become unlawful because of malice.",tip:"The leading case on motive in tort."},
 {k:"end",h:"Remember",line:"Bad motive + lawful act = no tort."}
]),

C("hall","Hall v Brooklands Auto Racing Club",1933,"Court of Appeal, England",[
 {k:"casehead",name:"Hall v Brooklands Auto Racing Club",year:"1933",court:"Court of Appeal, England",subject:"Torts — Volenti non fit injuria",p:"The race spectator who accepted the risk."},
 {k:"story",e:"🏎️",tag:"Scene 1 · Brooklands race track, England",h:"A day at the races",lines:[
  "Hall pays for a ticket to watch a motor car race.",
  "He stands near the railing to see the cars speed past.",
  "Thousands of others are watching too."]},
 {k:"story",e:"💥",tag:"Scene 2",h:"The crash",lines:[
  "Two racing cars touch at high speed.",
  "One car flies over the railing into the crowd.",
  "Hall is injured.",
  "Nothing like this had happened at that track for many years."]},
 {k:"think",q:"Hall paid for his ticket. Should the club pay for his injury?",a:"No. A spectator who buys a ticket accepts the ordinary risks of the sport. And this rare accident was not something the club could reasonably foresee."},
 {k:"big",e:"⚖️",h:"The decision",p:["The club was not liable.","Spectators impliedly consent to the normal risks of the game."]},
 {k:"word",w:"Implied consent",say:"im-PLIDE con-SENT",parts:[["implied","shown by conduct"],["consent","agreement"]],means:"Agreement shown by what you do, not by what you say.",ex:"Buying a ticket and standing at a race track.",hook:"You didn't SAY 'I agree' — your ACTIONS said it."},
 {k:"compare",h:"Hall vs Smith v Baker",cols:["Hall","Smith v Baker"],rows:[
  ["Knew the risk?","Yes","Yes"],
  ["Free choice?","Yes — chose to watch","No — needed the job"],
  ["Result","Not liable","Liable"]]},
 {k:"check",q:"Which defence did the club use?",o:["Volenti non fit injuria","Act of God"],a:0,
  yes:"Correct.",no:"Not quite. The crash was human, not nature. The defence was consent: volenti."},
 {k:"exam",h:"Use it in your exam",line:"In Hall v Brooklands Auto Racing Club, a spectator injured when a racing car crashed into the crowd could not recover; spectators impliedly consent to the ordinary risks of the sport (volenti non fit injuria).",tip:"Main example of implied consent."},
 {k:"end",h:"Remember",line:"Bought a ticket to a risky sport = accepted its normal risks."}
]),

C("smithbaker","Smith v Baker & Sons",1891,"House of Lords",[
 {k:"casehead",name:"Smith v Baker & Sons",year:"1891",court:"House of Lords",subject:"Torts — Knowledge is not consent",p:"The quarry worker who knew — but never agreed."},
 {k:"story",e:"🪨",tag:"Scene 1 · A railway cutting, England",h:"Drilling the rock",lines:[
  "Smith works drilling holes in rock.",
  "A crane keeps swinging heavy stones right over his head.",
  "No warning is given when the stones pass.",
  "Smith knows this is dangerous, but he needs the job and keeps working."]},
 {k:"story",e:"⚠️",tag:"Scene 2",h:"The stone falls",lines:[
  "One day a stone slips from the crane.",
  "It falls on Smith and injures him.",
  "He sues his employers.",
  "They say: 'You knew the risk. You agreed to it.'"]},
 {k:"think",q:"Smith knew the danger and kept working. Did he agree to it?",a:"No. He needed his job; knowing about a danger is not the same as freely agreeing to it. The employers were liable."},
 {k:"big",e:"⚖️",h:"The decision",p:["The employers were liable.","Knowledge of a risk is not consent to it."]},
 {k:"word",w:"Scienti non fit injuria",say:"SY-en-tee non fit in-JOO-ree-uh",parts:[["scienti","to one who knows"],["non fit injuria","no injury is done"]],means:"'To one who knows, no injury is done' — this is NOT the law.",hook:"Volenti (willing) ✅ is the law. Scienti (knowing) ❌ is not."},
 {k:"trap",wrong:"Smith knew the danger, so volenti applied.",right:"Knowing is not agreeing. Volenti needs FREE consent."},
 {k:"check",q:"In Smith v Baker, why did volenti fail?",o:["Knowledge is not consent","There was no risk"],a:0,
  yes:"Correct.",no:"Not quite. There was a real risk. But he knew it without freely agreeing to it."},
 {k:"exam",h:"Use it in your exam",line:"In Smith v Baker & Sons, a workman who knew stones were swung over his head was injured; the employers were liable, as mere knowledge of a risk is not consent — scienti non fit injuria is not the law.",tip:"Contrast with Hall v Brooklands."},
 {k:"end",h:"Remember",line:"Knowing ≠ agreeing."}
]),

C("haynes","Haynes v Harwood",1935,"Court of Appeal, England",[
 {k:"casehead",name:"Haynes v Harwood",year:"1935",court:"Court of Appeal, England",subject:"Torts — Rescue cases",p:"The policeman who ran towards danger."},
 {k:"story",e:"🐎",tag:"Scene 1 · A busy street, London",h:"Horses left alone",lines:[
  "A driver leaves a van with two horses standing in a busy street.",
  "No one is holding the horses.",
  "A boy throws a stone at them."]},
 {k:"story",e:"🏃",tag:"Scene 2",h:"Running towards danger",lines:[
  "The horses bolt down the street, towards people — including children.",
  "A policeman, Haynes, sees them from his station.",
  "He runs out, grabs the horses and stops them.",
  "He is badly injured."]},
 {k:"think",q:"The owner says: 'The policeman chose to run into danger. Volenti.' Is that right?",a:"No. A rescuer acts out of duty or concern for others, not a free choice of risk. The owner, whose carelessness created the danger, was liable."},
 {k:"big",e:"⚖️",h:"The decision",p:["The owner was liable.","Volenti does not apply to a rescuer."]},
 {k:"word",w:"Rescue doctrine",say:"",parts:[["rescue","saving someone"],["doctrine","a rule"]],means:"A person hurt while rescuing others from danger created by the defendant can sue; volenti does not stop him.",hook:"Danger invites rescue. The one who created the danger pays."},
 {k:"check",q:"Can a rescuer be met with volenti?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Rescuers are not treated as volunteers."},
 {k:"exam",h:"Use it in your exam",line:"In Haynes v Harwood, a policeman injured while stopping runaway horses left unattended by the defendant's servant could recover; volenti non fit injuria is no defence against a rescuer.",tip:"Use it as the exception in any volenti answer."},
 {k:"end",h:"Remember",line:"Rescuers are heroes, not volunteers — volenti fails."}
]),

C("nichols","Nichols v Marsland",1876,"Court of Appeal, England",[
 {k:"casehead",name:"Nichols v Marsland",year:"1876",court:"Court of Appeal, England",subject:"Torts — Act of God",p:"The rain nobody could have imagined."},
 {k:"story",e:"🏞️",tag:"Scene 1 · Cheshire, England",h:"The lakes",lines:[
  "Marsland has made artificial lakes on his land by damming a stream.",
  "The banks are well built.",
  "For years, nothing goes wrong."]},
 {k:"story",e:"🌧️",tag:"Scene 2",h:"The great rain",lines:[
  "One day, rain falls heavier than anyone could remember.",
  "The banks break.",
  "The rushing water sweeps away four bridges below.",
  "The bridges' owners sue Marsland."]},
 {k:"think",q:"Marsland stored water; it escaped. Should he pay?",a:"No. The rain was so extraordinary that no one could expect or guard against it. That is an Act of God — a defence even to strict liability."},
 {k:"big",e:"⚖️",h:"The decision",p:["Marsland was not liable.","An Act of God is a good defence."]},
 {k:"word",w:"Vis major",say:"vis MAY-jor",parts:[["vis","force"],["major","greater"]],means:"A natural force too great for any human care — an Act of God.",hook:"Vis MAJOR = a MAJOR force of nature."},
 {k:"trap",wrong:"Any heavy rain is an Act of God.",right:"Only extraordinary rain that no one could foresee. A normal monsoon is not."},
 {k:"check",q:"Nichols v Marsland is the leading case on…",o:["Act of God","Inevitable accident"],a:0,
  yes:"Correct.",no:"Not quite. Inevitable accident is Stanley v Powell (a human act)."},
 {k:"exam",h:"Use it in your exam",line:"In Nichols v Marsland, an extraordinary rainfall broke the defendant's artificial lakes and swept away bridges; he was not liable, as an Act of God (vis major) is a defence.",tip:"Use it in general defences and in strict liability exceptions."},
 {k:"end",h:"Remember",line:"Nature's extraordinary force = Act of God = no liability."}
]),

C("stanley","Stanley v Powell",1891,"Queen's Bench, England",[
 {k:"casehead",name:"Stanley v Powell",year:"1891",court:"Queen's Bench, England",subject:"Torts — Inevitable accident",p:"The pellet that bounced off a tree."},
 {k:"story",e:"🌳",tag:"Scene 1 · A pheasant shoot, England",h:"The shooting party",lines:[
  "Powell is part of a bird-shooting party.",
  "Stanley is employed to carry the cartridges.",
  "A pheasant flies up. Powell fires."]},
 {k:"story",e:"🎯",tag:"Scene 2",h:"The bounce",lines:[
  "A pellet hits an oak tree.",
  "It bounces off at a sharp angle.",
  "It hits Stanley and injures him.",
  "Stanley sues Powell."]},
 {k:"think",q:"Powell fired carefully, in the normal way. Should he pay?",a:"No. The harm happened despite reasonable care. It could not have been avoided. That is an inevitable accident."},
 {k:"big",e:"⚖️",h:"The decision",p:["Powell was not liable.","Inevitable accident is a defence."]},
 {k:"word",w:"Inevitable accident",say:"in-EV-i-ta-bul",parts:[["in","not"],["evitable","avoidable"]],means:"An accident that could not be avoided by reasonable care.",hook:"In-EVITABLE = cannot be EVADED."},
 {k:"compare",h:"Stanley vs Nichols",cols:["Stanley v Powell","Nichols v Marsland"],rows:[
  ["Cause","A human act (shooting)","Nature (rain)"],
  ["Defence","Inevitable accident","Act of God"]]},
 {k:"check",q:"What caused the harm in Stanley v Powell?",o:["A pellet bouncing off a tree","Extraordinary rain"],a:0,
  yes:"Correct.",no:"Not quite. Rain is Nichols v Marsland."},
 {k:"exam",h:"Use it in your exam",line:"In Stanley v Powell, a pellet fired at a pheasant glanced off a tree and injured the plaintiff; the defendant was not liable as it was an inevitable accident, not avoidable by reasonable care.",tip:"Pair with Nichols v Marsland to show the difference."},
 {k:"end",h:"Remember",line:"Human act + all care taken + harm anyway = inevitable accident."}
]),

C("vaughan","Vaughan v Taff Vale Railway Co",1860,"Exchequer Chamber, England",[
 {k:"casehead",name:"Vaughan v Taff Vale Railway Co",year:"1860",court:"Exchequer Chamber, England",subject:"Torts — Statutory authority",p:"Sparks from a train — allowed by law."},
 {k:"story",e:"🚂",tag:"Scene 1 · Wales",h:"The railway",lines:[
  "A railway company runs steam trains.",
  "An Act of Parliament allows it to run the railway.",
  "Vaughan owns woods right next to the line."]},
 {k:"story",e:"🔥",tag:"Scene 2",h:"Fire in the woods",lines:[
  "Sparks fly from a passing engine.",
  "Vaughan's woods catch fire.",
  "The company had taken all reasonable care.",
  "Vaughan sues."]},
 {k:"think",q:"The fire came from the company's train. Must it pay?",a:"No. The law itself allowed the railway. Harm that cannot be avoided, without any negligence, is not actionable."},
 {k:"big",e:"⚖️",h:"The decision",p:["The company was not liable.","Statutory authority is a defence for unavoidable harm."]},
 {k:"word",w:"Statutory authority",say:"STAT-choo-tor-ee",parts:[["statute","an Act"],["authority","permission"]],means:"Permission given by an Act of Parliament.",hook:"If the STATUTE allows it, unavoidable harm is excused — but not carelessness."},
 {k:"trap",wrong:"Statutory authority excuses any harm.",right:"Only harm that cannot be avoided. If the company was careless, it is still liable."},
 {k:"check",q:"Would the company be liable if it had been careless?",o:["Yes","No"],a:0,
  yes:"Correct. The defence covers only unavoidable harm.",no:"Not quite. Negligence is never covered by statutory authority."},
 {k:"exam",h:"Use it in your exam",line:"In Vaughan v Taff Vale Railway Co, sparks from an engine run under statutory authority burnt the plaintiff's woods; the company was not liable as it had taken all reasonable care.",tip:"Use in general defences and in strict liability exceptions."},
 {k:"end",h:"Remember",line:"Law allows it + all care taken = no liability."}
]),

C("century","Century Insurance v NI Road Transport Board",1942,"House of Lords",[
 {k:"casehead",name:"Century Insurance v Northern Ireland Road Transport Board",year:"1942",court:"House of Lords",subject:"Torts — Vicarious liability",p:"A cigarette, a petrol tank, and an explosion."},
 {k:"story",e:"⛽",tag:"Scene 1 · A petrol station, Belfast",h:"Unloading petrol",lines:[
  "A tanker driver is transferring petrol from his lorry into a garage's underground tank.",
  "While the petrol is flowing, he lights a cigarette.",
  "He throws away the burning match."]},
 {k:"story",e:"💥",tag:"Scene 2",h:"Explosion",lines:[
  "The match lights the petrol vapour.",
  "Fire. Then an explosion.",
  "Cars and property nearby are destroyed.",
  "Who pays — the driver alone, or his employer too?"]},
 {k:"think",q:"Smoking was not part of his job. Is the employer liable?",a:"Yes. He was doing his job — unloading petrol — but doing it in a very careless way. A careless way of doing the job is still within the course of employment."},
 {k:"big",e:"⚖️",h:"The decision",p:["The employer was liable.","A negligent way of doing an authorised act is within the course of employment."]},
 {k:"word",w:"Course of employment",say:"",parts:[["course","during"],["employment","the job"]],means:"While doing the job — including doing it carelessly.",hook:"Ask: what was he doing? Unloading petrol. That's the job."},
 {k:"check",q:"Why was the employer liable?",o:["The driver was doing his job carelessly","The employer told him to smoke"],a:0,
  yes:"Correct.",no:"Not quite. Nobody told him to smoke. He was doing his job in a careless way."},
 {k:"exam",h:"Use it in your exam",line:"In Century Insurance v Northern Ireland Road Transport Board, a tanker driver lit a cigarette while unloading petrol, causing an explosion; the employer was vicariously liable, as a negligent mode of doing an authorised act is within the course of employment.",tip:"Pair with Limpus (forbidden mode)."},
 {k:"end",h:"Remember",line:"Careless way of doing the job = still the job = employer pays."}
]),

C("limpus","Limpus v London General Omnibus Co",1862,"Exchequer Chamber, England",[
 {k:"casehead",name:"Limpus v London General Omnibus Co",year:"1862",court:"Exchequer Chamber, England",subject:"Torts — Vicarious liability",p:"The bus driver who raced against orders."},
 {k:"story",e:"🚌",tag:"Scene 1 · London streets",h:"Clear orders",lines:[
  "A bus company gives its drivers written orders:",
  "'Do not race other buses. Do not block them.'",
  "Every driver knows the rule."]},
 {k:"story",e:"🏁",tag:"Scene 2",h:"The race",lines:[
  "One driver races a rival bus to pick up passengers.",
  "He cuts across it to block it.",
  "The two buses crash. Limpus's bus is damaged.",
  "Limpus sues the company."]},
 {k:"think",q:"The company had forbidden racing. Can it say 'Not our fault'?",a:"No. The driver was still doing his job — driving the bus for the company — only in a forbidden way. The company was liable."},
 {k:"big",e:"⚖️",h:"The decision",p:["The company was liable.","A forbidden way of doing the job is still within the course of employment."]},
 {k:"compare",h:"Century vs Limpus",cols:["Century Insurance","Limpus"],rows:[
  ["The job","Unloading petrol","Driving the bus"],
  ["How done wrongly","Carelessly (smoking)","Against orders (racing)"],
  ["Employer liable?","Yes","Yes"]],tip:"Careless or forbidden — still the job."},
 {k:"trap",wrong:"If the employer forbade it, the employer is safe.",right:"Forbidding a WAY of doing the job does not protect the employer."},
 {k:"check",q:"Limpus shows that the employer is liable even if…",o:["The act was done in a forbidden way","The employee was off duty"],a:0,
  yes:"Correct.",no:"Not quite. Off duty would be outside the job. Limpus is about a forbidden way of doing the job."},
 {k:"exam",h:"Use it in your exam",line:"In Limpus v London General Omnibus Co, a bus driver raced a rival bus contrary to instructions and caused a collision; the employer was liable, as a prohibited mode of doing an authorised act is within the course of employment.",tip:"Use with Century Insurance."},
 {k:"end",h:"Remember",line:"Forbidden way of doing the job = still the job = employer pays."}
]),

C("lloyd","Lloyd v Grace, Smith & Co",1912,"House of Lords",[
 {k:"casehead",name:"Lloyd v Grace, Smith & Co",year:"1912",court:"House of Lords",subject:"Torts — Vicarious liability for fraud",p:"The clerk who cheated a client for himself."},
 {k:"story",e:"📄",tag:"Scene 1 · A solicitors' office, England",h:"Mrs Lloyd asks for advice",lines:[
  "Mrs Lloyd owns some property.",
  "She goes to a firm of solicitors (lawyers) for advice.",
  "She is attended by the firm's managing clerk, who seems trustworthy."]},
 {k:"story",e:"✍️",tag:"Scene 2",h:"The trick",lines:[
  "The clerk asks her to sign some papers.",
  "Without her knowing, the papers transfer her property to HIM.",
  "He sells it and keeps the money.",
  "Mrs Lloyd sues the firm."]},
 {k:"think",q:"The clerk cheated for his own benefit, not the firm's. Is the firm liable?",a:"Yes. He was acting as the firm's clerk, within the authority the firm gave him. The firm was liable, even though it gained nothing."},
 {k:"big",e:"⚖️",h:"The decision",p:["The firm was liable.","An employer is liable for an employee's fraud in the course of employment, even for the employee's own benefit."]},
 {k:"word",w:"Apparent authority",say:"",parts:[["apparent","as it appears"],["authority","power to act"]],means:"The power an employee seems to have, because of the job the employer gave him.",hook:"To Mrs Lloyd, the clerk WAS the firm."},
 {k:"check",q:"Was the firm liable though only the clerk benefited?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. The firm was liable even though only the clerk benefited."},
 {k:"exam",h:"Use it in your exam",line:"In Lloyd v Grace, Smith & Co, a solicitors' managing clerk fraudulently got a client to transfer her property to him; the firm was liable, as the fraud was committed in the course of employment, though for the clerk's own benefit.",tip:"Third case in the vicarious liability trio."},
 {k:"end",h:"Remember",line:"Even fraud for himself, if done in the job — the firm pays."}
]),

C("vidyawati","State of Rajasthan v Vidyawati",1962,"Supreme Court of India",[
 {k:"casehead",name:"State of Rajasthan v Vidyawati",year:"1962 (AIR 1962 SC 933)",court:"Supreme Court of India",subject:"Torts — Liability of the State",p:"A Government jeep, a footpath, and a widow's case."},
 {k:"story",e:"🚙",tag:"Scene 1 · Udaipur, Rajasthan",h:"The Collector's jeep",lines:[
  "A Government jeep used by the Collector has been repaired.",
  "A Government driver is bringing it back from the workshop.",
  "He drives rashly."]},
 {k:"story",e:"🚶",tag:"Scene 2",h:"On the footpath",lines:[
  "The jeep hits a man walking on the footpath.",
  "He dies from his injuries.",
  "His widow, Vidyawati, sues the State of Rajasthan."]},
 {k:"think",q:"The State says: 'We are the Government. We can't be sued for this.' Right?",a:"No. Driving a jeep back from repair is ordinary work — any private employer's driver does it. It is not a sovereign function. The State was liable like any employer."},
 {k:"big",e:"⚖️",h:"The decision",p:["The State was liable.","The State is vicariously liable for its employees' torts in non-sovereign work (Article 300)."]},
 {k:"word",w:"Non-sovereign function",say:"",parts:[["non","not"],["sovereign","only a State can do"]],means:"Ordinary work that a private person could also do — like driving, running a bus or a shop.",hook:"Could a private company do it? YES → non-sovereign → State liable."},
 {k:"compare",h:"Vidyawati vs Kasturi Lal",cols:["Vidyawati","Kasturi Lal"],rows:[
  ["What happened","Jeep driver killed a man","Police lost seized gold"],
  ["Type of work","Non-sovereign","Sovereign"],
  ["State liable?","Yes","No"]]},
 {k:"check",q:"Why was the State liable in Vidyawati?",o:["Driving a jeep is not a sovereign function","The driver was a policeman"],a:0,
  yes:"Correct.",no:"Not quite. The point was that driving is ordinary, non-sovereign work."},
 {k:"exam",h:"Use it in your exam",line:"In State of Rajasthan v Vidyawati, a Government jeep driver bringing the vehicle back from repair killed a pedestrian; the State was held vicariously liable, as the act was not done in the exercise of a sovereign function.",tip:"Always contrast with Kasturi Lal."},
 {k:"end",h:"Remember",line:"Ordinary Government work → the State pays like any employer."}
]),

C("kasturilal","Kasturi Lal v State of UP",1965,"Supreme Court of India",[
 {k:"casehead",name:"Kasturi Lal v State of UP",year:"1965 (AIR 1965 SC 1039)",court:"Supreme Court of India",subject:"Torts — Sovereign immunity",p:"The jeweller's gold that vanished from a police station."},
 {k:"story",e:"💍",tag:"Scene 1 · Meerut, Uttar Pradesh",h:"Arrested with gold",lines:[
  "Kasturi Lal, a jeweller, comes to Meerut to sell gold.",
  "The police arrest him on suspicion.",
  "His gold is taken and kept in the police station's store."]},
 {k:"story",e:"🏃",tag:"Scene 2",h:"The gold disappears",lines:[
  "He is released. He asks for his gold.",
  "But the head constable in charge has run away with it — to Pakistan.",
  "Kasturi Lal sues the State for the value of the gold."]},
 {k:"think",q:"The police were clearly careless. Should the State pay?",a:"The Supreme Court said no. Arresting and seizing property are sovereign functions, so the State had sovereign immunity. (Later cases have narrowed this.)"},
 {k:"big",e:"⚖️",h:"The decision",p:["The State was not liable.","No State liability for torts in sovereign functions."]},
 {k:"word",w:"Sovereign immunity",say:"SOV-rin i-MEW-ni-tee",parts:[["sovereign","the State's special powers"],["immunity","protection"]],means:"The State is not liable for wrongs done in sovereign functions — the old view.",hook:"Police, army, courts = sovereign. Old rule: State 'immune'."},
 {k:"trap",wrong:"Kasturi Lal is still the full law today.",right:"Later cases (Rudul Sah, Nilabati Behera) say: for violation of fundamental rights, sovereign immunity is no defence."},
 {k:"check",q:"Seizing property during arrest was held to be…",o:["A sovereign function","An ordinary function"],a:0,
  yes:"Correct.",no:"Not quite. Only a State can arrest and seize — sovereign."},
 {k:"exam",h:"Use it in your exam",line:"In Kasturi Lal v State of UP, gold seized by police was misappropriated by a head constable; the State was not liable, as the power to arrest and seize is a sovereign function. This view has since been narrowed.",tip:"Show the change: Kasturi Lal → Rudul Sah → Nilabati Behera."},
 {k:"end",h:"Remember",line:"Old rule: sovereign work → State not liable. (Narrowed later.)"}
]),

C("rudulsah","Rudul Sah v State of Bihar",1983,"Supreme Court of India",[
 {k:"casehead",name:"Rudul Sah v State of Bihar",year:"1983 ((1983) 4 SCC 141)",court:"Supreme Court of India",subject:"Torts — Constitutional tort",p:"Acquitted — but kept in jail for 14 more years."},
 {k:"story",e:"⚖️",tag:"Scene 1 · Bihar, 1968",h:"Not guilty",lines:[
  "Rudul Sah is tried for a crime.",
  "In 1968, the court acquits him. He should walk free.",
  "But the jail does not release him."]},
 {k:"story",e:"⛓️",tag:"Scene 2 · 1968 to 1982",h:"Fourteen lost years",lines:[
  "Year after year, he stays in jail.",
  "He is released only in 1982 — about 14 years later.",
  "He files a petition in the Supreme Court under Article 32."]},
 {k:"think",q:"He is free now. Is release enough?",a:"No. The Supreme Court said release alone does not undo the wrong. It ordered the State to pay him compensation for the illegal detention."},
 {k:"big",e:"⚖️",h:"The decision",p:["The State had to pay ₹30,000 more, on top of ₹5,000 already paid — ₹35,000 in all, as an interim measure.","Money can be ordered for violation of Article 21."]},
 {k:"word",w:"Article 32",say:"",parts:[["Article 32","right to go to the Supreme Court"]],means:"The right to move the Supreme Court directly when a fundamental right is violated.",hook:"Dr Ambedkar called Article 32 the 'heart and soul' of the Constitution."},
 {k:"check",q:"What did Rudul Sah establish?",o:["Compensation for violation of Article 21","Sovereign immunity for jails"],a:0,
  yes:"Correct.",no:"Not quite. It is the opposite — the State had to pay."},
 {k:"exam",h:"Use it in your exam",line:"In Rudul Sah v State of Bihar, a man kept in jail for about 14 years after acquittal was awarded monetary compensation under Article 32 for violation of Article 21 — the start of constitutional tort in India.",tip:"Use with Bhim Singh and Nilabati Behera."},
 {k:"end",h:"Remember",line:"Release is not enough — the State pays for stolen liberty."}
]),

C("nilabati","Nilabati Behera v State of Orissa",1993,"Supreme Court of India",[
 {k:"casehead",name:"Nilabati Behera v State of Orissa",year:"1993 ((1993) 2 SCC 746)",court:"Supreme Court of India",subject:"Torts — Death in custody",p:"A mother's letter to the Supreme Court."},
 {k:"story",e:"🚓",tag:"Scene 1 · Orissa (now Odisha)",h:"Taken for questioning",lines:[
  "Nilabati's young son is taken by the police for questioning.",
  "He is held in police custody."]},
 {k:"story",e:"✉️",tag:"Scene 2",h:"The next day",lines:[
  "The next day, his body is found on a railway track.",
  "It has many injuries.",
  "Nilabati writes a letter to the Supreme Court.",
  "The Court treats her letter as a petition."]},
 {k:"think",q:"The State says: 'Police work is sovereign. We are immune.' Does that work?",a:"No. When the State violates a fundamental right, sovereign immunity is no defence. This is a public law remedy, separate from private tort law. The State had to pay."},
 {k:"big",e:"⚖️",h:"The decision",p:["The State was liable and ordered to pay compensation (₹1,50,000).","Sovereign immunity does not apply to violation of fundamental rights."]},
 {k:"word",w:"Public law remedy",say:"",parts:[["public law","law between State and citizen"],["remedy","what the court gives"]],means:"Compensation given by the Supreme Court or High Court for violation of fundamental rights — separate from an ordinary tort suit.",hook:"Private tort = person vs person. Public law remedy = citizen vs State."},
 {k:"compare",h:"Kasturi Lal vs Nilabati",cols:["Kasturi Lal (1965)","Nilabati Behera (1993)"],rows:[
  ["Police action","Seizing gold","Custody of a young man"],
  ["Sovereign immunity?","Applied","Rejected"],
  ["State pays?","No","Yes"]]},
 {k:"check",q:"In Nilabati Behera, could the State rely on sovereign immunity?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Sovereign immunity is no defence for violation of fundamental rights."},
 {k:"exam",h:"Use it in your exam",line:"In Nilabati Behera v State of Orissa, a youth died in police custody; the State was held liable to pay compensation, as sovereign immunity is no defence to violation of fundamental rights — a public law remedy distinct from private tort.",tip:"Your final case in the State liability timeline."},
 {k:"end",h:"Remember",line:"Death in custody → the State pays. No 'sovereign' excuse."}
]);
})(window);
