/* Lesson Scroll v100 — BNS Path, Unit IV (offences against the State, public tranquillity, public
   justice, forgery) and Unit V (property offences, intimidation, defamation): 10 lean beginner lessons.
   Built from the checked notes in bns-path-data.js. BNS sections with old IPC numbers.
   Written in our own simple words; check the Bare Act before an exam. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT IV — THE STATE, PUBLIC PEACE AND JUSTICE ═════════════ */
b6l1:{title:"Offences against the State",cards:[
 {k:"big",e:"🏛️",h:"Crimes against the country itself",p:["Most crimes hurt a person.","Some threaten the country — its Government, unity and safety. Chapter VII, Sections 147–158."]},
 {k:"word",w:"Waging war",say:"WAY-jing",parts:[["wage","to carry on (a war or fight)"]],means:"Using force by a group, in an organised way, to overthrow or overawe the Government — not an ordinary riot.",hook:"An attack on the Government itself, not on one person."},
 {k:"reveal",h:"Sections 147–149",hint:"Tap each",items:[
  ["s.147 (old 121)","Waging, attempting or abetting war against the Government of India — death or life, and fine."],
  ["s.148 (old 121A)","Conspiracy to wage war."],
  ["s.149 (old 122)","Collecting men, arms or ammunition to wage war — preparation itself is punished."]]},
 {k:"chapter",n:"Part 1",h:"From sedition to Section 152"},
 {k:"word",w:"Sedition",say:"se-DISH-un",parts:[["sed","apart"],["itio","going (Latin)"]],means:"The old offence (IPC 124A) of bringing hatred or disaffection against the Government. It is not in the BNS.",hook:"SED-ITION = 'going apart' from the Government."},
 {k:"casecard",id:"bns-kedarnath",line:"A speech in Bihar called for revolution. Was it a crime to say it?"},
 {k:"compare",h:"Old 124A vs new Section 152",cols:["Sedition (old 124A)","Section 152 (BNS)"],rows:[
  ["Target","Disaffection against the Government","Sovereignty, unity and integrity of India"],
  ["Acts","Words causing hatred or contempt","Secession, armed rebellion, subversive activities"],
  ["Status","On hold since 2022; dropped","In force"]]},
 {k:"word",w:"Secession",say:"se-SESH-un",parts:[["secede","to withdraw, to break away"]],means:"A part of a country breaking away to become separate. Exciting secession is an offence under s.152.",hook:"SECEDE = SEPARATE from the country."},
 {k:"story",e:"🏛️",tag:"New Delhi, 2001",h:"An attack on Parliament",lines:[
  "Armed men attack Parliament House while it is in session.",
  "The Supreme Court later treats the plot as waging war against the Government (Navjot Sandhu, 2005).",
  "An attack on the seat of Government is an attack on the State itself."]},
 {k:"trap",wrong:"Criticising the Government is an offence under Section 152.",right:"The Explanation protects criticism of Government measures aimed at lawful change, without exciting rebellion or secession."},
 {k:"bucket",h:"Offence under Chapter VII?",bins:["Yes","No"],items:[
  ["Collecting weapons to attack Parliament",0,"s.149."],
  ["A newspaper article criticising a new tax",1,"Lawful criticism."],
  ["Calling for armed rebellion to break away a State",0,"s.152."]]},
 {k:"check",q:"Is 'sedition' an offence under the BNS?",o:["No — replaced by s.152","Yes, Section 124A"],a:0,
  yes:"Correct.",no:"Not quite. 124A was an IPC section; the BNS has s.152."},
 {k:"exam",h:"Write this in your exam",line:"Section 147 of the BNS (old IPC 121) punishes waging war against the Government of India with death or life imprisonment; s.148 and s.149 cover conspiracy and collecting arms. Sedition (old 124A), read down in Kedar Nath Singh (1962) and suspended in 2022, is not in the BNS. Section 152 now punishes exciting secession, armed rebellion or subversive activities, or endangering India's sovereignty, unity and integrity; lawful criticism is excluded.",tip:"Compare 124A and s.152 in a table."},
 {k:"end",h:"In one line",line:"War on the Government: s.147. Threats to unity and integrity: s.152. Criticism is free."}
]},

b6l2:{title:"Unlawful assembly, rioting, affray",cards:[
 {k:"big",e:"👥",h:"When a group becomes a crime",p:["Five people meeting is not a crime.","Five people meeting for an unlawful object is. Chapter XI, Sections 189–197."]},
 {k:"word",w:"Unlawful assembly",say:"",parts:[["unlawful","against the law"],["assembly","a gathering"]],means:"A gathering of five or more persons whose common object is one of the unlawful objects listed in s.189 (old 141).",hook:"Five + an unlawful common object."},
 {k:"reveal",h:"The five unlawful objects (s.189)",hint:"Tap",items:[
  ["(a)–(b)","Overawe the Government or a public servant by criminal force; resist the law or legal process."],
  ["(c)","Commit mischief, criminal trespass or any other offence."],
  ["(d)–(e)","Take property or deny a right by criminal force; force someone to do what they are not bound to do."]]},
 {k:"word",w:"Common object",say:"",parts:[["common","shared"],["object","purpose, aim"]],means:"An aim shared by members of an unlawful assembly. It can form on the spot; no earlier meeting is needed.",hook:"Same AIM in the moment."},
 {k:"reveal",h:"Section 190 (old 149)",hint:"Tap",items:[
  ["Constructive liability","If any member commits an offence to carry out the common object, every member is guilty of it — even those who did not do the act."]]},
 {k:"chapter",n:"Part 1",h:"Rioting and affray"},
 {k:"word",w:"Rioting",say:"RAI-ot-ing",parts:[["riot","a violent public disturbance"]],means:"When force or violence is used by an unlawful assembly, or any member, to carry out its common object (s.191). Up to 2 years; armed, up to 5.",hook:"Unlawful assembly + violence = riot."},
 {k:"word",w:"Affray",say:"a-FRAY",parts:[["affray","Old French: to frighten"]],means:"Two or more persons fighting in a public place and disturbing public peace (s.194). Up to one month or fine.",hook:"A public FRAY — a street fight."},
 {k:"compare",h:"Common object vs common intention",cols:["Common object (s.190)","Common intention (s.3(5))"],rows:[
  ["Persons","Five or more","Two or more"],
  ["Mind","Shared object, may form on the spot","Pre-arranged plan, meeting of minds"],
  ["Old IPC","149","34"]]},
 {k:"reveal",h:"Promoting enmity (s.196, old 153A)",hint:"Tap",items:[
  ["Rule","Promoting enmity between groups on grounds of religion, race, place of birth, residence, language, caste or community — up to 3 years; in a place of worship, up to 5."]]},
 {k:"bucket",h:"Which offence?",bins:["Rioting","Affray"],items:[
  ["Six people with sticks attack a shop to stop a court order",0,"Unlawful assembly using force."],
  ["Two drunk men fight at a bus stand",1,"Two, public place."]]},
 {k:"check",q:"Minimum persons for an unlawful assembly?",o:["Five","Two"],a:0,
  yes:"Correct.",no:"Not quite. Two is for affray."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 189 of the BNS (old IPC 141), an assembly of five or more persons is unlawful if its common object is one of those listed, such as overawing the Government or committing an offence. Under s.190 (old 149), every member is liable for offences committed in prosecution of the common object. Rioting (s.191) is the use of force by such an assembly; affray (s.194) is a fight between two or more in a public place.",tip:"Add the common object vs common intention table."},
 {k:"end",h:"In one line",line:"Five + unlawful object = assembly; + violence = riot; two fighting in public = affray."}
]},

b6l3:{title:"False evidence and public justice",cards:[
 {k:"big",e:"⚖️",h:"Lying to the court",p:["Courts depend on true evidence.","Lying on oath, faking evidence, or hiding it are offences against public justice — Chapter XIV."]},
 {k:"word",w:"Perjury",say:"PER-ja-ree",parts:[["per","through, wrongly"],["jurare","Latin: to swear"]],means:"The common name for giving false evidence on oath — called 'giving false evidence' in s.227 (old 191).",hook:"PER-JURY = swearing WRONGLY before a jury."},
 {k:"compare",h:"Giving vs fabricating false evidence",cols:["Giving (s.227)","Fabricating (s.228)"],rows:[
  ["What","A false statement","A false circumstance, entry or document"],
  ["Who","Person bound by oath or law","Anyone"],
  ["Example","Lying in the witness box","Planting a weapon at the scene"]]},
 {k:"word",w:"Fabricate",say:"FAB-ri-kate",parts:[["fabrica","Latin: a workshop"]],means:"To make up something false — like creating a fake circumstance or document to be used as evidence.",hook:"FABRICATE = build it in a workshop — it is man-made, not real."},
 {k:"reveal",h:"Punishment (s.229)",hint:"Tap",items:[
  ["Judicial proceeding","Up to 7 years and fine up to ₹10,000."],
  ["Other cases","Up to 3 years and fine up to ₹5,000."]]},
 {k:"story",e:"🔪",tag:"Davanagere",h:"The planted knife",lines:[
  "Suresh wants his rival jailed for a murder.",
  "He hides a blood-stained knife in the rival's shed and tips off the police.",
  "That is fabricating false evidence (s.228) — and also a false charge (s.248)."]},
 {k:"chapter",n:"Part 1",h:"Other offences against justice"},
 {k:"reveal",h:"Key sections",hint:"Tap each",items:[
  ["s.238 (old 201)","Causing evidence to disappear, or giving false information, to protect an offender."],
  ["s.248 (old 211)","Bringing a false criminal charge to injure someone."],
  ["s.249 (old 212)","Harbouring an offender."]]},
 {k:"word",w:"Harbour",say:"HAR-ber",parts:[["harbour","a safe place for ships"]],means:"To give shelter, food, money or hiding to a person, knowing he is an offender, to help him escape arrest (s.249).",hook:"Giving a criminal a safe HARBOUR."},
 {k:"trap",wrong:"Only witnesses in court can commit an offence against public justice.",right:"Anyone can fabricate evidence, destroy it, or make a false charge."},
 {k:"bucket",h:"Which section?",bins:["s.227 Giving false evidence","s.238 Disappearance of evidence"],items:[
  ["A witness lies on oath about where the accused was",0,"False statement on oath."],
  ["Washing blood off a car to protect a friend",1,"Destroying evidence."],
  ["Burning a CCTV recording after a crime",1,"Destroying evidence."]]},
 {k:"check",q:"Planting a weapon to frame someone is…",o:["Fabricating false evidence","Giving false evidence"],a:0,
  yes:"Correct.",no:"Not quite. No statement was made — a circumstance was created."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 227 of the BNS (old IPC 191), a person bound by oath or law to state the truth gives false evidence when he makes a statement he knows or believes to be false. Fabricating false evidence (s.228) is creating a false circumstance, entry or document for use in a proceeding. In a judicial proceeding, the punishment is up to seven years (s.229). Causing disappearance of evidence (s.238) and false charges (s.248) are also punished.",tip:"Give one example each of giving and fabricating."},
 {k:"end",h:"In one line",line:"Lie on oath: s.227. Fake it: s.228. Hide it: s.238."}
]},

b6l4:{title:"Forgery",cards:[
 {k:"big",e:"✍️",h:"Fake documents",p:["A forged signature, a fake certificate, a changed will.","Forgery means making a false document with a bad purpose — Sections 335–343."]},
 {k:"word",w:"Forgery",say:"FOR-jer-ee",parts:[["forge","to shape metal — or to make a fake"]],means:"Making a false document or electronic record intending to cause damage, support a false claim, or commit fraud (s.336, old 463).",hook:"A blacksmith FORGES metal; a forger FORGES documents."},
 {k:"word",w:"False document",say:"",parts:[["false","not true"],["document","a writing that records something"]],means:"A document made or altered so that it appears to be made or authorised by someone who did not make or authorise it (s.335).",hook:"The lie is about WHO made it, not what it says."},
 {k:"reveal",h:"Three ways to make a false document",hint:"Tap",items:[
  ["1","Making it as if someone else made or signed it."],
  ["2","Altering a genuine document after it was made, without authority."],
  ["3","Getting someone to sign who cannot understand it — unsound mind, intoxicated, or deceived."]]},
 {k:"casecard",id:"bns-mohdibrahim",line:"A man sold land that was not his — in his own name. Was it forgery?"},
 {k:"compare",h:"Forgery vs cheating",cols:["Forgery","Cheating"],rows:[
  ["Lie about","Who made the document","Facts, to get property"],
  ["Mohd. Ibrahim","No — he signed as himself","Possible, against the buyer"]]},
 {k:"chapter",n:"Part 1",h:"Punishments"},
 {k:"compare",h:"Key sections",cols:["Section","Punishment"],rows:[
  ["336(2) Forgery","Up to 2 years"],
  ["336(3) Forgery for cheating","Up to 7 years"],
  ["338 Will or valuable security","Life or up to 10 years"],
  ["340 Using a forged document","As if you forged it"]]},
 {k:"reveal",h:"Electronic records too",hint:"Tap",items:[
  ["Digital forgery","A false electronic record or a fake digital signature is also a false document under the BNS."]]},
 {k:"trap",wrong:"A document with false statements is always a 'false document'.",right:"It must falsely appear to be made by someone else. A true author telling lies has not made a false document (Mohd. Ibrahim)."},
 {k:"bucket",h:"Forgery or not?",bins:["Forgery","Not forgery"],items:[
  ["Signing your father's name on a cheque without his authority",0,"Appears made by him."],
  ["Changing the amount on a bill after it was issued",0,"Altering a genuine document."],
  ["Selling land you do not own, signing as yourself",1,"Mohd. Ibrahim."]]},
 {k:"check",q:"Forgery of a will is in…",o:["Section 338","Section 336(2)"],a:0,
  yes:"Correct — life or up to 10 years.",no:"Not quite. 336(2) is ordinary forgery."},
 {k:"exam",h:"Write this in your exam",line:"A false document (s.335 BNS, old IPC 464) is one made or altered so that it appears to be made or authorised by someone who did not do so. Forgery (s.336, old 463) is making a false document to cause damage, support a false claim or commit fraud. In Mohd. Ibrahim (2009), a deed signed in one's own name for land one did not own was held not to be forgery.",tip:"Add: using a forged document as genuine (s.340)."},
 {k:"end",h:"In one line",line:"Forgery = a lie about WHO made the document, with a bad purpose."}
]},

/* ═════════════ UNIT V — PROPERTY OFFENCES AND DEFAMATION ═════════════ */
b7l1:{title:"Theft and snatching",cards:[
 {k:"big",e:"👜",h:"The most common crime",p:["Theft is the base of all property offences.","Robbery, dacoity and more build on it. Section 303 (old 378)."]},
 {k:"word",w:"Theft",say:"",parts:[["thief","one who takes secretly"]],means:"Dishonestly taking movable property out of another person's possession, without consent, by moving it (s.303).",hook:"Five parts: dishonest, movable, possession, no consent, moved."},
 {k:"word",w:"Dishonestly",say:"dis-ON-est-lee",parts:[["dishonest","not honest"]],means:"Doing something with intention to cause wrongful gain to one person or wrongful loss to another (s.2 BNS).",hook:"Dishonest = wrongful GAIN or wrongful LOSS."},
 {k:"reveal",h:"The five ingredients",hint:"Tap each",items:[
  ["1. Dishonest intention","At the time of taking."],
  ["2. Movable property","Not land or buildings; things attached to land become movable once cut off."],
  ["3. Out of possession","Of another person — even someone holding it lawfully."],
  ["4. Without consent","Express or implied."],
  ["5. Moving it","Even a small movement is enough."]]},
 {k:"word",w:"Movable property",say:"",parts:[["movable","can be moved"]],means:"Property of every kind except land and things permanently attached to the earth.",hook:"If it can be carried away, it can be stolen."},
 {k:"casecard",id:"bns-pyarelal",line:"An officer took an office file home for a night and brought it back. Theft?"},
 {k:"trap",wrong:"If you return the thing later, it is not theft.",right:"Even a temporary dishonest taking is theft (Pyare Lal Bhargava, 1963)."},
 {k:"chapter",n:"Part 1",h:"Punishments and new rules"},
 {k:"reveal",h:"Section 303(2)",hint:"Tap each",items:[
  ["General","Up to 3 years, or fine, or both."],
  ["Repeat theft","At least 1 year, up to 5."],
  ["New: small first theft","Property under ₹5,000, first offence, returned — community service."]]},
 {k:"word",w:"Snatching",say:"",parts:[["snatch","to grab quickly"]],means:"Suddenly, quickly or forcibly grabbing movable property from a person to commit theft (s.304, new). Up to 3 years.",hook:"The chain-snatcher on a bike."},
 {k:"bucket",h:"Theft or not?",bins:["Theft","Not theft"],items:[
  ["Taking a friend's bike without asking, to sell it",0,"All five parts."],
  ["Taking someone's umbrella, honestly thinking it is yours",1,"No dishonest intention."],
  ["Cutting and taking a neighbour's tree branch",0,"Movable once cut."]]},
 {k:"check",q:"Can land be stolen?",o:["No — only movable property","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Theft needs movable property."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 303 of the BNS (old IPC 378), theft is dishonestly taking movable property out of another's possession without consent, by moving it. The five ingredients are dishonest intention, movable property, possession of another, absence of consent and moving. Temporary taking is enough (Pyare Lal Bhargava, 1963). Punishment is up to three years; small first-time thefts may get community service. Section 304 newly punishes snatching.",tip:"List the five ingredients with examples."},
 {k:"end",h:"In one line",line:"Dishonest + movable + another's possession + no consent + moved = theft."}
]},

b7l2:{title:"Extortion, robbery, dacoity",cards:[
 {k:"big",e:"🗡️",h:"From fear to force to a gang",p:["Extortion uses fear.","Robbery adds instant violence.","Dacoity is robbery by five or more."]},
 {k:"word",w:"Extortion",say:"ex-TOR-shun",parts:[["ex","out"],["torquere","Latin: to twist"]],means:"Putting a person in fear of injury and dishonestly making them hand over property (s.308, old 383). Up to 7 years.",hook:"EX-TORT = TWIST the money out of someone."},
 {k:"compare",h:"Theft vs extortion",cols:["Theft","Extortion"],rows:[
  ["Consent","None","Given — but through fear"],
  ["Property","Movable only","Any property, even a signed document"],
  ["Delivery","Taken by the thief","Handed over by the victim"]]},
 {k:"word",w:"Robbery",say:"ROB-er-ee",parts:[["rob","to take by force"]],means:"Theft or extortion with violence, or fear of instant death, hurt or wrongful restraint (s.309, old 390).",hook:"ROBbery = theft with muscle."},
 {k:"reveal",h:"When theft or extortion becomes robbery",hint:"Tap each",items:[
  ["Theft → robbery","The offender causes or tries to cause death, hurt or restraint to commit the theft or carry away the property."],
  ["Extortion → robbery","The victim is present and is put in fear of instant harm, and hands over the property then and there."]]},
 {k:"word",w:"Dacoity",say:"da-KOY-tee",parts:[["dakaiti","Hindi: gang robbery"]],means:"Robbery committed or attempted by five or more persons together (s.310, old 391). Life, or up to 10 years.",hook:"DACOITY = robbery by a gang of FIVE."},
 {k:"compare",h:"Punishments",cols:["Offence","Punishment"],rows:[
  ["Extortion (s.308)","Up to 7 years"],
  ["Robbery (s.309)","Up to 10; highway at night up to 14"],
  ["Dacoity (s.310)","Life or up to 10"],
  ["Dacoity with murder","Death, life, or at least 10"]]},
 {k:"story",e:"🛣️",tag:"NH-48 near Chitradurga, 1 a.m.",h:"A truck stopped",lines:[
  "Six men block a truck with stones.",
  "They threaten the driver with knives and take ₹50,000.",
  "Five or more + robbery = dacoity (s.310)."]},
 {k:"check",q:"Is preparing to commit dacoity an offence?",o:["Yes — s.310(4)","No — only attempt is punished"],a:0,yes:"Correct — a rare case where preparation is punished.",no:"Not quite. Section 310(4) punishes it."},
 {k:"trap",wrong:"A threat to harm someone next week, to get money, is robbery.",right:"Robbery needs fear of INSTANT harm with the victim present. A future threat is extortion."},
 {k:"bucket",h:"Which offence?",bins:["Extortion","Robbery"],items:[
  ["'Pay ₹1 lakh or I will leak your photos'",0,"Future harm."],
  ["Knife at the throat: 'Give me your phone now'",1,"Instant fear."],
  ["Pushing a woman down and grabbing her bag",1,"Theft with hurt."]]},
 {k:"check",q:"Seven men rob a bank. This is…",o:["Dacoity","Robbery only"],a:0,
  yes:"Correct.",no:"Not quite. Five or more makes it dacoity."},
 {k:"exam",h:"Write this in your exam",line:"Extortion (s.308 BNS, old 383) is dishonestly inducing a person, by putting him in fear of injury, to deliver property. Robbery (s.309, old 390) is theft or extortion aggravated by violence or fear of instant death, hurt or wrongful restraint, with the victim present in extortion cases. Dacoity (s.310, old 391) is robbery by five or more persons acting together, punishable with life or up to ten years.",tip:"Draw the ladder: theft/extortion → robbery → dacoity."},
 {k:"end",h:"In one line",line:"Fear = extortion; instant force = robbery; five or more = dacoity."}
]},

b7l3:{title:"Misappropriation and criminal breach of trust",cards:[
 {k:"big",e:"🤲",h:"When property comes to you honestly",p:["Theft is taking. But what if the property came to you innocently, or was trusted to you?","Then keeping it dishonestly is a different crime."]},
 {k:"word",w:"Misappropriation",say:"mis-a-PROH-pree-AY-shun",parts:[["mis","wrongly"],["appropriate","to take as one's own"]],means:"Dishonestly treating as your own property that came to you innocently (s.314, old 403). 6 months to 2 years.",hook:"MIS-APPROPRIATE = make it your own WRONGLY."},
 {k:"story",e:"👛",tag:"Majestic bus stand",h:"The found wallet",lines:[
  "Anil finds a wallet with ₹8,000 and the owner's ID card.",
  "He keeps the money and throws away the ID.",
  "He did not take it from anyone's possession, so it is not theft — it is dishonest misappropriation (s.314)."]},
 {k:"chapter",n:"Part 1",h:"Criminal breach of trust"},
 {k:"word",w:"Entrustment",say:"en-TRUST-ment",parts:[["en","into"],["trust","faith, reliance"]],means:"Handing property to someone to keep or use for a purpose, trusting them. It is the first ingredient of criminal breach of trust.",hook:"First TRUST, then breach."},
 {k:"word",w:"Criminal breach of trust",say:"",parts:[["breach","breaking"],["trust","faith placed in someone"]],means:"Dishonestly using, selling or keeping property entrusted to you, against the terms of the trust (s.316, old 405).",hook:"The servant who runs away with the master's money."},
 {k:"casecard",id:"bns-pratibharani",line:"A wife's wedding jewellery stayed with her in-laws. When she was sent away, they kept it."},
 {k:"compare",h:"Three property offences",cols:["Offence","How the property first came"],rows:[
  ["Theft","Taken from another's possession"],
  ["Misappropriation","Came innocently (e.g. found)"],
  ["Criminal breach of trust","Entrusted to the accused"]],tip:"Ask first: how did the property reach the accused?"},
 {k:"reveal",h:"Heavier for some (s.316)",hint:"Tap",items:[
  ["Ordinary","Up to 5 years."],
  ["Carrier or warehouse-keeper","Up to 7 years."],
  ["Clerk or servant","Up to 7 years."],
  ["Public servant, banker, merchant, agent","Life, or up to 10 years."]]},
 {k:"reveal",h:"Receiving stolen property (s.317)",hint:"Tap",items:[
  ["Rule","Dishonestly receiving or keeping property, knowing or believing it is stolen — up to 3 years."]]},
 {k:"trap",wrong:"Once jewellery is given at marriage, it belongs to the husband's family.",right:"Stridhan is the wife's absolute property; refusing to return it is criminal breach of trust (Pratibha Rani, 1985)."},
 {k:"check",q:"An employee uses company money given to him for salaries to buy a car. This is…",o:["Criminal breach of trust","Theft"],a:0,
  yes:"Correct — it was entrusted to him.",no:"Not quite. The money was entrusted to him first."},
 {k:"exam",h:"Write this in your exam",line:"Dishonest misappropriation (s.314 BNS, old 403) is dishonestly converting to one's own use property that came into one's possession innocently. Criminal breach of trust (s.316, old 405) requires entrustment of property and its dishonest misuse or disposal in violation of the trust; it is punished more severely for servants, carriers, public servants and bankers. In Pratibha Rani (1985), refusal to return a wife's stridhan was held to be criminal breach of trust.",tip:"Use the 'how did the property reach him' table."},
 {k:"end",h:"In one line",line:"Found and kept = misappropriation; trusted and misused = criminal breach of trust."}
]},

b7l4:{title:"Cheating",cards:[
 {k:"big",e:"🎭",h:"Getting property by a lie",p:["Cheating is using deception to make someone give property or act to their harm.","Section 318 (old 415–420)."]},
 {k:"word",w:"Cheating",say:"",parts:[["cheat","to deceive for gain"]],means:"Deceiving a person and so dishonestly or fraudulently inducing them to deliver property, or to do or omit something that harms them (s.318).",hook:"Lie first, then the victim acts."},
 {k:"word",w:"Deception",say:"de-SEP-shun",parts:[["deceive","to make someone believe what is false"]],means:"Making someone believe something false, by words or conduct. It is the first ingredient of cheating.",hook:"No deception, no cheating."},
 {k:"reveal",h:"Ingredients of cheating",hint:"Tap",items:[
  ["1. Deception","The accused deceived the victim."],
  ["2. Inducement","Because of it, the victim delivered property or did or omitted something."],
  ["3. Intention","Dishonest or fraudulent — present from the start."],
  ["4. Harm","Damage or harm to body, mind, reputation or property (in the second form)."]]},
 {k:"compare",h:"Cheating vs breach of contract",cols:["Cheating","Breach of contract"],rows:[
  ["Intention to deceive","At the very start","Comes later, or never"],
  ["Remedy","Criminal case","Civil suit for damages"]],tip:"Hridaya Ranjan (2000): intention at the inception decides it."},
 {k:"story",e:"📞",tag:"A phone call in Bengaluru",h:"'I am from your bank'",lines:[
  "A caller says he is a bank officer and needs an OTP to 'stop a fraud'.",
  "Meena shares it. ₹40,000 leaves her account.",
  "This is cheating by personation (s.319), and cheating with delivery of property (s.318(4))."]},
 {k:"word",w:"Personation",say:"per-son-AY-shun",parts:[["person","a person"],["-ation","the act of"]],means:"Pretending to be another person, real or imaginary. Cheating by personation is s.319 (old 416, 419).",hook:"Wearing another PERSON's name."},
 {k:"compare",h:"Punishments",cols:["Section","Punishment"],rows:[
  ["318(2) Cheating","Up to 3 years"],
  ["318(4) Cheating + delivery of property (old 420)","Up to 7 years"],
  ["319 Cheating by personation","Up to 5 years"]]},
 {k:"check",q:"A seller hides that a used car was in a flood and sells it as 'never damaged'. This is…",o:["Cheating","Mischief"],a:0,yes:"Correct — deception made the buyer pay.",no:"Not quite. No damage was caused; a lie got the money."},
 {k:"trap",wrong:"Not repaying a loan is always cheating.",right:"Only if the borrower intended to deceive from the start. Otherwise it is a civil dispute."},
 {k:"bucket",h:"Cheating or civil dispute?",bins:["Cheating","Civil dispute"],items:[
  ["Selling a fake 'gold' coin as real",0,"Deception at the start."],
  ["A builder honestly delays a flat due to rain",1,"No deception at the start."],
  ["Taking advance for a job never meant to be done",0,"Dishonest from day one."]]},
 {k:"check",q:"Old IPC 420 is now…",o:["Section 318(4)","Section 316"],a:0,
  yes:"Correct.",no:"Not quite. 316 is criminal breach of trust."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 318 of the BNS (old IPC 415), cheating is deceiving a person and thereby fraudulently or dishonestly inducing him to deliver property, or to do or omit something that causes him harm. The dishonest intention must exist from the start; a later failure to keep a promise is only a breach of contract. Cheating with delivery of property (s.318(4), old 420) carries up to seven years; cheating by personation is s.319.",tip:"Contrast cheating with breach of contract."},
 {k:"end",h:"In one line",line:"A lie from the start + the victim acts on it = cheating."}
]},

b7l5:{title:"Mischief and criminal trespass",cards:[
 {k:"big",e:"🔨",h:"Damaging property, entering property",p:["Mischief is about damage.","Criminal trespass is about unlawful entry with a bad purpose."]},
 {k:"word",w:"Mischief",say:"MIS-chif",parts:[["mis","badly"],["chief","end, result (Old French)"]],means:"Destroying or changing property, intending or knowing it will cause wrongful loss or damage (s.324, old 425).",hook:"Not the child's naughty mischief — real damage to property."},
 {k:"reveal",h:"Mischief in short",hint:"Tap each",items:[
  ["What counts","Destroying property, or any change that reduces its value or use — even cutting off a water supply."],
  ["Punishment","Up to 6 months; more as the loss grows (₹20,000+ and ₹1 lakh+)."],
  ["Owner too","Even an owner can commit mischief to his own property if it harms others with an interest in it."]]},
 {k:"story",e:"🚰",tag:"An apartment in Mysuru",h:"The cut pipe",lines:[
  "After a parking quarrel, Ravi cuts his neighbour's water pipe at night.",
  "No one is hurt, and nothing is taken.",
  "But he reduced the property's use, intending loss — mischief (s.324)."]},
 {k:"chapter",n:"Part 1",h:"Criminal trespass"},
 {k:"word",w:"Criminal trespass",say:"TRES-pas",parts:[["trans","across"],["passer","to pass (Old French)"]],means:"Entering another's property, or staying there unlawfully, intending to commit an offence or to intimidate, insult or annoy the person in possession (s.329).",hook:"Crossing the line WITH a bad purpose."},
 {k:"word",w:"House-trespass",say:"",parts:[["house","a building used to live, worship or store"]],means:"Criminal trespass into a building used as a home, place of worship or for keeping property. Up to 1 year.",hook:"Trespass + a building = house-trespass."},
 {k:"compare",h:"Civil vs criminal trespass",cols:["Civil trespass (tort)","Criminal trespass (s.329)"],rows:[
  ["Intention","Not needed","Offence, intimidate, insult or annoy"],
  ["Remedy","Damages","Punishment up to 3 months"]],tip:"You met civil trespass in Torts."},
 {k:"reveal",h:"More serious forms",hint:"Tap",items:[
  ["Lurking house-trespass","Hiding one's presence while trespassing."],
  ["House-breaking","Entering by force or by an unusual way, like a window — more serious at night (ss.330–331)."]]},
 {k:"trap",wrong:"Any entry on another's land is criminal trespass.",right:"Only if there is an intent to commit an offence, or to intimidate, insult or annoy. Otherwise it is only a civil wrong."},
 {k:"bucket",h:"Which offence?",bins:["Mischief","Criminal trespass"],items:[
  ["Scratching a neighbour's car with a key",0,"Damage."],
  ["Entering a farm to threaten the owner",1,"Entry to intimidate."],
  ["Poisoning a neighbour's fish tank",0,"Destroys property."]]},
 {k:"check",q:"Entering an open field by mistake, with no bad intent, is…",o:["Not criminal trespass","Criminal trespass"],a:0,
  yes:"Correct — no criminal intention.",no:"Not quite. Criminal trespass needs a bad intention."},
 {k:"exam",h:"Write this in your exam",line:"Mischief (s.324 BNS, old 425) is causing destruction of property, or any change in it that destroys or reduces its value or utility, with intent or knowledge of causing wrongful loss or damage. Criminal trespass (s.329, old 441) is entering, or unlawfully remaining on, another's property with intent to commit an offence or to intimidate, insult or annoy the person in possession; in a dwelling or place of worship it is house-trespass.",tip:"Contrast criminal trespass with civil trespass."},
 {k:"end",h:"In one line",line:"Damage = mischief; entry with a bad purpose = criminal trespass."}
]},

b7l6:{title:"Intimidation and defamation",cards:[
 {k:"big",e:"🗣️",h:"Harm by words",p:["Threats and lies can hurt as much as fists.","Chapter XIX: criminal intimidation, insult and defamation (ss.351–356)."]},
 {k:"word",w:"Intimidation",say:"in-tim-i-DAY-shun",parts:[["in","into"],["timidus","Latin: afraid"]],means:"Threatening injury to someone's person, reputation or property to make them do, or stop doing, something (s.351, old 503).",hook:"To make someone TIMID by threats."},
 {k:"reveal",h:"Section 351",hint:"Tap each",items:[
  ["351(2)","Criminal intimidation — up to 2 years."],
  ["351(3)","Threat to kill, cause grievous hurt, burn property, or impute unchastity to a woman — up to 7 years."],
  ["351(4)","By an anonymous message — up to 2 more years."]]},
 {k:"chapter",n:"Part 1",h:"Defamation (s.356, old 499–500)"},
 {k:"word",w:"Imputation",say:"im-pyoo-TAY-shun",parts:[["impute","to put the blame on"]],means:"A statement or suggestion that a person did something bad or has a bad quality.",hook:"IMPUTE = put a charge on someone's name."},
 {k:"reveal",h:"Ingredients",hint:"Tap",items:[
  ["1","An imputation about a person — by words, signs or pictures."],
  ["2","Made or published to others."],
  ["3","Intending, knowing or believing it will harm that person's reputation."]]},
 {k:"compare",h:"Defamation in tort vs crime",cols:["Tort","Crime (s.356)"],rows:[
  ["Result","Damages","Simple imprisonment up to 2 years, fine or community service"],
  ["Forms","Libel and slander","No such split"]]},
 {k:"reveal",h:"Some of the ten exceptions",hint:"Tap each",items:[
  ["Exception 1","Truth, said for the public good."],
  ["Exceptions 2–3","Good-faith opinion on a public servant's conduct, or on a public question."],
  ["Exception 4","Substantially true reports of court proceedings."],
  ["Exception 8","Good-faith complaint to a person with authority, e.g. the police."]]},
 {k:"casecard",id:"bns-subramanian",line:"Several politicians argued that jail for defamation chills free speech."},
 {k:"trap",wrong:"Truth is always a complete defence to criminal defamation.",right:"Exception 1 needs truth AND public good. A true but purely private matter, published only to shame, is not protected."},
 {k:"bucket",h:"Defamation or protected?",bins:["Defamation","Protected"],items:[
  ["Posting a false claim that a shopkeeper sells fake medicines",0,"False imputation harming reputation."],
  ["A newspaper fairly reporting a court judgment",1,"Exception 4."],
  ["A complaint in good faith to the police about a theft",1,"Exception 8."]]},
 {k:"check",q:"Which punishment is new for defamation in the BNS?",o:["Community service","Life imprisonment"],a:0,
  yes:"Correct.",no:"Not quite. Defamation carries at most 2 years."},
 {k:"exam",h:"Write this in your exam",line:"Criminal intimidation (s.351 BNS, old 503) is threatening injury to person, reputation or property to cause alarm or compel conduct. Defamation (s.356, old 499) is making or publishing an imputation intending or knowing that it will harm a person's reputation, subject to ten exceptions such as truth for the public good and fair comment. It is punishable with simple imprisonment up to two years, fine or community service. Subramanian Swamy (2016) upheld criminal defamation.",tip:"List at least five exceptions."},
 {k:"end",h:"In one line",line:"Threats = s.351; lies that harm reputation = s.356, with ten exceptions."}
]}

});
})(window);
