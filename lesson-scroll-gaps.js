/* Lesson Scroll v101 — syllabus gap lessons (Stage 10): Torts u1l5, u4l5, u4l6; Family f3l3, f3l4;
   Contract k4l1. Lean beginner scrolls built from the checked notes in the path data files.
   Written in our own simple words. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ TORTS ═════════════ */
u1l5:{title:"Where tort law came from",cards:[
 {k:"big",e:"📜",h:"A law made by judges",p:["Most of tort law was never passed by a Parliament.","It grew slowly, case by case, in English courts — and India took it from there."]},
 {k:"word",w:"Delict",say:"dee-LIKT",parts:[["delictum","Latin: a fault, an offence"]],means:"The Roman law word for a civil wrong that gives a right to compensation. Still used in Scotland and many countries.",hook:"Roman 'delict' = English 'tort'."},
 {k:"chapter",n:"Part 1",h:"Two old writs"},
 {k:"word",w:"Forms of action",say:"",parts:[["forms","fixed patterns"],["action","a court case"]],means:"In old England, each kind of case needed its own writ (form). If your story did not fit a writ, you had no case.",hook:"No WRIT, no RIGHT."},
 {k:"compare",h:"Trespass vs action on the case",cols:["Writ of trespass","Action on the case"],rows:[
  ["Harm","Direct and forcible","Indirect"],
  ["Example","Hitting someone with a log","Leaving a log on the road; someone trips"],
  ["Grew into","Assault, battery, trespass","Negligence, nuisance, deceit"]]},
 {k:"word",w:"Trespass on the case",say:"",parts:[["trespass","wrong"],["on the case","on the special facts"]],means:"The flexible old action for indirect harm, framed on the facts of each case. Most modern torts grew from it.",hook:"Not one fixed box — a box shaped to the CASE."},
 {k:"reveal",h:"Key dates",hint:"Tap each",items:[
  ["1285","Statute of Westminster II — allowed new writs 'in a like case', helping the action on the case grow."],
  ["1852 and 1873–75","Common Law Procedure Act and Judicature Acts abolished the forms of action."]]},
 {k:"big",e:"🪦",h:"The forms still rule",p:["Historian F.W. Maitland wrote that we have buried the forms of action, but they still rule us from their graves.","Old categories still shape how torts are taught."]},
 {k:"chapter",n:"Part 2",h:"Tort law in India"},
 {k:"reveal",h:"How India got it",hint:"Tap each",items:[
  ["Justice, equity and good conscience","Courts in British India applied English tort rules where they suited Indian conditions."],
  ["Mostly uncodified","No single tort code; a few Acts (Fatal Accidents Act 1855, Motor Vehicles Act 1988, Consumer Protection Act 2019)."],
  ["Indian additions","Absolute liability (M.C. Mehta, 1987) and compensation for breach of fundamental rights (Rudul Sah, 1983)."]]},
 {k:"trap",wrong:"Indian tort law is a copy of English law today.",right:"It started from English law, but Indian courts changed it — e.g. absolute liability is stricter than Rylands v Fletcher."},
 {k:"check",q:"Which writ covered direct, forcible harm?",o:["Trespass","Action on the case"],a:0,
  yes:"Correct.",no:"Not quite. 'Case' was for indirect harm."},
 {k:"exam",h:"Write this in your exam",line:"Tort law grew from Roman ideas of delict and from the English writ system: the writ of trespass for direct, forcible injury, and the action on the case for indirect injury, helped by the Statute of Westminster II (1285). The forms of action were abolished in the 19th century. India adopted English tort law as justice, equity and good conscience; it remains largely uncodified, with Indian additions like absolute liability (M.C. Mehta, 1987).",tip:"A short timeline earns marks."},
 {k:"end",h:"In one line",line:"Roman delict → English writs → Indian courts' own changes."}
]},

u4l5:{title:"Abuse of legal process and family wrongs",cards:[
 {k:"big",e:"⚖️",h:"Smaller torts in Unit IV",p:["Mayhem, misusing courts, and old wrongs to family rights.","Short, but they come in exams."]},
 {k:"word",w:"Mayhem",say:"MAY-hem",parts:[["mayhem","Old French: maiming"]],means:"An old form of battery: maiming a person — destroying or disabling a limb. Today treated as aggravated battery with higher damages.",hook:"MAYHEM = MAIM-hem."},
 {k:"chapter",n:"Part 1",h:"Misusing the courts"},
 {k:"compare",h:"Three wrongs with courts",cols:["Wrong","Key point"],rows:[
  ["Malicious prosecution","Criminal case, without cause, with malice, ended in plaintiff's favour"],
  ["Malicious civil proceedings","Only if special damage, e.g. a malicious winding-up petition"],
  ["Abuse of process","Using a process for a purpose it was not meant for"]],tip:"You met malicious prosecution in u4l2."},
 {k:"word",w:"Abuse of process",say:"",parts:[["abuse","wrong use"],["process","a court procedure"]],means:"Using a court procedure, like an arrest or attachment, to get something it was not meant for — even if the case itself was genuine.",hook:"The right tool, used for the wrong job."},
 {k:"story",e:"⚓",tag:"England, 1838 (Grainger v Hill)",h:"The ship's register",lines:[
  "A lender wants a ship-owner's register, the paper he needs to sail.",
  "Before the loan is even due, he has the owner arrested through a civil process.",
  "The owner gives up the register to be freed.",
  "Held: abuse of process — the arrest was used for a collateral purpose."]},
 {k:"trap",wrong:"For abuse of process, the earlier case must end in the plaintiff's favour.",right:"That is needed for malicious prosecution, not abuse of process. The misuse itself is the wrong."},
 {k:"chapter",n:"Part 2",h:"Old wrongs to family rights"},
 {k:"word",w:"Consortium",say:"kon-SOR-shee-um",parts:[["con","together"],["sors","Latin: fate, share"]],means:"The company, care and help of a spouse. Old law let a husband sue someone who took it away by injuring or enticing his wife.",hook:"Sharing one FATE together."},
 {k:"word",w:"Per quod servitium amisit",say:"per kwod ser-VISH-ee-um a-MEE-sit",parts:[["per quod","whereby"],["servitium amisit","he lost the service"]],means:"An old action by a master or parent for loss of a servant's or child's services caused by a wrong to them.",hook:"'Whereby he lost the service.'"},
 {k:"reveal",h:"Why they are mostly history",hint:"Tap",items:[
  ["Criticism","They treated wives, children and servants almost like property."],
  ["England","Abolished most of them (1970 and 1982)."],
  ["Today","Family members get damages in their own right, e.g. under the Fatal Accidents Act and motor accident claims."]]},
 {k:"bucket",h:"Which wrong?",bins:["Abuse of process","Malicious prosecution"],items:[
  ["False criminal complaint that ends in acquittal",1,"Criminal case, ended in plaintiff's favour."],
  ["Attaching goods only to force payment of an unrelated debt",0,"Process used for a wrong purpose."]]},
 {k:"check",q:"Is mayhem a separate modern tort?",o:["No — an aggravated battery","Yes — with its own defences"],a:0,
  yes:"Correct.",no:"Not quite. It is treated as a serious battery."},
 {k:"exam",h:"Write this in your exam",line:"Mayhem is an old form of battery involving maiming, now treated as aggravated battery. Malicious civil proceedings are actionable only where they cause special damage, as with a malicious winding-up petition. Abuse of process is using a legal process for a collateral purpose (Grainger v Hill, 1838); unlike malicious prosecution, the earlier proceeding need not end in the plaintiff's favour. Old actions for loss of consortium or services are mostly historical.",tip:"Compare abuse of process with malicious prosecution."},
 {k:"end",h:"In one line",line:"Mayhem = serious battery; abuse of process = right tool, wrong purpose."}
]},

u4l6:{title:"Inducing breach, intimidation, conspiracy",cards:[
 {k:"big",e:"💼",h:"Wrongs in business",p:["Competition is lawful. But some ways of harming a rival's business are torts.","Three 'economic torts'."]},
 {k:"word",w:"Economic torts",say:"",parts:[["economic","about trade, business and money"]],means:"Torts that protect a person's trade, business or contracts from unlawful interference — inducing breach, intimidation and conspiracy.",hook:"Torts that guard your BUSINESS."},
 {k:"chapter",n:"Part 1",h:"Inducing breach of contract"},
 {k:"casecard",id:"lumley",line:"A rival theatre manager lured away an opera star who was under contract to sing elsewhere."},
 {k:"reveal",h:"What must be shown",hint:"Tap",items:[
  ["1","A valid contract between the plaintiff and a third person."],
  ["2","The defendant knew of it and intended to cause its breach."],
  ["3","The defendant persuaded or induced the breach, and the plaintiff suffered damage."]]},
 {k:"chapter",n:"Part 2",h:"Intimidation"},
 {k:"reveal",h:"The tort of intimidation",hint:"Tap",items:[
  ["Meaning","Threatening an unlawful act against a third person to make him act to the plaintiff's harm."],
  ["Rookes v Barnard (1964)","Union officials threatened an unlawful strike unless the employer dismissed Rookes. The employer did. The officials were liable."]]},
 {k:"chapter",n:"Part 3",h:"Conspiracy"},
 {k:"casecard",id:"quinn",line:"A union forced a butcher's best customer to stop buying from him."},
 {k:"word",w:"Legitimate interest",say:"le-JIT-i-mit",parts:[["legitimate","lawful, proper"]],means:"A lawful aim like protecting trade, jobs or wages. If this is the main purpose of a combination, it is not conspiracy.",hook:"Protect yourself — yes. Destroy someone — no."},
 {k:"compare",h:"Conspiracy or lawful combination?",cols:["Quinn v Leathem (1901)","Crofter (1942)"],rows:[
  ["Main purpose","To injure Leathem","To protect the local tweed trade"],
  ["Result","Liable","Not liable"]],tip:"Mogul Steamship (1892): trade competition by combination is lawful."},
 {k:"trap",wrong:"Any group that harms a rival's business commits conspiracy.",right:"Only if the main purpose is to injure, or unlawful means are used. Fair competition is not a tort."},
 {k:"bucket",h:"Which tort?",bins:["Inducing breach","Intimidation"],items:[
  ["Offering a contracted cricketer more money to quit and join you",0,"Lumley v Gye."],
  ["Threatening an unlawful strike unless a worker is sacked",1,"Rookes v Barnard."]]},
 {k:"check",q:"In Quinn v Leathem, what made it conspiracy?",o:["The main purpose was to injure Leathem","They were a union"],a:0,
  yes:"Correct.",no:"Not quite. Unions can act lawfully; the purpose decided it."},
 {k:"exam",h:"Write this in your exam",line:"Inducing breach of contract is knowingly persuading a party to break a contract with the plaintiff (Lumley v Gye, 1853). Intimidation is threatening an unlawful act against a third person to make him harm the plaintiff (Rookes v Barnard, 1964). Conspiracy is a combination of two or more whose main purpose is to injure the plaintiff, causing damage (Quinn v Leathem, 1901); protecting a legitimate interest is a defence (Crofter, 1942).",tip:"One case for each tort."},
 {k:"end",h:"In one line",line:"Lure a contract away, threaten unlawfully, or combine to injure — each a tort."}
]},

/* ═════════════ FAMILY LAW ═════════════ */
f3l3:{title:"Partition, reunion and endowments",cards:[
 {k:"big",e:"🏡",h:"When a joint family splits — and comes back",p:["A joint family can divide (partition).","Later, some members may join again (reunion).","And some property is given to God or charity (endowment)."]},
 {k:"word",w:"Severance",say:"SEV-er-ans",parts:[["sever","to cut apart"]],means:"Separation from joint family status. It happens when a coparcener clearly declares his intention to separate, and it is communicated.",hook:"SEVER the joint status first; divide the land later."},
 {k:"compare",h:"Two steps of partition",cols:["Severance of status","Division by metes and bounds"],rows:[
  ["What","Separation of status","Actual division of property"],
  ["How","A clear, communicated intention","By agreement, deed or court decree"]]},
 {k:"word",w:"Reunion",say:"ree-YOON-yun",parts:[["re","again"],["union","joining"]],means:"Members who separated by partition agreeing to live as a joint family again, with joint property.",hook:"RE-UNION = united AGAIN."},
 {k:"reveal",h:"Rules of reunion",hint:"Tap each",items:[
  ["Who","Under Mitakshara, only parties to the partition — a father, sons, brothers or paternal uncle."],
  ["How","By agreement, express or implied, with intention to reunite. Living together alone is not enough."],
  ["Effect","Joint status and joint property are restored among those who reunite."]]},
 {k:"trap",wrong:"Any relatives living in one house are 'reunited'.",right:"Reunion needs a clear agreement to reunite, between persons who were parties to the partition."},
 {k:"chapter",n:"Part 1",h:"Religious and charitable endowments"},
 {k:"word",w:"Endowment",say:"en-DOW-ment",parts:[["endow","to give a lasting gift"]],means:"Property dedicated for a religious or charitable purpose, like a temple, math, school or feeding the poor.",hook:"A lasting gift for God or for good."},
 {k:"compare",h:"Public vs private endowment",cols:["Public","Private"],rows:[
  ["Benefits","The public or a section of it","A family"],
  ["Example","A temple open to all devotees","A family deity at home"]]},
 {k:"reveal",h:"Who owns, who manages",hint:"Tap each",items:[
  ["Idol","A juristic person — the legal owner of temple property."],
  ["Shebait","Manages a deity's property."],
  ["Mahant / Mathadhipati","Head of a math, like the Udupi mutts."]]},
 {k:"word",w:"Juristic person",say:"joo-RIS-tik",parts:[["juristic","recognised by law"]],means:"Something that is not a human being but that the law treats as a person able to own property — e.g. a company or a deity.",hook:"A 'person' made by LAW."},
 {k:"reveal",h:"In Karnataka",hint:"Tap",items:[
  ["HRI&CE Act, 1997","The Karnataka Hindu Religious Institutions and Charitable Endowments Act governs notified temples (the Muzrai department)."]]},
 {k:"check",q:"Who is the legal owner of a temple's property?",o:["The deity (idol)","The priest"],a:0,
  yes:"Correct.",no:"Not quite. The priest or shebait only manages."},
 {k:"exam",h:"Write this in your exam",line:"Partition begins with severance of joint status by a clear, communicated intention, followed by division by metes and bounds. Reunion is an agreement among persons who were parties to the partition, under Mitakshara a father, sons, brothers or paternal uncle, to restore joint status. A religious or charitable endowment dedicates property to a religious or charitable purpose; it may be public or private, and the idol is a juristic person managed by a shebait or mahant.",tip:"Add the Karnataka HRI&CE Act, 1997."},
 {k:"end",h:"In one line",line:"Separate by intention; reunite by agreement; endow for God or good."}
]},

f3l4:{title:"Stridhan, gifts and wills",cards:[
 {k:"big",e:"💍",h:"A woman's own property, gifts and wills",p:["Who owns what a woman receives?","How do you give property away — now, or after death?"]},
 {k:"word",w:"Stridhan",say:"STREE-dhan",parts:[["stri","woman (Sanskrit)"],["dhan","wealth"]],means:"A woman's own property — gifts at marriage and other property she owns absolutely, which she can use and give as she likes.",hook:"STRI + DHAN = woman's wealth."},
 {k:"reveal",h:"Section 14, Hindu Succession Act",hint:"Tap each",items:[
  ["14(1)","Property possessed by a Hindu woman is held by her as full owner, not as a limited owner."],
  ["14(2)","Exception: property given by gift, will or decree that itself prescribes a restricted estate."]]},
 {k:"casecard",id:"fam-tulasamma",line:"A widow got land for life in place of maintenance. After 1956, was it fully hers?"},
 {k:"reveal",h:"Stridhan in criminal law",hint:"Tap",items:[
  ["Pratibha Rani (1985)","Husband and in-laws hold her stridhan in trust; refusing to return it is criminal breach of trust."]]},
 {k:"chapter",n:"Part 1",h:"Gifts"},
 {k:"word",w:"Gift",say:"",parts:[["gift","something given freely"]],means:"A voluntary transfer of existing property without any price, accepted by the receiver during the giver's lifetime (Transfer of Property Act, s.122).",hook:"Free, voluntary, accepted — and during life."},
 {k:"compare",h:"Donor and donee",cols:["Donor","Donee"],rows:[
  ["Who","The one who gives","The one who receives"],
  ["Must","Give freely, without price","Accept during the donor's life"]]},
 {k:"reveal",h:"How to make a gift",hint:"Tap each",items:[
  ["Immovable property","Registered deed, signed by the donor, attested by two witnesses (s.123)."],
  ["Movable property","Registered deed, or delivery."],
  ["Joint family property","A karta may gift a small reasonable part, e.g. to a daughter at marriage."]]},
 {k:"chapter",n:"Part 2",h:"Wills"},
 {k:"word",w:"Testator",say:"tes-TAY-ter",parts:[["testari","Latin: to bear witness, make a will"]],means:"The person who makes a will. A woman who makes a will was once called a testatrix.",hook:"TESTator leaves a TESTament."},
 {k:"reveal",h:"Rules for a Hindu will",hint:"Tap each",items:[
  ["HSA s.30","A Hindu may will any property, even his undivided share in coparcenary property."],
  ["Capacity","Sound mind and not a minor."],
  ["ISA s.63","Signed by the testator and attested by two or more witnesses."],
  ["Change","Can be revoked or changed any time before death; a small change is a codicil."]]},
 {k:"trap",wrong:"Property given at a daughter's wedding belongs to her in-laws.",right:"It is her stridhan — her absolute property."},
 {k:"check",q:"How many witnesses must attest a will?",o:["Two or more","None"],a:0,
  yes:"Correct.",no:"Not quite. Section 63 of the Indian Succession Act needs at least two."},
 {k:"exam",h:"Write this in your exam",line:"Stridhan is a woman's absolute property; under s.14(1) of the Hindu Succession Act, property she possesses is held as full owner, and property received in lieu of maintenance is absolute (Tulasamma, 1977). Gifts follow ss.122–123 of the Transfer of Property Act: a gift of immovable property needs a registered, attested deed and acceptance during the donor's life. Under s.30 HSA, a Hindu may will any property; the will needs two attesting witnesses.",tip:"Add Pratibha Rani (1985) for stridhan."},
 {k:"end",h:"In one line",line:"Stridhan is hers; gifts need deed and acceptance; wills need two witnesses."}
]},

/* ═════════════ CONTRACT ═════════════ */
k4l1:{title:"Specific relief: the basics",cards:[
 {k:"big",e:"🏠",h:"When money is not enough",p:["You agreed to buy a house. The seller backs out.","Money damages may not help — you want THAT house. Specific relief makes the promise happen."]},
 {k:"word",w:"Specific performance",say:"",parts:[["specific","the exact thing"],["performance","doing what was promised"]],means:"A court order directing a party to do exactly what the contract promised, instead of paying damages.",hook:"Not 'pay for it' — 'DO it'."},
 {k:"reveal",h:"The 2018 change",hint:"Tap each",items:[
  ["Before 2018","Specific performance was discretionary."],
  ["After 2018","It is the normal rule (s.10), subject to ss.11(2), 14 and 16."]]},
 {k:"word",w:"Readiness and willingness",say:"",parts:[["ready","able to perform"],["willing","wanting to perform"]],means:"The plaintiff must prove he has always been ready (able, e.g. has the money) and willing to do his part (s.16(c)).",hook:"Come to court with CLEAN, READY hands."},
 {k:"chapter",n:"Part 1",h:"When it is refused (s.14)"},
 {k:"reveal",h:"Contracts not specifically enforced",hint:"Tap each",items:[
  ["Substituted performance","The plaintiff already got it done by someone else (s.20)."],
  ["Continuous duty","The court cannot supervise it day to day."],
  ["Personal skill","E.g. a famous artist's painting or a singer's concert."],
  ["Determinable","The contract can be ended at will anyway."]]},
 {k:"word",w:"Substituted performance",say:"",parts:[["substitute","put in place of"]],means:"When one party fails, the other gets the work done by a third person and recovers the cost from the party in breach (s.20, added in 2018).",hook:"Get it done by SOMEONE ELSE — and send them the bill."},
 {k:"chapter",n:"Part 2",h:"Other reliefs"},
 {k:"compare",h:"Reliefs under the Act",cols:["Relief","Sections"],rows:[
  ["Recovery of possession","5–8"],
  ["Rectification, rescission, cancellation","26–33"],
  ["Declaration","34"],
  ["Injunctions","36–42"]]},
 {k:"compare",h:"Temporary vs perpetual injunction",cols:["Temporary","Perpetual"],rows:[
  ["When","During the case","In the final decree"],
  ["Law","Code of Civil Procedure (Order 39)","Specific Relief Act, s.38"]]},
 {k:"trap",wrong:"Specific relief is still entirely at the judge's discretion.",right:"Since 2018, specific performance is the rule unless a statutory bar applies."},
 {k:"check",q:"A singer refuses to perform at your wedding as agreed. Can the court force her to sing?",o:["No — personal skill (s.14)","Yes — specific performance"],a:0,
  yes:"Correct — sue for damages instead.",no:"Not quite. Contracts of personal skill are not specifically enforced."},
 {k:"exam",h:"Write this in your exam",line:"Specific relief compels performance of the actual obligation instead of awarding damages. After the 2018 amendment, specific performance is the rule under s.10 of the Specific Relief Act, 1963, subject to ss.11(2), 14 and 16; the plaintiff must prove readiness and willingness. Section 14 bars it where substituted performance was obtained, continuous supervision is needed, or personal skill is involved. Other reliefs include possession, declarations and injunctions.",tip:"For the full unit, use the Contract–I guide, Unit V."},
 {k:"end",h:"In one line",line:"Since 2018: do what you promised — unless a bar applies."}
]}

});
})(window);
