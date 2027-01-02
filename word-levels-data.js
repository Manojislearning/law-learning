/* Word Levels v106 — legal words grouped into short levels (8 words each), minimal per screen.
   Fields: w word, e emoji, m short meaning (≤10 words), parts (word parts), hook (memory trick),
   opp (opposite), pair (a similar word and the difference), ex (short example), fact (one short fact).
   Stage 1: the basic "describing words" that definitions and Bare Acts keep using.
   Stage 2 (v107): 10 themed levels — civil case, remedies, proof, police to prison, guilty mind, contract,
   torts, writs and Constitution, family and inheritance, exam command words. Our own words. */
(function(root){
"use strict";
root.LAW_WORD_LEVELS=[
{id:"b1",title:"Allowed or not",e:"⚖️",basic:true,words:[
 {w:"Lawful",e:"✅",m:"Allowed by law.",parts:"law + -ful (full of)",hook:"Full of law = fine by law.",opp:"Unlawful",pair:"Legal — about law in general; lawful — permitted by it.",ex:"A lawful strike."},
 {w:"Unlawful",e:"🚫",m:"Not allowed by law.",parts:"un- (not) + lawful",hook:"UN-lawful = UN-allowed.",opp:"Lawful",pair:"Illegal — very close; unlawful can also mean a civil wrong.",ex:"Unlawful assembly (BNS s.189).",fact:"An 'unlawful assembly' needs five or more persons."},
 {w:"Legal",e:"📘",m:"About law, or allowed by law.",parts:"Latin lex, legis = law",hook:"LEGal has LEX inside — the law.",opp:"Illegal",pair:"Legitimate — accepted as proper, not only legal.",ex:"Legal advice."},
 {w:"Illegal",e:"⛔",m:"Against the law.",parts:"il- (not) + legal",hook:"ILL + legal = sick in law's eyes.",opp:"Legal",pair:"Void — has no effect; illegal — forbidden.",ex:"An illegal contract cannot be enforced."},
 {w:"Valid",e:"🟢",m:"Has full legal force.",parts:"Latin validus = strong",hook:"VALID = strong enough to stand in court.",opp:"Invalid",pair:"Binding — valid and must be obeyed by the parties.",ex:"A valid contract."},
 {w:"Invalid",e:"🔴",m:"Has no legal force.",parts:"in- (not) + valid",hook:"IN-valid = not strong.",opp:"Valid",pair:"Voidable — valid until someone cancels it.",ex:"An invalid will."},
 {w:"Void",e:"🕳️",m:"Empty; no legal effect at all.",parts:"Latin vacuus = empty",hook:"A void is an empty hole — nothing inside.",opp:"Valid",pair:"Voidable — valid now, can be cancelled later.",ex:"A minor's agreement is void.",fact:"Contract Act s.2(g): an agreement not enforceable by law is void."},
 {w:"Voidable",e:"🔁",m:"Valid until one party cancels it.",parts:"void + -able (can be)",hook:"VOID-ABLE = ABLE to be made void.",opp:"Void",pair:"Void — dead from the start; voidable — alive till cancelled.",ex:"A contract made under coercion is voidable.",fact:"Contract Act s.2(i) defines a voidable contract."}
]},
{id:"b2",title:"People in a case",e:"👥",basic:true,words:[
 {w:"Party",e:"🙋",m:"A person directly involved in a case or contract.",parts:"Latin pars = part",hook:"A PARTy takes PART in the case.",pair:"Third party — outside the contract or case.",ex:"Both parties signed."},
 {w:"Plaintiff",e:"📣",m:"The person who files a civil suit.",parts:"Old French plaintif = complaining",hook:"PLAINTiff COMPLAINS — plaint = complaint.",opp:"Defendant",pair:"Petitioner — files a petition, e.g. a writ.",ex:"The plaintiff claims damages.",fact:"A civil suit starts with a plaint (CPC s.26)."},
 {w:"Defendant",e:"🛡️",m:"The person sued in a civil case.",parts:"Latin defendere = to ward off",hook:"DEFENDant DEFENDS against the claim.",opp:"Plaintiff",pair:"Accused — in a criminal case.",ex:"The defendant denied the debt."},
 {w:"Petitioner",e:"📝",m:"The person who files a petition.",parts:"Latin petere = to seek",hook:"PETITIONer SEEKS something from the court.",opp:"Respondent",pair:"Appellant — files an appeal.",ex:"The petitioner filed a writ."},
 {w:"Respondent",e:"↩️",m:"The person who answers a petition or appeal.",parts:"Latin respondere = to answer",hook:"RESPONDent RESPONDS.",opp:"Petitioner",ex:"Notice issued to the respondent."},
 {w:"Accused",e:"👤",m:"A person charged with a crime.",parts:"Latin accusare = to call to account",hook:"Accused = ACCUSATION made against him.",pair:"Convict — proved guilty.",ex:"The accused was granted bail.",fact:"An accused is presumed innocent until proved guilty."},
 {w:"Witness",e:"👀",m:"A person who tells the court what they know.",parts:"Old English witan = to know",hook:"WIT-ness — the one who KNOWS.",ex:"The witness identified the accused.",fact:"Everyone can testify unless unable to understand questions (BSA s.124)."},
 {w:"Advocate",e:"🧑‍⚖️",m:"A lawyer who argues a case in court.",parts:"Latin advocare = to call to one's aid",hook:"ADVOCATE = called to help you.",pair:"Attorney — acts for someone under authority.",ex:"The advocate argued for bail.",fact:"Advocates are enrolled under the Advocates Act, 1961."}
]},
{id:"b3",title:"Rights, duties, blame",e:"🧭",basic:true,words:[
 {w:"Right",e:"🗝️",m:"What the law lets you claim.",hook:"A right is a key the law gives you.",opp:"Duty",pair:"Privilege — a freedom, not a claim against others.",ex:"The right to equality.",fact:"Every right has a matching duty on someone else (Hohfeld)."},
 {w:"Duty",e:"📋",m:"What the law requires you to do.",parts:"Old French deu = owed",hook:"DUTY = what is DUE from you.",opp:"Right",ex:"A duty of care."},
 {w:"Liable",e:"💸",m:"Legally responsible; must pay or answer.",parts:"French lier = to bind",hook:"LIABLE = tied (bound) to pay.",pair:"Guilty — used in crime; liable — in civil law.",ex:"The company is liable."},
 {w:"Liability",e:"🧾",m:"Legal responsibility for something.",parts:"liable + -ity",hook:"The bill the law hands you.",pair:"Strict liability — without proof of fault.",ex:"Vicarious liability."},
 {w:"Fault",e:"❌",m:"Blame for a wrong.",parts:"Latin fallere = to fail",hook:"FAULT = you FAILED to act right.",pair:"No-fault — liability without blame.",ex:"Accident without fault."},
 {w:"Intention",e:"🎯",m:"Aiming to bring about a result.",parts:"Latin intendere = to stretch towards",hook:"INTENTion = aiming like an arrow.",opp:"Accident",pair:"Motive — the reason behind the intention.",ex:"Intention to kill.",fact:"In crime, motive is usually irrelevant; intention matters."},
 {w:"Reasonable",e:"🤔",m:"Fair and sensible in the situation.",parts:"reason + -able",hook:"What a sensible person would do.",opp:"Arbitrary",ex:"Reasonable restrictions (Art 19).",fact:"The 'reasonable man' is tort law's standard of care."},
 {w:"Breach",e:"💥",m:"Breaking a rule, duty or promise.",parts:"Old English brecan = to break",hook:"BREACH sounds like BREAK-ch.",pair:"Breech — the back part of a gun barrel (different word).",ex:"Breach of contract."}
]},
{id:"b4",title:"Saying and agreeing",e:"🤝",basic:true,words:[
 {w:"Consent",e:"👍",m:"Free agreement to something.",parts:"Latin con (together) + sentire (feel)",hook:"CON-SENT = feeling the same together.",opp:"Refusal",ex:"Consent to surgery.",fact:"Consent given under fear or mistake is not consent (BNS s.28)."},
 {w:"Comply",e:"✔️",m:"Obey a rule or order.",parts:"Latin complere = to fill up",hook:"COMPLY = fill the order completely.",opp:"Violate",ex:"Comply with the court order."},
 {w:"Waive",e:"👋",m:"Give up a right on purpose.",hook:"WAVE goodbye to your right.",pair:"Wave — move your hand (different word).",ex:"He waived notice.",fact:"Fundamental rights cannot be waived (Basheshar Nath, 1959)."},
 {w:"Admit",e:"🙋‍♂️",m:"Accept that something is true.",parts:"Latin ad (to) + mittere (send, let in)",hook:"ADMIT = let the fact IN.",opp:"Deny",pair:"Confess — admit guilt of a crime.",ex:"He admitted the signature."},
 {w:"Deny",e:"🙅",m:"Say something is not true.",hook:"DENY = say NO.",opp:"Admit",ex:"The defendant denied the claim."},
 {w:"Allege",e:"☝️",m:"Claim something is true, without proof yet.",parts:"Latin allegare = to put forward",hook:"ALLEGE = ALL EDGE — on the edge, not proved.",pair:"Prove — show it is true.",ex:"The police allege theft.",fact:"An allegation is not evidence."},
 {w:"Claim",e:"🙌",m:"Demand something as your right.",parts:"Latin clamare = to shout",hook:"CLAIM = CLAMOUR for what is yours.",ex:"A claim for compensation."},
 {w:"Promise",e:"🤞",m:"An accepted proposal — a commitment.",parts:"Latin promittere = to send forward",hook:"Send your word forward.",pair:"Proposal — the offer before acceptance.",ex:"A promise to pay.",fact:"Contract Act s.2(b): an accepted proposal becomes a promise."}
]},
{id:"b5",title:"Court basics",e:"🏛️",basic:true,words:[
 {w:"Court",e:"🏛️",m:"A place where judges decide disputes.",parts:"Latin cohors = enclosed yard",hook:"A fenced yard where justice is done.",ex:"The High Court of Karnataka."},
 {w:"Suit",e:"📂",m:"A civil case filed in court.",parts:"Old French suite = following",hook:"You FOLLOW your claim through a SUIT.",pair:"Case — any matter before a court.",ex:"A suit for recovery of money."},
 {w:"Petition",e:"🗒️",m:"A written request to a court.",parts:"Latin petere = to seek",hook:"PETITION = SEEKING help.",pair:"Plaint — starts a civil suit.",ex:"A writ petition under Article 226."},
 {w:"Hearing",e:"👂",m:"When the court listens to both sides.",hook:"The court is all EARS.",ex:"The next hearing is on Monday.",fact:"'Hear the other side' is a rule of natural justice."},
 {w:"Judgment",e:"🧠",m:"The judge's reasons for a decision.",parts:"judge + -ment",hook:"JUDGMENT = the judge's thinking on paper.",pair:"Decree — the formal result in a civil suit.",ex:"The judgment ran to 80 pages.",fact:"CPC s.2(9) defines judgment."},
 {w:"Decree",e:"📜",m:"Formal result of a civil suit.",parts:"Latin decernere = to decide",hook:"DECREE = the final DECISION.",pair:"Order — a decision that is not a decree.",ex:"A decree for possession.",fact:"CPC s.2(2) defines decree."},
 {w:"Order",e:"🧷",m:"Any court decision that is not a decree.",hook:"An order keeps the case in ORDER.",pair:"Decree — decides the rights in the suit.",ex:"An order granting adjournment.",fact:"CPC s.2(14) defines order."},
 {w:"Appeal",e:"⬆️",m:"Asking a higher court to change a decision.",parts:"Latin appellare = to call upon",hook:"APPEAL = call UP to a higher court.",pair:"Review — the same court looks again.",ex:"An appeal to the High Court."}
]},
{id:"b6",title:"Time words",e:"⏳",basic:true,words:[
 {w:"Prior",e:"⏮️",m:"Earlier; before.",parts:"Latin prior = former",hook:"PRIOR = before, like PRIORity first.",opp:"Subsequent",ex:"Prior notice."},
 {w:"Subsequent",e:"⏭️",m:"Later; coming after.",parts:"Latin sub (under) + sequi (follow)",hook:"SUB-SEQUENT = in the SEQUENCE after.",opp:"Prior",ex:"A subsequent sale."},
 {w:"Pending",e:"⏸️",m:"Not yet decided.",parts:"Latin pendere = to hang",hook:"PENDING = left HANGING.",opp:"Disposed of",ex:"The case is pending.",fact:"Crores of cases are pending in Indian courts."},
 {w:"Interim",e:"⏱️",m:"For the time being, until the final decision.",parts:"Latin interim = meanwhile",hook:"INTERIM = IN the meanTIME.",opp:"Final",ex:"Interim bail."},
 {w:"Final",e:"🏁",m:"Last; ends the matter.",opp:"Interim",ex:"A final decree."},
 {w:"Forthwith",e:"⚡",m:"At once; without delay.",hook:"FORTH WITH it — go now!",pair:"As soon as possible — a little softer.",ex:"Release the detenu forthwith."},
 {w:"Ab initio",e:"🔙",m:"From the very beginning.",parts:"Latin ab (from) + initium (beginning)",hook:"INITIO sounds like INITIAL — from the start.",ex:"The agreement is void ab initio.",fact:"A minor's agreement is void ab initio (Mohori Bibee, 1903)."},
 {w:"Hereinafter",e:"👇",m:"Later in this document.",parts:"here + in + after",hook:"HERE, IN this document, AFTER this.",ex:"(hereinafter 'the Seller')."}
]},
{id:"b7",title:"Words in Bare Acts",e:"🔗",basic:true,words:[
 {w:"Shall",e:"❗",m:"Must — usually a duty.",pair:"May — usually a choice.",opp:"May",hook:"SHALL = SHould ALways.",ex:"The police shall inform the grounds.",fact:"Courts sometimes read 'shall' as 'may' — it depends on the purpose."},
 {w:"May",e:"🤷",m:"Can — usually a choice.",opp:"Shall",hook:"MAY = MAYbe, your choice.",ex:"The court may grant bail."},
 {w:"Notwithstanding",e:"🚀",m:"In spite of; this rule wins.",parts:"not + withstanding (stopping)",hook:"Nothing can WITHSTAND it — it overrides.",ex:"Notwithstanding anything in the CPC…",fact:"Called a non obstante clause."},
 {w:"Provided that",e:"✂️",m:"Starts an exception to the main rule.",hook:"'Provided that' = BUT…",pair:"Explanation — clears up meaning, no exception.",ex:"Provided that no fee shall be charged…",fact:"The part after it is called a proviso."},
 {w:"Subject to",e:"🔒",m:"Depends on; limited by.",hook:"SUBJECT TO = under the control of.",ex:"Subject to public order, morality and health."},
 {w:"Deemed",e:"🎭",m:"Treated as true by law, even if not.",parts:"Old English deman = to judge",hook:"DEEMED = law DECLARES it so.",ex:"Deemed to be a public servant.",fact:"It creates a legal fiction."},
 {w:"Whereas",e:"📌",m:"Considering that — starts background reasons.",hook:"WHEREAS = because of these facts…",ex:"Whereas the parties wish to settle…",fact:"These opening lines are called recitals."},
 {w:"Thereof",e:"↪️",m:"Of that thing just mentioned.",parts:"there + of",hook:"THERE-OF = OF THAT.",ex:"The land and the income thereof."}
]},
{id:"b8",title:"Proof words",e:"🔍",basic:true,words:[
 {w:"Prove",e:"✅",m:"Show something is true by evidence.",parts:"Latin probare = to test",hook:"PROVE = PROBE and test it.",opp:"Disprove",ex:"Prove the debt."},
 {w:"Evidence",e:"🧾",m:"What is used to prove a fact.",parts:"Latin evidens = clear, visible",hook:"EVIDENt — makes the fact clear.",pair:"Proof — the result of evidence.",ex:"Documentary evidence.",fact:"Now governed by the Bharatiya Sakshya Adhiniyam, 2023."},
 {w:"Burden",e:"🎒",m:"Duty to prove something.",hook:"A BURDEN is a bag you must carry.",ex:"The burden of proof is on the prosecution.",fact:"Whoever asserts a fact must prove it (BSA s.104)."},
 {w:"Presume",e:"💭",m:"Take as true until shown otherwise.",parts:"Latin praesumere = to take beforehand",hook:"PRE-SUME = assume BEFORE proof.",pair:"Assume — without legal backing.",ex:"Presumed innocent.",fact:"Laws use 'may presume', 'shall presume' and 'conclusive proof'."},
 {w:"Rebut",e:"🏓",m:"Disprove with contrary evidence.",parts:"Old French rebouter = to push back",hook:"REBUT = push it BACK.",pair:"Refute — prove wrong; rebut — answer with evidence.",ex:"Rebut the presumption."},
 {w:"Corroborate",e:"🤝",m:"Support with more evidence.",parts:"Latin corroborare = to strengthen",hook:"CORROBORATE = make it ROBUST.",ex:"Medical evidence corroborates the witness.",fact:"An accomplice's evidence usually needs corroboration."},
 {w:"Admissible",e:"🚪",m:"Allowed to be used as evidence.",parts:"admit + -ible",hook:"ADMISSIBLE = can be ADMITTED through the door.",opp:"Inadmissible",pair:"Relevant — connected to the facts.",ex:"The letter is admissible.",fact:"A confession to the police is not admissible (BSA s.23)."},
 {w:"Relevant",e:"🔗",m:"Connected to the facts in issue.",parts:"Latin relevare = to lift up",hook:"RELEVANT = lifts up the facts that matter.",opp:"Irrelevant",ex:"A relevant fact."}
]},
{id:"t1",title:"Starting a civil case",e:"📂",words:[
 {w:"Jurisdiction",e:"🗺️",m:"A court's power to hear a case.",parts:"Latin juris (law) + dictio (saying)",hook:"JURIS-DICTION = where the court's word runs.",pair:"Power vs place: territorial, pecuniary, subject-matter.",ex:"No jurisdiction over land in another State.",fact:"A decree without jurisdiction is a nullity (Kiran Singh, 1954)."},
 {w:"Plaint",e:"📄",m:"The written complaint that starts a civil suit.",parts:"Old French plainte = complaint",hook:"PLAINT = comPLAINT.",pair:"Petition — starts writs and other matters.",ex:"The plaint was filed with court fee.",fact:"CPC Order VII deals with the plaint."},
 {w:"Summons",e:"📨",m:"A court order to appear.",parts:"Latin summonere = to remind secretly",hook:"The court SUMMONS you like a call.",pair:"Warrant — an order to arrest.",ex:"Summons was served on the defendant.",fact:"Plural is 'summonses', not 'summons'."},
 {w:"Written statement",e:"🖊️",m:"The defendant's written reply to the plaint.",hook:"The defendant WRITES his side.",opp:"Plaint",ex:"The written statement denied the loan.",fact:"Due within 30 days; at most 90 (CPC Order VIII)."},
 {w:"Issues",e:"❓",m:"Disputed points the court must decide.",parts:"Old French issue = way out",hook:"ISSUES = the questions to answer.",ex:"Issue 1: Was the loan repaid?",fact:"Framed under CPC Order XIV."},
 {w:"Adjournment",e:"📅",m:"Putting off a hearing to a later date.",parts:"Old French ajorner = to fix a day",hook:"AD-JOURN = to another JOUR (day).",ex:"Adjourned to next month.",fact:"A party gets at most three adjournments (CPC Order XVII)."},
 {w:"Ex parte",e:"🚪",m:"With only one side present.",parts:"Latin ex (from) + parte (party)",hook:"EX PARTE = from ONE PARTY only.",opp:"Inter partes",ex:"An ex parte decree.",fact:"Can be set aside on good cause (CPC Order IX Rule 13)."},
 {w:"Execution",e:"⚙️",m:"Enforcing a decree.",parts:"Latin exsequi = to follow out",hook:"EXECUTE = carry the decree OUT.",ex:"Execution by attachment of property.",fact:"CPC Order XXI, on execution, is its longest Order."}
]},
{id:"t2",title:"Remedies",e:"🩹",words:[
 {w:"Damages",e:"💰",m:"Money paid for a loss caused by a wrong.",parts:"Latin damnum = loss",hook:"Damage done → damages paid.",pair:"Damage — the harm; damages — the money.",ex:"Damages for breach of contract.",fact:"Nominal damages mark a right was broken, even without loss."},
 {w:"Compensation",e:"⚖️",m:"Payment that makes up for loss.",parts:"Latin compensare = to weigh together",hook:"Balancing the scales again.",ex:"Compensation under s.73 Contract Act.",fact:"Contract Act s.73: compensation for loss naturally arising from breach."},
 {w:"Injunction",e:"✋",m:"A court order to do or stop something.",parts:"Latin injungere = to join on, order",hook:"An INJUNCTION says 'stop!' or 'do!'.",pair:"Stay — pauses a case or order.",ex:"An injunction against building.",fact:"Temporary: CPC Order XXXIX; perpetual: SRA s.38."},
 {w:"Restitution",e:"🔄",m:"Giving back what was wrongly received.",parts:"Latin restituere = to restore",hook:"RESTITUTION = REST-ore it.",ex:"Restitution of the advance.",fact:"Contract Act s.65: benefit under a void agreement must be returned."},
 {w:"Specific performance",e:"🎯",m:"An order to do exactly what was promised.",hook:"Not money — the real thing.",pair:"Damages — money instead of performance.",ex:"Specific performance of a sale of land.",fact:"Since 2018 it is the normal rule (SRA s.10)."},
 {w:"Declaration",e:"📢",m:"A court statement of someone's legal rights.",parts:"Latin declarare = to make clear",hook:"The court DECLARES who is right.",ex:"A declaration of title.",fact:"Specific Relief Act s.34."},
 {w:"Costs",e:"🧾",m:"Litigation expenses the court orders paid.",hook:"The loser usually pays the COSTS.",ex:"Suit dismissed with costs.",fact:"CPC s.35: costs follow the event."},
 {w:"Stay",e:"⏸️",m:"An order pausing a case or order.",hook:"STAY — stop right there for now.",pair:"Injunction — orders a person, not the case.",ex:"Stay of execution.",fact:"CPC s.10 stays a later suit on the same matter."}
]},
{id:"t3",title:"Witnesses and proof",e:"🗣️",words:[
 {w:"Testimony",e:"🎙️",m:"What a witness says in court.",parts:"Latin testis = witness",hook:"TESTimony from a TESTis (witness).",pair:"Affidavit — written and sworn.",ex:"Her testimony was consistent."},
 {w:"Affidavit",e:"✍️",m:"A written statement sworn to be true.",parts:"Latin affidavit = he has pledged faith",hook:"AFFIDAVIT — 'I swear with FIDelity'.",pair:"Testimony — spoken in court.",ex:"An affidavit of assets.",fact:"A false affidavit can be punished as false evidence."},
 {w:"Examination-in-chief",e:"🙋",m:"Questions by the side that called the witness.",hook:"Your CHIEF (own) lawyer asks first.",opp:"Cross-examination",ex:"In examination-in-chief, the witness narrated events.",fact:"Leading questions are generally not allowed here."},
 {w:"Cross-examination",e:"⚔️",m:"Questions by the opposite side.",parts:"cross (against) + examination",hook:"The other side CROSSES swords with the witness.",opp:"Examination-in-chief",ex:"Cross-examination exposed the lie.",fact:"Leading questions are allowed here."},
 {w:"Hearsay",e:"👂",m:"What someone heard from another person.",hook:"HEAR + SAY — 'he told me that…'",pair:"Direct evidence — seen or heard oneself.",ex:"Hearsay about the quarrel.",fact:"Oral evidence must be direct; hearsay is generally excluded."},
 {w:"Confession",e:"🗝️",m:"An accused admitting guilt.",parts:"Latin confiteri = to acknowledge",hook:"CONFESS = admit you did it.",pair:"Admission — any statement against oneself.",ex:"A confession before a magistrate.",fact:"A confession to the police cannot be proved against the accused."},
 {w:"Circumstantial evidence",e:"🧩",m:"Facts that point to guilt indirectly.",hook:"Puzzle pieces around the crime.",opp:"Direct evidence",ex:"Last seen together, then the death.",fact:"The chain must be complete (Sharad Birdhichand Sarda, 1984)."},
 {w:"Alibi",e:"📍",m:"Proof the accused was elsewhere.",parts:"Latin alibi = elsewhere",hook:"ALIBI = 'I was ELSEWHERE'.",ex:"His alibi: he was in Mysuru.",fact:"The accused must prove the alibi."}
]},
{id:"t4",title:"Police to prison",e:"🚓",words:[
 {w:"Offence",e:"🚨",m:"An act punishable by law.",parts:"Latin offendere = to strike against",hook:"It OFFENDS the law.",pair:"Tort — a civil wrong.",ex:"Theft is an offence."},
 {w:"FIR",e:"📝",m:"First Information Report of a cognizable offence.",hook:"F-I-R = the FIRst information.",ex:"An FIR was registered.",fact:"A 'zero FIR' can be filed at any police station (BNSS s.173)."},
 {w:"Cognizable",e:"🚔",m:"Police can arrest without a warrant.",parts:"Latin cognoscere = to take notice",hook:"Police can take NOTICE on their own.",opp:"Non-cognizable",ex:"Murder is cognizable."},
 {w:"Bail",e:"🔓",m:"Release from custody till trial, on conditions.",parts:"Old French baillier = to hand over",hook:"BAIL out of jail.",opp:"Custody",ex:"Bail on a personal bond.",fact:"'Bail is the rule, jail the exception' (Balchand, 1977)."},
 {w:"Charge sheet",e:"🗂️",m:"Police report sent to court after investigation.",hook:"The SHEET of CHARGES for trial.",pair:"Charge — framed later by the court.",ex:"The charge sheet named three accused.",fact:"Also called the final report."},
 {w:"Acquittal",e:"🕊️",m:"Court decides the accused is not guilty.",parts:"Old French acquiter = to set free",hook:"ACQUIT = QUIT the case, free.",opp:"Conviction",ex:"Acquittal for lack of evidence."},
 {w:"Conviction",e:"⛓️",m:"Court decides the accused is guilty.",parts:"Latin convincere = to prove wrong",hook:"CONVICT = proved guilty.",opp:"Acquittal",pair:"Conviction — also means a firm belief.",ex:"Conviction under s.303 BNS."},
 {w:"Sentence",e:"⚖️",m:"Punishment given after conviction.",parts:"Latin sententia = opinion",hook:"The court's final SENTENCE on you.",ex:"A sentence of five years.",fact:"Death only in the rarest of rare cases (Bachan Singh, 1980)."}
]},
{id:"t5",title:"The guilty mind",e:"🧠",words:[
 {w:"Mens rea",e:"💭",m:"A guilty mind.",parts:"Latin mens (mind) + rea (guilty)",hook:"MENS = MIND (like mental).",pair:"Actus reus — the guilty act.",ex:"No mens rea, no crime.",fact:"From the maxim actus non facit reum nisi mens sit rea."},
 {w:"Actus reus",e:"🏃",m:"The guilty act.",parts:"Latin actus (act) + reus (guilty)",hook:"ACTUS = ACT.",pair:"Mens rea — the guilty mind.",ex:"Taking the phone was the actus reus."},
 {w:"Motive",e:"🔥",m:"The reason behind an act.",parts:"Latin motivus = moving",hook:"What MOVES a person to act.",pair:"Intention — aim to cause the result.",ex:"Revenge was the motive.",fact:"Motive matters most when evidence is only circumstantial."},
 {w:"Abetment",e:"🗣️",m:"Encouraging or helping a crime.",parts:"Old French abeter = to bait",hook:"ABET = BET on someone doing wrong.",ex:"Abetment of suicide.",fact:"BNS s.45: instigation, conspiracy or intentional aid."},
 {w:"Conspiracy",e:"🤫",m:"Agreement of two or more to commit a crime.",parts:"Latin con (together) + spirare (breathe)",hook:"CON-SPIRE = breathing (whispering) together.",ex:"Criminal conspiracy to rob a bank.",fact:"BNS s.61; needs at least two persons."},
 {w:"Attempt",e:"🪜",m:"Trying to commit a crime, beyond preparation.",parts:"Latin attemptare = to try",hook:"Preparation packs; ATTEMPT acts.",pair:"Preparation — usually not punished.",ex:"Attempt to murder.",fact:"BNS s.62: up to half the longest term."},
 {w:"Culpable",e:"👉",m:"Deserving blame.",parts:"Latin culpa = fault",hook:"CULPable = CULPrit.",opp:"Blameless",ex:"Culpable homicide.",fact:"BNS s.100 defines culpable homicide."},
 {w:"Good faith",e:"🤍",m:"Honestly, with due care and attention.",hook:"An honest heart AND a careful mind.",opp:"Bad faith",pair:"Bona fide — Latin for good faith.",ex:"Surgery done in good faith.",fact:"Under the BNS, honesty without due care is not good faith."}
]},
{id:"t6",title:"Making a contract",e:"✍️",words:[
 {w:"Offer",e:"🙌",m:"A proposal showing willingness to be bound.",hook:"OFFER = 'I will, if you will'.",pair:"Invitation to offer — e.g. a price tag.",ex:"An offer to sell a car.",fact:"Contract Act s.2(a) calls it a proposal."},
 {w:"Acceptance",e:"🤝",m:"Agreeing to an offer as it is.",parts:"Latin accipere = to receive",hook:"ACCEPT the offer as it is.",pair:"Counter-offer — changes terms, ends the offer.",ex:"Acceptance by email.",fact:"Acceptance must be absolute and unqualified (s.7)."},
 {w:"Consideration",e:"🔁",m:"Something given in return for a promise.",hook:"Something for something — quid pro quo.",ex:"₹2 lakh is the consideration for the car.",fact:"Defined in s.2(d); may come from a third person in India."},
 {w:"Capacity",e:"🧑‍🎓",m:"Legal ability to make a contract.",parts:"Latin capax = able to hold",hook:"CAPACITY = enough legal room to contract.",ex:"A minor lacks capacity.",fact:"s.11: major, sound mind, not disqualified."},
 {w:"Free consent",e:"🕊️",m:"Consent without coercion, fraud or mistake.",hook:"FREE = no pressure, no trick.",ex:"Free consent of both parties.",fact:"s.14 lists what spoils consent."},
 {w:"Coercion",e:"🔫",m:"Forcing agreement by an unlawful threat or act.",parts:"Latin coercere = to restrain",hook:"COERCE = FORCE.",pair:"Undue influence — misuse of trust, not threats.",ex:"Signing at gunpoint.",fact:"s.15; makes the contract voidable."},
 {w:"Fraud",e:"🦊",m:"Deliberate deceit to get someone to agree.",parts:"Latin fraus = deceit",hook:"FRAUD = a FOX's trick.",pair:"Misrepresentation — false but innocent.",ex:"Selling a fake diamond as real.",fact:"s.17; silence alone is usually not fraud."},
 {w:"Frustration",e:"🔥",m:"Contract ends when performance becomes impossible.",parts:"Latin frustra = in vain",hook:"The plan is FRUSTRATED — in vain.",ex:"The hall burned down.",fact:"s.56; Satyabrata Ghose (1954)."}
]},
{id:"t7",title:"Civil wrongs",e:"🚧",words:[
 {w:"Tort",e:"🌀",m:"A civil wrong, other than breach of contract.",parts:"Latin tortum = twisted",hook:"A TORT twists someone's right.",pair:"Crime — a wrong against society.",ex:"Negligence is a tort."},
 {w:"Negligence",e:"🍌",m:"Failing to take reasonable care.",parts:"Latin neglegere = to disregard",hook:"NEGLECT your duty → negligence.",ex:"Negligent driving.",fact:"Donoghue v Stevenson (1932) — the snail in the bottle."},
 {w:"Nuisance",e:"📢",m:"Unlawful interference with someone's use of land.",parts:"Old French nuire = to harm",hook:"A NUISANCE annoys your property.",pair:"Trespass — direct entry onto land.",ex:"Loud music every night.",fact:"Public nuisance is also a crime."},
 {w:"Trespass",e:"🚷",m:"Direct, unlawful interference with person or property.",parts:"Old French trespasser = to pass across",hook:"TRESPASS = PASS across the line.",pair:"Nuisance — indirect interference.",ex:"Entering land without permission.",fact:"Actionable per se — no loss needed."},
 {w:"Defamation",e:"🗞️",m:"False words harming someone's reputation.",parts:"Latin de (down) + fama (reputation)",hook:"DE-FAME = pulling FAME down.",pair:"Libel (written) vs slander (spoken).",ex:"A false post calling him a thief."},
 {w:"Vicarious",e:"👔",m:"Liable for another's act.",parts:"Latin vicarius = substitute",hook:"A VICAR stands in for someone.",ex:"Vicarious liability of an employer.",fact:"Only for acts in the course of employment."},
 {w:"Injuria",e:"⚡",m:"Violation of a legal right.",parts:"Latin injuria = wrong",hook:"INJURIA = INJURY to a right.",pair:"Damnum — actual loss or harm.",ex:"Injuria sine damno: right broken, no loss.",fact:"Ashby v White (1703)."},
 {w:"Damnum",e:"📉",m:"Actual loss or harm.",parts:"Latin damnum = loss",hook:"DAMNum = DAMage.",pair:"Injuria — breach of a legal right.",ex:"Damnum sine injuria: loss, but no right broken.",fact:"Gloucester Grammar School case (1410)."}
]},
{id:"t8",title:"Writs and the Constitution",e:"📜",words:[
 {w:"Fundamental rights",e:"🛡️",m:"Basic rights guaranteed in Part III.",hook:"The FOUNDATION rights of every person.",pair:"Directive Principles — goals, not enforceable.",ex:"Right to equality (Art 14).",fact:"Enforceable through Article 32."},
 {w:"Habeas corpus",e:"🧍",m:"Writ to produce a detained person.",parts:"Latin: you may have the body",hook:"HABEAS CORPUS = 'bring the BODY'.",ex:"Habeas corpus for illegal detention.",fact:"Works even against private persons."},
 {w:"Mandamus",e:"📣",m:"Writ ordering a public duty to be done.",parts:"Latin: we command",hook:"MANDamus = MANDATE.",ex:"Mandamus to issue a licence.",fact:"Not issued against the President or a Governor (Art 361)."},
 {w:"Certiorari",e:"📑",m:"Writ quashing a lower body's order.",parts:"Latin: to be certified",hook:"Send the file up — and cancel it.",pair:"Prohibition — stops it before the order.",ex:"Certiorari quashed the tribunal's order."},
 {w:"Prohibition",e:"🛑",m:"Writ stopping a lower court going beyond powers.",parts:"Latin prohibere = to hold back",hook:"PROHIBIT — stop before it's too late.",pair:"Certiorari — cures after the order.",ex:"Prohibition against a tribunal."},
 {w:"Quo warranto",e:"🪪",m:"Writ asking: by what right do you hold this office?",parts:"Latin: by what warrant",hook:"Show your WARRANT for the post.",ex:"Quo warranto against an unqualified official."},
 {w:"Ordinance",e:"⚡",m:"A temporary law made by the executive.",parts:"Latin ordinare = to arrange",hook:"An ORDER-like law when the House is away.",pair:"Ordnance — military supplies (different word).",ex:"President's ordinance under Art 123.",fact:"Lapses six weeks after Parliament reassembles, unless approved."},
 {w:"Amendment",e:"✏️",m:"A formal change to a law or the Constitution.",parts:"Latin emendare = to correct",hook:"AMEND = MEND it.",ex:"The 42nd Amendment, 1976.",fact:"Cannot destroy the basic structure (Kesavananda, 1973)."}
]},
{id:"t9",title:"Family and inheritance",e:"👪",words:[
 {w:"Maintenance",e:"🍚",m:"Money for food, shelter and basic needs.",parts:"French maintenir = to hold up",hook:"MAINTAIN someone — keep them going.",ex:"Maintenance for a wife and children.",fact:"Also claimable under BNSS s.144 (old CrPC s.125)."},
 {w:"Custody",e:"🧸",m:"Who keeps and cares for a child.",parts:"Latin custos = guardian",hook:"CUSTODY = CUSTODIAN keeps the child.",pair:"Guardianship — legal control, including property.",ex:"Custody to the mother.",fact:"The child's welfare is paramount."},
 {w:"Guardian",e:"🛡️",m:"A person who legally cares for a minor.",hook:"GUARDian GUARDS the child.",pair:"Custody — physical care only.",ex:"Natural guardian of a Hindu minor.",fact:"Hindu Minority and Guardianship Act, 1956."},
 {w:"Adoption",e:"🏠",m:"Legally taking another's child as one's own.",parts:"Latin adoptare = to choose",hook:"ADOPT = choose a child as your own.",ex:"Adoption under HAMA.",fact:"A valid adoption cannot be cancelled (HAMA s.15)."},
 {w:"Succession",e:"🧬",m:"Passing of property after death.",parts:"Latin succedere = to come after",hook:"SUCCESSors come after.",pair:"Inheritance — what the heirs receive.",ex:"Succession under the Hindu Succession Act.",fact:"Hindu Succession Act, 1956."},
 {w:"Intestate",e:"📭",m:"Dying without a will.",parts:"in- (not) + testate (with a will)",hook:"IN-TESTATE = no TESTAMENT.",opp:"Testate",ex:"He died intestate.",fact:"Then Class I heirs take first (HSA s.8)."},
 {w:"Coparcener",e:"👨‍👧",m:"Joint heir by birth in Hindu joint property.",parts:"co (joint) + parcener (sharer)",hook:"CO-PARCENER = CO-PARTNER by birth.",ex:"Daughters are coparceners now.",fact:"Daughters became coparceners in 2005 (Vineeta Sharma, 2020)."},
 {w:"Stridhan",e:"💍",m:"A woman's absolute property.",parts:"Sanskrit stri (woman) + dhan (wealth)",hook:"STRI + DHAN = woman's wealth.",ex:"Wedding jewellery is stridhan.",fact:"Refusing to return it is criminal breach of trust (Pratibha Rani, 1985)."}
]},
{id:"t10",title:"Exam command words",e:"📝",words:[
 {w:"Define",e:"📏",m:"Give the exact legal meaning.",parts:"Latin definire = to set limits",hook:"DEFINE = draw its FINE borders.",ex:"Define 'consideration'.",fact:"Quote the section if it has one."},
 {w:"Discuss",e:"💬",m:"Explain, with different views and a conclusion.",hook:"DISCUSS = both sides, then decide.",pair:"Describe — just tell what it is.",ex:"Discuss the doctrine of eclipse."},
 {w:"Distinguish",e:"🔀",m:"Show how two things differ.",parts:"Latin distinguere = to separate",hook:"A table of differences scores best.",pair:"Compare — similarities too.",ex:"Distinguish void and voidable."},
 {w:"Critically examine",e:"🔍",m:"Explain, then question its strengths and weaknesses.",hook:"Not just WHAT — also WHETHER it is right.",ex:"Critically examine criminal defamation.",fact:"End with your reasoned view."},
 {w:"Elucidate",e:"💡",m:"Make clear by explaining with examples.",parts:"Latin lucidus = bright",hook:"E-LUCID-ate = make LUCID (clear).",ex:"Elucidate the basic structure."},
 {w:"Comment",e:"🗨️",m:"Give your reasoned opinion on a statement.",hook:"Agree or disagree — with reasons.",ex:"'Bail is the rule' — comment."},
 {w:"Illustrate",e:"🎨",m:"Explain using examples.",parts:"Latin illustrare = to light up",hook:"ILLUSTRATE = paint a picture with examples.",ex:"Illustrate res ipsa loquitur."},
 {w:"Enumerate",e:"🔢",m:"List the points one by one.",parts:"Latin numerus = number",hook:"E-NUMERATE = NUMBER them.",ex:"Enumerate the grounds of divorce."}
]}

];
})(window);
