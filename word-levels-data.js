/* Word Levels v106 — legal words grouped into short levels (8 words each), minimal per screen.
   Fields: w word, e emoji, m short meaning (≤10 words), parts (word parts), hook (memory trick),
   opp (opposite), pair (a similar word and the difference), ex (short example), fact (one short fact).
   Stage 1: the basic "describing words" that definitions and Bare Acts keep using. Our own words. */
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
]}
];
})(window);
