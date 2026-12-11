/* Lesson Scroll v99 — BNS Path, Unit II (abetment, conspiracy, attempt; offences against women and
   children, ss.45–99) and Unit III (offences affecting the human body, ss.100–146): 12 lean beginner
   lessons. Built from the checked notes in bns-path-data.js. BNS sections with old IPC numbers.
   Written in our own simple words; check the Bare Act before an exam. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT II (A) — CRIMES BEFORE THE CRIME ═════════════ */
b3l1:{title:"Abetment",cards:[
 {k:"big",e:"🗣️",h:"The person behind the crime",p:["Sometimes the person who pushes, plans or helps is as guilty as the one who acts.","That is abetment — Sections 45 to 60 (old IPC 107–120)."]},
 {k:"word",w:"Abetment",say:"a-BET-ment",parts:[["abet","to encourage or help (Old French: to bait)"]],means:"Encouraging, planning or helping another person to commit an offence.",hook:"To ABET is to BET on someone doing wrong — and push them to do it."},
 {k:"reveal",h:"Three ways to abet (s.45)",hint:"Tap each",items:[
  ["Instigation","Urging, provoking or goading someone to do it."],
  ["Conspiracy","Agreeing with others to do it, and some act is done."],
  ["Intentional aid","Helping it happen on purpose — by an act or an illegal omission."]]},
 {k:"word",w:"Instigation",say:"in-sti-GAY-shun",parts:[["instigate","to spur on, to goad"]],means:"Actively urging or provoking someone to do something, with the intention that they do it.",hook:"INSTIGATE = put a STING in someone to make them act."},
 {k:"word",w:"Abettor",say:"a-BET-er",parts:[["abet","to help or encourage"],["-or","the person who does it"]],means:"The person who abets. Under s.46 he is guilty even if the act he abetted is never done.",hook:"The abettor stands BEHIND the doer."},
 {k:"story",e:"🔫",tag:"Hassan",h:"The man who lent the gun",lines:[
  "Raju tells his friend Manju he wants to shoot his rival.",
  "Manju hands him a loaded gun and says, 'Do it tonight.'",
  "Manju has instigated AND intentionally aided.",
  "If Raju shoots, Manju gets the same punishment (s.49)."]},
 {k:"trap",wrong:"If the main crime never happens, the abettor is free.",right:"Section 46: abetment is an offence in itself, even if the act is not done."},
 {k:"chapter",n:"Part 1",h:"Abetment of suicide"},
 {k:"reveal",h:"Section 108 (old 306)",hint:"Tap",items:[
  ["Rule","Whoever abets a person to commit suicide — up to 10 years and fine."],
  ["What is needed","Clear instigation or aid, with intention — not just a harsh word."]]},
 {k:"casecard",id:"bns-sanju",line:"In a family quarrel, one man said 'go and die'. Two days later the other man died."},
 {k:"bucket",h:"Abetment or not?",bins:["Abetment","Not abetment"],items:[
  ["Giving a thief a ladder to break in",0,"Intentional aid."],
  ["Words in anger with no intention behind them",1,"Sanju."],
  ["Planning a robbery with others, and one buys masks",0,"Conspiracy plus an act."]]},
 {k:"check",q:"Is abetment an offence if the main act is never done?",o:["Yes (s.46)","No"],a:0,
  yes:"Correct.",no:"Not quite. Section 46 says it is."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 45 of the BNS (old IPC 107), a person abets an act by instigating it, engaging in a conspiracy for it (if an act follows), or intentionally aiding it. Abetment is an offence even if the act is not committed (s.46), and where it is committed, the abettor gets the punishment for the offence (s.49). For abetment of suicide (s.108), clear instigation with intention is needed (Sanju, 2002).",tip:"Give one example for each of the three ways."},
 {k:"end",h:"In one line",line:"Push, plan or help — and you share the crime."}
]},

b3l2:{title:"Criminal conspiracy",cards:[
 {k:"big",e:"🤝",h:"The crime of agreeing",p:["Two or more people agree to commit a crime.","Even before they act, the agreement itself can be a crime — Section 61 (old 120A and 120B)."]},
 {k:"word",w:"Conspiracy",say:"kon-SPIR-a-see",parts:[["con","together"],["spirare","Latin: to breathe"]],means:"An agreement between two or more persons to do an illegal act, or a legal act by illegal means.",hook:"CON-SPIRE = to 'breathe together' — whispering a plan."},
 {k:"compare",h:"Two kinds of agreement",cols:["Agreement to commit an offence","Agreement for another illegal act"],rows:[
  ["Is agreement enough?","Yes","No"],
  ["What more is needed?","Nothing","Some act done to carry it out"]]},
 {k:"word",w:"Overt act",say:"oh-VERT",parts:[["overt","open, seen"]],means:"A visible act done to carry out a plan — e.g. buying tools or hiring a car.",hook:"OVERT = out in the OPEN. COVERT = hidden."},
 {k:"story",e:"🏦",tag:"Mysuru",h:"Three friends and a bank",lines:[
  "Three friends meet secretly and agree to rob a bank on Friday.",
  "On Thursday, police arrest them before they do anything else.",
  "The agreement to commit an offence is already a criminal conspiracy."]},
 {k:"reveal",h:"Punishment (s.61(2))",hint:"Tap each",items:[
  ["Serious offences","Conspiracy to commit an offence punishable with death, life or 2+ years' rigorous imprisonment — punished like abetment of that offence."],
  ["Others","Up to 6 months, or fine, or both."]]},
 {k:"reveal",h:"How is it proved?",hint:"Tap",items:[
  ["Circumstances","Secret meetings, phone calls, money moving, shared tools. Direct proof is rare (Kehar Singh, 1988)."],
  ["Each member","Liable for acts done by the others to carry out the common plan."]]},
 {k:"compare",h:"Conspiracy vs abetment by conspiracy",cols:["Criminal conspiracy (s.61)","Abetment by conspiracy (s.45)"],rows:[
  ["Act needed?","Not for an offence","Yes, an act must follow"],
  ["Nature","A separate offence","A way of abetting"]]},
 {k:"think",q:"Ravi and Sunil agree to kill a witness. Before they act, Sunil changes his mind and leaves. Is Ravi still guilty of conspiracy?",a:"Yes. The offence was complete the moment they agreed. Backing out later does not undo the agreement, though it may matter for punishment."},
 {k:"trap",wrong:"One person alone can be guilty of conspiracy.",right:"At least two persons must agree. One cannot conspire with himself."},
 {k:"bucket",h:"Conspiracy yet?",bins:["Yes","Not yet"],items:[
  ["Two people agree to kill a witness",0,"Agreement to commit an offence."],
  ["One person secretly plans a theft alone",1,"No agreement with anyone."],
  ["A group agrees to commit a civil wrong but does nothing",1,"Needs an act for non-offences."]]},
 {k:"check",q:"Minimum number of persons for a conspiracy?",o:["Two","Five"],a:0,
  yes:"Correct.",no:"Not quite. Five is for dacoity and unlawful assembly."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 61(1) of the BNS (old IPC 120A), a criminal conspiracy is an agreement between two or more persons to do an illegal act, or a legal act by illegal means. An agreement to commit an offence is enough by itself; for other illegal acts, an act in pursuance is also needed. Under s.61(2), conspiracy to commit a serious offence is punished like abetment of it. Conspiracy is usually proved by circumstantial evidence.",tip:"Contrast with abetment by conspiracy (s.45)."},
 {k:"end",h:"In one line",line:"Agree to commit a crime — the agreement itself is a crime."}
]},

b3l3:{title:"Attempt",cards:[
 {k:"big",e:"🪜",h:"Four stages of a crime",p:["Intention → Preparation → Attempt → Commission.","The law usually punishes only the last two."]},
 {k:"word",w:"Inchoate offence",say:"in-KOH-ate",parts:[["inchoate","just begun, not finished"]],means:"An offence that is begun but not completed — abetment, conspiracy and attempt.",hook:"IN-CHOATE sounds like 'in coat' — the crime has only put its coat on."},
 {k:"compare",h:"The four stages",cols:["Stage","Punished?"],rows:[
  ["1. Intention (deciding)","No"],
  ["2. Preparation (getting ready)","Usually no"],
  ["3. Attempt (trying)","Yes"],
  ["4. Commission (done)","Yes"]],tip:"A thought alone is never a crime."},
 {k:"word",w:"Preparation",say:"",parts:[["prepare","to make ready"]],means:"Arranging the means for a crime — buying poison, collecting tools. Usually not punished, because a person may still change their mind.",hook:"Preparation = packing the bag. Attempt = leaving the house."},
 {k:"reveal",h:"When preparation IS punished",hint:"Tap each",items:[
  ["Waging war","Collecting arms to wage war against India."],
  ["Dacoity","Making preparation to commit dacoity."],
  ["Counterfeiting","Making or keeping tools to counterfeit coins or stamps."]]},
 {k:"chapter",n:"Part 1",h:"Where does attempt begin?"},
 {k:"casecard",id:"bns-abhayanand",line:"A man sent false certificates to sit a university exam — and was caught before he wrote a word."},
 {k:"reveal",h:"Tests the courts use",hint:"Tap each",items:[
  ["Proximity","Has the person come close enough to the crime?"],
  ["Locus poenitentiae","Was there still time to change his mind? If so, it may only be preparation."],
  ["Act towards the crime","After preparation is over, any act towards the offence is an attempt (Abhayanand)."]]},
 {k:"trap",wrong:"If the crime was impossible, there is no attempt.",right:"Picking an empty pocket is still an attempt to steal (illustration to the section)."},
 {k:"reveal",h:"Punishment (s.62, old 511)",hint:"Tap",items:[
  ["General rule","Up to half the longest term for the offence, or fine, or both."],
  ["Special sections","Some attempts have their own sections, e.g. s.109 attempt to murder."]]},
 {k:"bucket",h:"Preparation or attempt?",bins:["Preparation","Attempt"],items:[
  ["Buying rat poison",0,"Getting ready."],
  ["Mixing the poison into someone's tea",1,"Act towards the crime."],
  ["Sending a false application for an exam",1,"Abhayanand."]]},
 {k:"check",q:"A pickpocket finds the pocket empty. Is it an attempt?",o:["Yes","No"],a:0,
  yes:"Correct — impossibility is no defence.",no:"Not quite. It is still an attempt to commit theft."},
 {k:"exam",h:"Write this in your exam",line:"A crime has four stages: intention, preparation, attempt and commission. Intention and preparation are generally not punishable, except in cases like waging war and dacoity. Under Section 62 of the BNS (old IPC 511), an attempt is punished with up to half the longest term for the offence, or fine, or both. In Abhayanand Mishra (1961), attempt begins when preparation is complete and the person does an act towards the offence.",tip:"Mention the proximity and locus poenitentiae tests."},
 {k:"end",h:"In one line",line:"Thinking and packing are free; trying is a crime."}
]},

/* ═════════════ UNIT II (B) — CRIMES AGAINST WOMEN AND CHILDREN ═════════════ */
b4l1:{title:"Rape and consent",cards:[
 {k:"big",e:"⚖️",h:"The law on consent",p:["This lesson is about the legal meaning of consent and the sections that protect women.","Sections 63–73 (old IPC 375–376E)."]},
 {k:"reveal",h:"Section 63: when is it rape?",hint:"Tap",items:[
  ["Without her will or consent","The two basic cases."],
  ["Consent got wrongly","By fear of death or hurt; by pretending to be her husband; when she cannot understand (unsound mind or intoxication)."],
  ["Age","When she is under 18, with or without consent."],
  ["Cannot communicate","When she is unable to communicate consent."]]},
 {k:"big",e:"✋",h:"What consent means",p:["Consent is a clear, voluntary agreement, shown by words, gestures or any communication.","Not fighting back is NOT consent."]},
 {k:"word",w:"Impersonation",say:"im-PER-son-AY-shun",parts:[["im","into"],["person","a person"]],means:"Pretending to be someone else. Consent given because a man pretends to be her husband is not valid consent.",hook:"Wearing another PERSON's identity like a mask."},
 {k:"trap",wrong:"If she did not resist physically, she consented.",right:"Section 63 says lack of physical resistance is not, by itself, consent."},
 {k:"reveal",h:"Exceptions",hint:"Tap",items:[
  ["Medical","A medical procedure or intervention is not rape."],
  ["Marriage","Sexual acts by a man with his own wife, not under 18, are not rape. The validity of this exception has been challenged in the Supreme Court."]]},
 {k:"chapter",n:"Part 1",h:"Punishment and new sections"},
 {k:"compare",h:"Key sections",cols:["Section","Rule"],rows:[
  ["64","At least 10 years, up to life, and fine"],
  ["65","Victim under 16 or under 12 — heavier"],
  ["70","Gang rape — at least 20 years"],
  ["72","No disclosure of the victim's identity"]]},
 {k:"reveal",h:"New in the BNS: Section 69",hint:"Tap",items:[
  ["Deceitful means","Sex got by deceit, or by a promise to marry with no intention of keeping it — up to 10 years."]]},
 {k:"reveal",h:"How the law changed",hint:"Tap each",items:[
  ["1983","After the Mathura case, custodial rape was added and the burden of proof shifted in some cases."],
  ["2013","After the Delhi gang rape, the Justice Verma Committee led to wider definitions and new offences."],
  ["Gurmit Singh (1996)","The victim's own reliable testimony is enough; delay in filing an FIR is understandable."]]},
 {k:"bucket",h:"Valid consent?",bins:["Valid","Not valid"],items:[
  ["Agreement given under threat of hurt",1,"Fear."],
  ["Agreement of a girl aged 17",1,"Under 18."],
  ["A clear, free 'yes' by an adult",0,"Voluntary agreement."]]},
 {k:"check",q:"Can a newspaper print a rape victim's name?",o:["No — s.72","Yes, if true"],a:0,
  yes:"Correct.",no:"Not quite. Disclosure of her identity is an offence."},
 {k:"exam",h:"Write this in your exam",line:"Section 63 of the BNS (old IPC 375) defines rape by reference to the absence of consent or will, consent obtained by fear, impersonation or incapacity, and any act with a girl under 18. Consent means an unequivocal voluntary agreement; lack of physical resistance is not consent. Section 64 prescribes at least 10 years up to life. Section 69 newly punishes sex by deceitful means or a false promise to marry, and s.72 protects the victim's identity.",tip:"Add Gurmit Singh (1996) on the victim's testimony."},
 {k:"end",h:"In one line",line:"Only a clear, free 'yes' is consent."}
]},

b4l2:{title:"Modesty, harassment, stalking",cards:[
 {k:"big",e:"🛑",h:"Protecting dignity",p:["Not every offence against a woman is rape.","Sections 74–79 cover touching, harassment, disrobing, voyeurism, stalking and insulting words."]},
 {k:"word",w:"Modesty",say:"MOD-es-tee",parts:[["modest","proper, decent"]],means:"A woman's sense of personal dignity and decency. 'Outraging modesty' means an attack on it.",hook:"Outraging modesty = an attack on her DIGNITY."},
 {k:"compare",h:"The six sections",cols:["Section","Offence"],rows:[
  ["74 (old 354)","Assault to outrage modesty"],
  ["75 (old 354A)","Sexual harassment"],
  ["76 (old 354B)","Assault with intent to disrobe"],
  ["77 (old 354C)","Voyeurism"],
  ["78 (old 354D)","Stalking"]],tip:"And 79 (old 509): insulting words or gestures."},
 {k:"word",w:"Voyeurism",say:"VOY-yer-izm",parts:[["voir","French: to see"]],means:"Watching, filming or sharing images of a woman in a private act where she would expect privacy.",hook:"VOIR = to see — secret seeing."},
 {k:"word",w:"Stalking",say:"STAW-king",parts:[["stalk","to follow secretly, like a hunter"]],means:"Following or repeatedly contacting a woman despite her clear 'no', or monitoring her internet, email or phone use.",hook:"A hunter STALKS prey — the law stops that."},
 {k:"story",e:"📱",tag:"Bengaluru",h:"Too many messages",lines:[
  "A colleague keeps messaging Divya after she clearly says 'please stop'.",
  "He waits near her bus stop and checks her online status.",
  "This is stalking under s.78 — up to 3 years for a first conviction."]},
 {k:"reveal",h:"Section 79: words and gestures",hint:"Tap",items:[
  ["Rule","A word, sound, gesture or object meant to insult a woman's modesty, or intruding on her privacy — simple imprisonment up to 3 years and fine."]]},
 {k:"check",q:"Watching a woman through a window while she changes is…",o:["Voyeurism (s.77)","Stalking (s.78)"],a:0,yes:"Correct.",no:"Not quite. Watching a private act is voyeurism."},
 {k:"trap",wrong:"Without physical contact, there is no offence.",right:"Stalking, voyeurism and insulting words (ss.77–79) need no touching at all."},
 {k:"reveal",h:"Workplace safety",hint:"Tap",items:[
  ["POSH Act, 2013","Every workplace with 10+ workers must have an Internal Committee for complaints — built on Vishaka (1997)."]]},
 {k:"bucket",h:"Which section?",bins:["s.77 Voyeurism","s.78 Stalking"],items:[
  ["Hidden camera in a hostel bathroom",0,"Capturing private acts."],
  ["Following her home every day despite 'no'",1,"Repeated following."],
  ["Sharing her private photos without consent",0,"Dissemination is covered."]]},
 {k:"check",q:"Old IPC 509 is now…",o:["Section 79","Section 74"],a:0,
  yes:"Correct.",no:"Not quite. 74 is old 354."},
 {k:"exam",h:"Write this in your exam",line:"The BNS protects women's dignity through Section 74 (assault to outrage modesty, 1–5 years), s.75 (sexual harassment), s.76 (assault with intent to disrobe), s.77 (voyeurism), s.78 (stalking, including online monitoring; up to 3 years on first conviction) and s.79 (words or gestures insulting modesty). Several of these need no physical contact.",tip:"Write old IPC numbers in brackets."},
 {k:"end",h:"In one line",line:"Touch, watch, follow or insult — each has its own section."}
]},

b4l3:{title:"Dowry death, cruelty, bigamy",cards:[
 {k:"big",e:"💍",h:"Crimes inside marriage",p:["Some of the most common criminal cases in India come from marriage.","Dowry death, cruelty and bigamy — Sections 80–87."]},
 {k:"reveal",h:"Dowry death (s.80, old 304B) — four parts",hint:"Tap",items:[
  ["1","Death by burns, bodily injury or unusual circumstances."],
  ["2","Within 7 years of marriage."],
  ["3","Soon before death, she faced cruelty or harassment."],
  ["4","By the husband or his relatives, in connection with dowry."]]},
 {k:"reveal",h:"Punishment and presumption",hint:"Tap each",items:[
  ["Punishment","At least 7 years, up to life."],
  ["Presumption","Once these facts are shown, the court presumes the husband or relative caused the dowry death (Bharatiya Sakshya Adhiniyam, s.118)."],
  ["'Soon before'","A close and live link between the cruelty and the death — not a fixed number of days (Satvir Singh, 2001)."]]},
 {k:"chapter",n:"Part 1",h:"Cruelty (s.85, old 498A)"},
 {k:"compare",h:"Two kinds of cruelty (s.86)",cols:["Kind","Example"],rows:[
  ["Conduct likely to drive her to suicide or grave injury","Constant beating, threats"],
  ["Harassment to meet unlawful demands","'Bring ₹5 lakh from your father'"]],tip:"Punishment: up to 3 years and fine."},
 {k:"casecard",id:"bns-arnesh",line:"A husband feared he would be arrested the moment a complaint was filed — and the Supreme Court set rules for the police."},
 {k:"trap",wrong:"Under s.85, police must arrest the husband at once.",right:"Arrest is not automatic. Police must have reasons, and a magistrate must check them (Arnesh Kumar, 2014)."},
 {k:"chapter",n:"Part 2",h:"Bigamy and others"},
 {k:"word",w:"Polygamy",say:"po-LIG-a-mee",parts:[["poly","many"],["gamos","Greek: marriage"]],means:"Having more than one spouse at the same time. Bigamy (two spouses) is an offence under s.82 where the second marriage is void.",hook:"POLY = many, like POLYgon."},
 {k:"reveal",h:"Section 82 (old 494)",hint:"Tap",items:[
  ["Rule","Marrying again while a husband or wife is living, where the second marriage is void — up to 7 years and fine."],
  ["Adultery","No longer an offence — struck down in Joseph Shine (2018) and left out of the BNS."]]},
 {k:"bucket",h:"Which section?",bins:["s.80 Dowry death","s.85 Cruelty"],items:[
  ["Wife dies of burns 3 years after marriage; dowry demands before death",0,"All four parts."],
  ["Wife is beaten for not bringing money, but survives",1,"Cruelty."]]},
 {k:"check",q:"Within how many years of marriage for dowry death?",o:["7","10"],a:0,
  yes:"Correct.",no:"Not quite. Seven years."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 80 of the BNS (old IPC 304B), a dowry death occurs when a woman dies by burns, injury or unusual circumstances within seven years of marriage, having been subjected soon before death to cruelty or harassment for dowry; the punishment is at least seven years up to life, and the court presumes causation. Section 85 (old 498A) punishes cruelty by husband or relatives with up to three years. Arrests are not automatic (Arnesh Kumar, 2014).",tip:"Add bigamy (s.82) if asked about marriage offences."},
 {k:"end",h:"In one line",line:"Dowry death: 7 years + cruelty for dowry; cruelty alone: s.85."}
]},

b4l4:{title:"Offences against children and the unborn",cards:[
 {k:"big",e:"🧒",h:"Protecting the weakest",p:["Children and unborn children cannot protect themselves.","Sections 88–99 punish harm to them."]},
 {k:"chapter",n:"Part 1",h:"Miscarriage (ss.88–92)"},
 {k:"word",w:"Miscarriage",say:"mis-KAR-ij",parts:[["mis","wrongly"],["carriage","carrying (the child)"]],means:"Ending a pregnancy before the child can live outside the womb. Causing it is an offence unless done lawfully.",hook:"The pregnancy is 'carried wrongly' to an early end."},
 {k:"compare",h:"With or without consent",cols:["With her consent (s.88)","Without her consent (s.89)"],rows:[
  ["Punishment","Up to 3 years (7 if quick with child)","Up to life"],
  ["Woman's own liability","She can also be liable (s.88)","She is the victim"]],tip:"Lawful termination under the MTP Act, 1971 is not an offence."},
 {k:"word",w:"Quick with child",say:"",parts:[["quick","alive, moving (old English)"]],means:"A stage of pregnancy when the mother can feel the baby move. Causing miscarriage then is punished more.",hook:"QUICK used to mean ALIVE — 'the quick and the dead'."},
 {k:"chapter",n:"Part 2",h:"Children"},
 {k:"reveal",h:"Key sections",hint:"Tap each",items:[
  ["s.93","Abandoning a child under 12 — up to 7 years."],
  ["s.94","Secretly disposing of a dead child's body to hide the birth."],
  ["s.95 (new)","Hiring or using a child to commit an offence."],
  ["s.96","Procuring a child under 18 for illicit sex."],
  ["ss.98–99","Selling or buying a child for prostitution."]]},
 {k:"word",w:"Abandonment",say:"a-BAN-don-ment",parts:[["abandon","to leave completely"]],means:"Leaving a child with the intention of giving up all care for it. Under s.93, for a child under 12.",hook:"ABANDON = leave and never come back."},
 {k:"story",e:"🎒",tag:"A gang in a city",h:"Children as tools",lines:[
  "A gang uses 12-year-olds to carry stolen phones, thinking children cannot be punished.",
  "Section 95 now punishes the adults who hire or use the children.",
  "The child is treated as a victim, not a criminal."]},
 {k:"reveal",h:"Special laws",hint:"Tap",items:[
  ["POCSO Act, 2012","Sexual offences against children, with child-friendly courts."],
  ["Juvenile Justice Act, 2015","Care, protection and trial of children."]]},
 {k:"trap",wrong:"Every termination of pregnancy is a crime.",right:"Termination in good faith to save the woman's life, or lawfully under the MTP Act, is not an offence."},
 {k:"check",q:"Which section is new in the BNS?",o:["s.95 — using a child to commit an offence","s.93 — abandonment"],a:0,
  yes:"Correct.",no:"Not quite. Abandonment was old IPC 317."},
 {k:"exam",h:"Write this in your exam",line:"Sections 88–92 of the BNS punish causing miscarriage, more severely without the woman's consent or when she is quick with child, except lawful termination under the MTP Act. Section 93 punishes abandoning a child under 12, s.94 concealment of birth, s.95 (new) hiring a child to commit an offence, s.96 procuring a child, and ss.98–99 selling or buying children for prostitution. The POCSO Act, 2012 adds special protection.",tip:"Mention s.95 as a new offence."},
 {k:"end",h:"In one line",line:"Unborn and children: protected from harm, abandonment and misuse."}
]},

/* ═════════════ UNIT III — OFFENCES AGAINST THE BODY ═════════════ */
b5l1:{title:"Culpable homicide and murder",cards:[
 {k:"big",e:"⚖️",h:"The hardest topic — made simple",p:["Every murder is culpable homicide.","But not every culpable homicide is murder.","The difference is how strong the intention and how likely death was."]},
 {k:"word",w:"Homicide",say:"HOM-i-side",parts:[["homo","human"],["-cide","killing"]],means:"The killing of a human being by another. It may be lawful (e.g. private defence) or unlawful.",hook:"HOMO = human; -CIDE = kill (like pestiCIDE)."},
 {k:"word",w:"Culpable homicide",say:"KUL-pa-bul",parts:[["culpable","blameworthy"],["homicide","killing a human"]],means:"Causing death with intention to cause death, or injury likely to cause death, or knowing the act is likely to cause death (s.100, old 299).",hook:"CULPable = CULPrit — someone to blame."},
 {k:"compare",h:"Culpable homicide vs murder",cols:["Culpable homicide (s.100)","Murder (s.101)"],rows:[
  ["Intention","To cause injury LIKELY to cause death","Injury SUFFICIENT in the ordinary course to cause death"],
  ["Knowledge","Act LIKELY to cause death","Act so dangerous it will in all probability cause death"],
  ["Degree","Probable","Most probable"]],tip:"Likely → probable. Sufficient → most probable."},
 {k:"casecard",id:"bns-govinda",line:"A young husband beat his wife with his fists. She died. Was it murder?"},
 {k:"reveal",h:"Virsa Singh (1958): the 'thirdly' test",hint:"Tap",items:[
  ["Step 1","There was a bodily injury."],
  ["Step 2","It was intended — not accidental."],
  ["Step 3","That injury was sufficient in the ordinary course of nature to cause death. If all three are proved, it is murder."]]},
 {k:"story",e:"🔪",tag:"Two cases",h:"Same knife, different minds",lines:[
  "A stabs B in the arm to scare him; B dies from infection days later.",
  "C stabs D deep in the chest.",
  "A's act may be culpable homicide; C's is murder — the chest wound is sufficient to kill."]},
 {k:"reveal",h:"The four clauses of murder (s.101)",hint:"Tap each",items:[
  ["Firstly","Intention to cause death."],
  ["Secondly","Intention to cause an injury the offender knows is likely to kill THIS person (e.g. a known weak heart)."],
  ["Thirdly","Intention to cause an injury sufficient in the ordinary course of nature to cause death."],
  ["Fourthly","An act so imminently dangerous that it will in all probability cause death, done without excuse."]]},
 {k:"check",q:"Firing into a crowded bus without aiming at anyone falls under…",o:["Fourthly — imminently dangerous act","No clause — no target"],a:0,yes:"Correct.",no:"Not quite. No specific target is needed for 'fourthly'."},
 {k:"trap",wrong:"Any killing with a weapon is murder.",right:"It depends on intention, knowledge and the injury. Without them, it may be culpable homicide, negligence, or even private defence."},
 {k:"bucket",h:"Murder or only culpable homicide?",bins:["Murder","Culpable homicide"],items:[
  ["Shooting a man in the head from close range",0,"Sufficient to cause death."],
  ["A few fist blows that unexpectedly kill",1,"Govinda."],
  ["Driving a car into a crowd on purpose",0,"Imminently dangerous act."]]},
 {k:"check",q:"In Govinda, the husband was convicted of…",o:["Culpable homicide not amounting to murder","Murder"],a:0,
  yes:"Correct.",no:"Not quite. The injuries were not 'sufficient' in the ordinary course."},
 {k:"exam",h:"Write this in your exam",line:"Culpable homicide (s.100 BNS, old IPC 299) is causing death with intention to cause death or a likely fatal injury, or with knowledge that death is likely. It becomes murder (s.101, old 300) when the intention or knowledge is of a higher degree, e.g. an injury sufficient in the ordinary course of nature to cause death. All murder is culpable homicide, not vice versa (Govinda, 1876; Virsa Singh, 1958).",tip:"Draw Melvill J's comparison table."},
 {k:"end",h:"In one line",line:"Likely to kill → culpable homicide; sufficient to kill → murder."}
]},

b5l2:{title:"Exceptions to murder and punishment",cards:[
 {k:"big",e:"🛟",h:"When murder becomes a lesser crime",p:["Section 101 has five exceptions.","If one applies, the act is culpable homicide not amounting to murder (s.105) — a lighter punishment."]},
 {k:"reveal",h:"The five exceptions",hint:"Tap each",items:[
  ["1. Grave and sudden provocation","Loss of self-control, before cooling down."],
  ["2. Private defence exceeded","Went beyond the right in good faith."],
  ["3. Public servant","Exceeded powers in good faith for public justice."],
  ["4. Sudden fight","In the heat of passion, no premeditation, no unfair advantage."],
  ["5. Consent","Victim above 18 consented to death or the risk."]]},
 {k:"word",w:"Provocation",say:"prov-o-KAY-shun",parts:[["provoke","to call forth, to anger"]],means:"An act or words that make a person lose self-control. For the exception, it must be grave and sudden.",hook:"PROVOKE = poke someone until they snap."},
 {k:"word",w:"Premeditation",say:"pree-med-i-TAY-shun",parts:[["pre","before"],["meditate","to think over"]],means:"Planning or thinking over the act beforehand. A sudden fight must be without premeditation.",hook:"PRE-MEDITATE = thinking it through BEFORE."},
 {k:"casecard",id:"bns-nanavati",line:"A naval officer heard a confession at lunch — and fired three shots hours later."},
 {k:"trap",wrong:"Any provocation reduces murder to culpable homicide.",right:"It must be grave AND sudden, and the act must happen before there is time to cool down (Nanavati)."},
 {k:"chapter",n:"Part 1",h:"Punishment"},
 {k:"compare",h:"Sections 103 and 105",cols:["s.103 Murder","s.105 Culpable homicide not murder"],rows:[
  ["Punishment","Death or life, and fine","Life, or 5–10 years (intention); up to 10 years (knowledge)"],
  ["Old IPC","302","304"]]},
 {k:"word",w:"Mob lynching",say:"LINCH-ing",parts:[["mob","a crowd"],["lynch","to kill without trial"]],means:"Murder by a group of five or more on grounds like race, caste, community, sex, language or belief. Section 103(2): death or life.",hook:"A crowd acting as judge and executioner."},
 {k:"reveal",h:"Rarest of rare",hint:"Tap",items:[
  ["Bachan Singh (1980)","Death penalty is valid but only in the 'rarest of rare' cases, after weighing aggravating and mitigating circumstances. Life imprisonment is the rule."]]},
 {k:"bucket",h:"Exception applies?",bins:["Yes","No"],items:[
  ["Killing in a sudden quarrel, no weapon brought, no unfair advantage",0,"Sudden fight."],
  ["Killing two days after an insult, with a planned weapon",1,"Time to cool down."],
  ["Exceeding private defence in good faith",0,"Exception 2."]]},
 {k:"check",q:"Why was Nanavati convicted of murder?",o:["He had time to cool down","He was a naval officer"],a:0,
  yes:"Correct.",no:"Not quite. The gap of hours defeated 'sudden' provocation."},
 {k:"exam",h:"Write this in your exam",line:"Section 101 of the BNS lists five exceptions reducing murder to culpable homicide: grave and sudden provocation, exceeding private defence, a public servant exceeding powers in good faith, sudden fight, and consent of a person above 18. Provocation must leave no time to cool (Nanavati, 1962). Murder (s.103) carries death or life; s.103(2) covers mob lynching. Death is for the rarest of rare cases (Bachan Singh, 1980).",tip:"List the five exceptions with one-line examples."},
 {k:"end",h:"In one line",line:"Five exceptions; provocation must be grave, sudden and hot."}
]},

b5l3:{title:"Negligence, suicide abetment, attempt to murder",cards:[
 {k:"big",e:"🚗",h:"Death without intention",p:["Not every death caused by a person is homicide.","Sometimes it is carelessness — Section 106 (old 304A)."]},
 {k:"compare",h:"Rash vs negligent",cols:["Rash","Negligent"],rows:[
  ["Mind","Knows the risk, goes ahead anyway","Does not take care he should"],
  ["Example","Overtaking on a blind curve","Forgetting to fix a broken railing"]],tip:"Both are covered by s.106."},
 {k:"word",w:"Rashness",say:"RASH-ness",parts:[["rash","hasty, reckless"]],means:"Acting with a known risk, hoping nothing bad will happen.",hook:"RASH = rush in without thinking of the risk."},
 {k:"reveal",h:"Section 106",hint:"Tap each",items:[
  ["106(1)","Death by a rash or negligent act — up to 5 years and fine."],
  ["Doctors","A registered doctor during a medical procedure — up to 2 years. Liability needs gross negligence (Jacob Mathew, 2005)."],
  ["106(2)","Rash driving causing death, then escaping without reporting — up to 10 years. Kept on hold after truck drivers' protests when the BNS began; check its status."]]},
 {k:"trap",wrong:"Every death in a road accident is murder.",right:"Without intention or knowledge, it is death by negligence (s.106), not murder."},
 {k:"chapter",n:"Part 1",h:"Suicide and the law"},
 {k:"reveal",h:"What the BNS says",hint:"Tap each",items:[
  ["s.107","Abetting suicide of a child or person of unsound mind — death or life."],
  ["s.108","Abetting suicide of any person — up to 10 years."],
  ["Attempt","Attempt to commit suicide is no longer a general offence. The Mental Healthcare Act, 2017 treats such persons as needing care."]]},
 {k:"chapter",n:"Part 2",h:"Attempt to murder"},
 {k:"reveal",h:"Section 109 (old 307)",hint:"Tap",items:[
  ["Rule","An act done with the intention or knowledge needed for murder, which would have been murder if death followed — up to 10 years and fine."],
  ["If hurt is caused","Up to life imprisonment."]]},
 {k:"story",e:"🎯",tag:"Tumakuru",h:"The shot that missed",lines:[
  "Ramesh fires at his neighbour to kill him, but misses.",
  "No one is hurt.",
  "He is still guilty of attempt to murder under s.109."]},
 {k:"bucket",h:"Which section?",bins:["s.106 Negligence","s.109 Attempt to murder"],items:[
  ["A speeding bus kills a pedestrian",0,"No intention to kill."],
  ["Firing at a person to kill, missing",1,"Intention of murder."],
  ["A surgeon's gross carelessness kills a patient",0,"Medical negligence."]]},
 {k:"check",q:"Maximum under s.106(1) for a non-doctor?",o:["5 years","Life"],a:0,
  yes:"Correct.",no:"Not quite. Life is not available under s.106."},
 {k:"exam",h:"Write this in your exam",line:"Section 106(1) of the BNS (old IPC 304A) punishes causing death by a rash or negligent act not amounting to culpable homicide with up to five years, and up to two years for a registered doctor during a medical procedure; doctors are liable only for gross negligence (Jacob Mathew, 2005). Section 108 punishes abetment of suicide with up to ten years. Section 109 (old 307) punishes attempt to murder with up to ten years, or life if hurt is caused.",tip:"Contrast rash and negligent acts."},
 {k:"end",h:"In one line",line:"Careless death: s.106. Trying to kill: s.109 — even if you miss."}
]},

b5l4:{title:"Hurt, grievous hurt, restraint",cards:[
 {k:"big",e:"🤕",h:"Harm that does not kill",p:["Hurt, grievous hurt, acid attack, restraint and confinement.","Sections 114–127."]},
 {k:"word",w:"Hurt",say:"",parts:[["hurt","pain or harm"]],means:"Causing bodily pain, disease or infirmity to a person (s.114, old 319).",hook:"Pain, disease or weakness — any one is enough."},
 {k:"word",w:"Grievous hurt",say:"GREE-vus",parts:[["grievous","very serious, causing grief"]],means:"A serious kind of hurt, listed in eight kinds in s.116 (old 320).",hook:"GRIEVOUS = causes GRIEF."},
 {k:"reveal",h:"The eight kinds of grievous hurt",hint:"Tap",items:[
  ["1–3","Emasculation; permanent loss of sight of either eye; permanent loss of hearing of either ear."],
  ["4–5","Loss of any limb or joint; destroying or permanently weakening its use."],
  ["6–7","Permanent disfigurement of the head or face; fracture or dislocation of a bone or tooth."],
  ["8","Endangers life, or causes severe pain or inability to do normal work for 15 days."]]},
 {k:"trap",wrong:"Under the BNS, the 'days' test for grievous hurt is 20 days.",right:"The IPC said 20 days; the BNS changed it to 15 days."},
 {k:"compare",h:"Punishments",cols:["Offence","Punishment"],rows:[
  ["Voluntarily causing hurt (s.115(2))","Up to 1 year, or fine up to ₹10,000"],
  ["Voluntarily causing grievous hurt (s.117(2))","Up to 7 years and fine"],
  ["Acid attack (s.124(1))","At least 10 years, up to life"]]},
 {k:"reveal",h:"Acid attack (s.124)",hint:"Tap",items:[
  ["Rule","Throwing acid causing permanent damage, disfigurement or burns — at least 10 years, up to life. The fine is paid to the victim for treatment."],
  ["Attempt","Throwing or attempting to throw acid — 5 to 7 years."]]},
 {k:"story",e:"🏏",tag:"A cricket match in Belagavi",h:"Hurt or grievous hurt?",lines:[
  "In a fight after a match, Kiran punches Sagar.",
  "Sagar's nose bone breaks.",
  "A fracture is grievous hurt — up to 7 years under s.117(2), not just 1 year for simple hurt."]},
 {k:"chapter",n:"Part 1",h:"Restraint and confinement"},
 {k:"compare",h:"Restraint vs confinement",cols:["Wrongful restraint (s.126)","Wrongful confinement (s.127)"],rows:[
  ["What","Stopping a person going one way they have a right to go","Keeping a person inside fixed limits, all sides blocked"],
  ["Example","Blocking a path with a car","Locking someone in a room"]]},
 {k:"bucket",h:"Hurt or grievous hurt?",bins:["Hurt","Grievous hurt"],items:[
  ["A slap causing brief pain",0,"Bodily pain."],
  ["A broken tooth",1,"Fracture or dislocation of a tooth."],
  ["Permanent scar on the face",1,"Disfigurement of the face."],
  ["Fever from a dirty injection, 3 days",0,"Disease, but not 15 days."]]},
 {k:"check",q:"Locking someone in a room is…",o:["Wrongful confinement","Wrongful restraint"],a:0,
  yes:"Correct.",no:"Not quite. All directions blocked = confinement."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 114 of the BNS, hurt is causing bodily pain, disease or infirmity. Section 116 lists eight kinds of grievous hurt, including permanent loss of sight or hearing, disfigurement of the face, fracture, and hurt causing inability to follow ordinary pursuits for 15 days (20 under the IPC). Acid attack (s.124) carries at least ten years. Wrongful restraint (s.126) blocks one direction; wrongful confinement (s.127) encloses on all sides.",tip:"List all eight kinds of grievous hurt."},
 {k:"end",h:"In one line",line:"Hurt = pain; grievous = eight serious kinds; confinement = all sides blocked."}
]},

b5l5:{title:"Kidnapping and abduction",cards:[
 {k:"big",e:"🚸",h:"Taking a person away",p:["Kidnapping protects children and their guardians.","Abduction punishes taking anyone by force or deceit.","Sections 137–146."]},
 {k:"word",w:"Kidnapping",say:"KID-nap-ing",parts:[["kid","child"],["nap","to snatch (old English 'nab')"]],means:"Taking or enticing a child (under 18) or a person of unsound mind from a lawful guardian without consent, or taking a person out of India without consent (s.137).",hook:"KID-NAP = NAB a KID."},
 {k:"word",w:"Lawful guardian",say:"GAR-dee-an",parts:[["guard","to protect"]],means:"Any person lawfully entrusted with the care or custody of a child — a parent, or someone the parent has trusted, like a school.",hook:"Whoever the law trusts to GUARD the child."},
 {k:"word",w:"Abduction",say:"ab-DUK-shun",parts:[["ab","away"],["ducere","Latin: to lead"]],means:"Making any person go from a place by force or by deceit (s.138). It is punished only when done for a purpose like murder or ransom.",hook:"AB-DUCT = to LEAD AWAY."},
 {k:"compare",h:"Kidnapping vs abduction",cols:["Kidnapping","Abduction"],rows:[
  ["Who","Child under 18 or person of unsound mind","Any person"],
  ["Means","Taking or enticing — no force needed","Force or deceit"],
  ["Consent of victim","Irrelevant","A free consent is a defence"],
  ["Offence by itself?","Yes (up to 7 years)","Only with a purpose"]]},
 {k:"trap",wrong:"Under the BNS, kidnapping of a boy is only up to age 16.",right:"The IPC said 16 for boys and 18 for girls; the BNS uses 18 for every child."},
 {k:"casecard",id:"bns-varadarajan",line:"A girl a few months short of 18 left home on her own and married. Was the man a kidnapper?"},
 {k:"reveal",h:"Aggravated forms",hint:"Tap each",items:[
  ["s.139","Kidnapping or maiming a child for begging — at least 10 years."],
  ["s.140(1)","Kidnapping or abducting in order to murder — life, or up to 10 years."],
  ["s.140(2)","Kidnapping for ransom — death or life."],
  ["s.143","Trafficking of persons."]]},
 {k:"trap",wrong:"If the child agreed to go, it is not kidnapping.",right:"The child's consent does not matter. Only the lawful guardian's consent counts."},
 {k:"word",w:"Ransom",say:"RAN-sum",parts:[["ransom","price paid to free a captive"]],means:"Money or anything demanded to release a kidnapped person.",hook:"RANSOM = the price to get someone back."},
 {k:"bucket",h:"Kidnapping or abduction?",bins:["Kidnapping","Abduction"],items:[
  ["Luring a 10-year-old away from school with sweets",0,"Child from lawful guardian."],
  ["Forcing an adult woman into a car",1,"Force, any person."],
  ["Tricking an adult into going to another city to rob him",1,"Deceit."]]},
 {k:"check",q:"In Varadarajan, was the accused guilty of kidnapping?",o:["No","Yes"],a:0,
  yes:"Correct — she left on her own; he did not 'take' her.",no:"Not quite. He played no active part in her leaving."},
 {k:"exam",h:"Write this in your exam",line:"Under Section 137 of the BNS, kidnapping from lawful guardianship is taking or enticing a child under 18 or a person of unsound mind from a lawful guardian without consent; up to seven years. Abduction (s.138) is making any person go from a place by force or deceit, punished only with a purpose. In Varadarajan (1965), a minor who left on her own was not 'taken'. Kidnapping for ransom (s.140(2)) carries death or life.",tip:"A kidnapping vs abduction table earns full marks."},
 {k:"end",h:"In one line",line:"Kidnapping = child from guardian; abduction = anyone by force or deceit."}
]}

});
})(window);
