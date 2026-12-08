/* Lesson Scroll v85 — Contract Path (Indian Contract Act, 1872) and Family Law Path (Hindu law).
   Beginner stories in simple English, built only from the checked notes in contract-path-data.js and
   family-path-data.js. Same card kinds as lesson-scroll-data.js. Study help, not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ───── Contract: Making a contract ───── */
k1l1:{title:"Offer and acceptance",minutes:2,cards:[
 {k:"big",e:"🤝",h:"What is a contract?",p:["An agreement that the law will enforce.","Contract = agreement + enforceable by law (s.2(h))."]},
 {k:"story",e:"🏍️",h:"A simple deal",lines:[
  "Ravi says: 'I will sell you my bike for ₹40,000.' That is an offer (proposal).",
  "Suresh says: 'Yes, I accept.' That is acceptance.",
  "Offer + acceptance = agreement (s.2(e)).",
  "If the law will enforce it, it is a contract."]},
 {k:"sort",h:"Two kinds of offer",hint:"Tap each card",items:[
  ["👤","Specific","Made to one person, like Ravi to Suresh."],
  ["🌍","General","Made to the whole world, like a reward for a lost dog."]]},
 {k:"story",e:"💊",h:"Carlill's case",lines:[
  "A company advertised: use our smoke ball; if you still get flu, we pay £100.",
  "Mrs Carlill used it as told and still got flu.",
  "The ad was a general offer. She accepted it by doing the act.",
  "The company had to pay. (Carlill v Carbolic Smoke Ball Co.)"]},
 {k:"big",e:"🏷️",h:"Not every ad is an offer",p:["A price list, goods displayed in a shop, or most ads are only an invitation to offer.","The customer makes the offer at the counter."]},
 {k:"check",q:"A shirt in a shop window shows ₹999. Is the shop making an offer?",o:["No, an invitation to offer","Yes, an offer"],a:0,
  yes:"Right. A display only invites offers.",no:"Not quite. Displayed goods are an invitation to offer."},
 {k:"story",e:"🔄",h:"Acceptance must be exact (s.7)",lines:[
  "Ravi offers the bike for ₹40,000.",
  "Suresh says: 'I'll take it for ₹35,000.'",
  "That is not acceptance. It is a counter-offer.",
  "A counter-offer rejects the first offer."]},
 {k:"exam",h:"Write this in your exam",line:"An agreement enforceable by law is a contract (s.2(h)); a proposal when accepted becomes an agreement (s.2(e)). Acceptance must be absolute and unqualified (s.7). A general offer is accepted by performing its conditions (Carlill).",tip:"Add one example of an invitation to offer."},
 {k:"end",h:"In one line",line:"Offer + exact acceptance = agreement; + enforceable = contract."}
]},

k1l2:{title:"Communication and revocation",minutes:2,cards:[
 {k:"big",e:"📮",h:"When is acceptance complete?",p:["In letters, offer and acceptance take time to travel.","Section 4 gives the timing."]},
 {k:"story",e:"✉️",h:"A letter story",lines:[
  "Ravi in Mysuru offers by letter to Suresh in Hubballi.",
  "Suresh posts his acceptance on the 10th. It reaches Ravi on the 12th.",
  "Against Ravi (proposer): complete on the 10th, when posted.",
  "Against Suresh (acceptor): complete on the 12th, when it reaches Ravi."]},
 {k:"big",e:"↩️",h:"Taking back an offer (s.5)",p:["An offer can be revoked any time before acceptance is complete against the proposer.","In the story: before Suresh posts on the 10th."]},
 {k:"check",q:"Ravi revokes his offer after Suresh has posted his acceptance. Is the revocation in time?",o:["No","Yes"],a:0,
  yes:"Correct. Once posted, acceptance is complete against Ravi.",no:"Not quite. After posting, acceptance is complete against the proposer, so it is too late."},
 {k:"story",e:"🐴",h:"Silence is not acceptance",lines:[
  "An uncle wrote: 'If I hear no more, I will take the horse as mine.'",
  "The nephew never replied.",
  "Silence cannot be forced on someone as acceptance.",
  "No contract. (Felthouse v Bindley)"]},
 {k:"big",e:"📞",h:"On the phone",p:["With instant means like phone, the contract is made where the acceptance is heard.","Case: Bhagwandas (1966)."]},
 {k:"exam",h:"Write this in your exam",line:"Under s.4, communication of acceptance is complete against the proposer when it is put in course of transmission, and against the acceptor when it comes to the proposer's knowledge. A proposal may be revoked before acceptance is complete against the proposer (s.5). Silence is not acceptance (Felthouse v Bindley).",tip:"Use the posting example with dates."},
 {k:"end",h:"In one line",line:"Posted = done for proposer; reached = done for acceptor; silence = nothing."}
]},

k1l3:{title:"Consideration and privity",minutes:2,cards:[
 {k:"big",e:"🔁",h:"Consideration",p:["Something in return for a promise.","No consideration, no contract (s.25)."]},
 {k:"story",e:"🍚",h:"A simple picture",lines:[
  "Lakshmi promises to give Kavya 10 kg rice.",
  "Kavya promises to pay ₹600.",
  "Each promise is the price of the other.",
  "That price is consideration."]},
 {k:"big",e:"📖",h:"Section 2(d) in simple words",p:["Something done, not done, or promised, at the desire of the promisor.","It can come from the promisee or any other person."]},
 {k:"story",e:"🏬",h:"Must be at his desire",lines:[
  "Durga Prasad built shops on the Collector's order.",
  "Later, a trader promised him a commission.",
  "The work was not done at the trader's desire.",
  "So no consideration for the trader's promise. (Durga Prasad v Baldeo)"]},
 {k:"reveal",h:"Three exceptions to 'no consideration, no contract' (s.25)",hint:"Tap each one",items:[
  ["Natural love","A written, registered promise out of natural love between near relatives."],
  ["Past voluntary service","A promise to pay for something done voluntarily before."],
  ["Time-barred debt","A written promise to pay a debt that is too old to sue for."]]},
 {k:"big",e:"🚪",h:"Privity",p:["Only a party to a contract can sue on it.","Case: Tweddle v Atkinson. Exceptions include trusts and family arrangements."]},
 {k:"check",q:"Consideration in India can come from a third person, not only the promisee. True?",o:["True","False"],a:0,
  yes:"Correct. Section 2(d) says 'the promisee or any other person'.",no:"Not quite. In India, consideration may move from the promisee or any other person."},
 {k:"exam",h:"Write this in your exam",line:"Consideration is an act, abstinence or promise done at the desire of the promisor by the promisee or any other person (s.2(d)). An agreement without consideration is void, subject to the exceptions in s.25.",tip:"Cite Durga Prasad v Baldeo and Tweddle v Atkinson."},
 {k:"end",h:"In one line",line:"Something in return, at the promisor's desire; only parties can sue."}
]},

/* ───── Contract: Valid contracts ───── */
k2l1:{title:"Capacity",minutes:2,cards:[
 {k:"big",e:"🧑‍⚖️",h:"Who can make a contract?",p:["Section 11: a person who is a major (18), of sound mind, and not disqualified by law."]},
 {k:"story",e:"🏠",h:"The minor's mortgage",lines:[
  "Dharmodas, a minor, mortgaged his house to a moneylender.",
  "The lender knew he was a minor.",
  "The Privy Council held: a minor's agreement is void from the start.",
  "Case: Mohori Bibee v Dharmodas Ghose (1903)."]},
 {k:"check",q:"A minor signs a contract and, on turning 18, says 'I confirm it'. Is it now valid?",o:["No","Yes"],a:0,
  yes:"Correct. A void agreement cannot be ratified on becoming major.",no:"Not quite. A minor's agreement is void; it cannot be ratified later."},
 {k:"big",e:"🍞",h:"Necessaries (s.68)",p:["If someone supplies food, clothes or education a minor needs, the minor's property is liable to pay.","The minor himself is not personally liable."]},
 {k:"reveal",h:"Sound mind (s.12)",hint:"Tap it",items:[
  ["Meaning","Able to understand the contract and judge its effect on his interests, at the time of making it."]]},
 {k:"exam",h:"Write this in your exam",line:"Under s.11, a person competent to contract must be a major, of sound mind and not disqualified by law. A minor's agreement is void ab initio (Mohori Bibee v Dharmodas Ghose) and cannot be ratified; necessaries are payable from the minor's estate (s.68).",tip:"Define sound mind using s.12."},
 {k:"end",h:"In one line",line:"Major + sound mind + not disqualified; minor's agreement is void."}
]},

k2l2:{title:"Free consent",minutes:2,cards:[
 {k:"big",e:"🗽",h:"Free consent",p:["Both sides must agree freely.","Consent is not free if caused by five things (s.14)."]},
 {k:"reveal",h:"The five",hint:"Tap each one",items:[
  ["Coercion (s.15)","A threat of an act forbidden by penal law, or unlawfully detaining property."],
  ["Undue influence (s.16)","One person dominates the other's will and uses it unfairly."],
  ["Fraud (s.17)","A deliberate false statement."],
  ["Misrepresentation (s.18)","An innocent false statement."],
  ["Mistake","Both sides wrong about an essential fact."]]},
 {k:"story",e:"⚠️",h:"Threat of suicide",lines:[
  "A man threatened to kill himself unless his wife and son signed a deed.",
  "They signed out of fear.",
  "The court held: a threat of suicide is coercion.",
  "Case: Chikham Amiraju v Seshamma."]},
 {k:"story",e:"🩺",h:"Undue influence",lines:[
  "An old patient trusts his doctor completely.",
  "The doctor gets him to sell land very cheaply to the doctor.",
  "The doctor used his position unfairly.",
  "Undue influence. Same with guru and disciple."]},
 {k:"check",q:"A seller honestly believes the car has done 20,000 km, but it has done 80,000. Fraud or misrepresentation?",o:["Misrepresentation","Fraud"],a:0,
  yes:"Right. An honest false statement is misrepresentation.",no:"Not quite. Fraud needs a deliberate lie. This was honest: misrepresentation."},
 {k:"big",e:"⚖️",h:"Effect (s.19)",p:["Coercion, fraud and misrepresentation make the contract voidable.","The victim can choose to cancel it."]},
 {k:"exam",h:"Write this in your exam",line:"Consent is free when it is not caused by coercion, undue influence, fraud, misrepresentation or mistake (s.14). A threat to commit suicide is coercion (Chikham Amiraju). Fraud and misrepresentation make the contract voidable (s.19).",tip:"Contrast fraud (deliberate) with misrepresentation (innocent)."},
 {k:"end",h:"In one line",line:"No force, no domination, no lies, no mistake = free consent."}
]},

k2l3:{title:"Void agreements",minutes:2,cards:[
 {k:"big",e:"🚫",h:"Void agreements",p:["Some agreements have no legal effect at all.","Courts will not enforce them."]},
 {k:"big",e:"☠️",h:"Unlawful object (s.23)",p:["If the object or consideration is illegal, fraudulent, harmful or immoral, the agreement is void."]},
 {k:"check",q:"Ravi pays Suresh to beat someone up. Can Ravi sue to get the work done?",o:["No","Yes"],a:0,
  yes:"Correct. An unlawful object makes the agreement void.",no:"Not quite. Courts never enforce an agreement with an unlawful object."},
 {k:"sort",h:"Agreements in restraint",hint:"Tap each card",items:[
  ["💍","Restraint of marriage (s.26)","An agreement not to marry is void."],
  ["🏪","Restraint of trade (s.27)","An agreement not to do business is void."],
  ["⚖️","Restraint of legal proceedings (s.28)","An agreement not to go to court is void."]]},
 {k:"story",e:"🍵",h:"The exception to s.27",lines:[
  "Lakshmi sells her famous tea shop with its goodwill.",
  "She agrees not to open a similar shop in the same area.",
  "This is allowed, within local limits.",
  "Seller of goodwill exception."]},
 {k:"reveal",h:"Two more",hint:"Tap each one",items:[
  ["Uncertain (s.29)","Meaning cannot be made certain. 'I will sell you some oil.'"],
  ["Wagering (s.30)","A bet on an uncertain event. Void."]]},
 {k:"exam",h:"Write this in your exam",line:"Agreements with unlawful object or consideration (s.23), in restraint of marriage (s.26), trade (s.27) or legal proceedings (s.28), uncertain agreements (s.29) and wagers (s.30) are void. A seller of goodwill may agree not to carry on a similar business within local limits.",tip:"Give a one-line example for each."},
 {k:"end",h:"In one line",line:"Illegal object, restraints, uncertainty and bets = void."}
]},

/* ───── Contract: Ending a contract ───── */
k3l1:{title:"Discharge and frustration",minutes:2,cards:[
 {k:"big",e:"🏁",h:"How does a contract end?",p:["Discharge = the contract comes to an end."]},
 {k:"reveal",h:"Five ways",hint:"Tap each one",items:[
  ["Performance","Both sides do what they promised."],
  ["Agreement","They agree to change or end it: novation, remission (ss.62–63)."],
  ["Impossibility","It becomes impossible later."],
  ["Operation of law","Death, insolvency and so on."],
  ["Breach","One side breaks it."]]},
 {k:"story",e:"🔥",h:"Frustration (s.56)",lines:[
  "Kavya books a hall in Hubballi for her wedding.",
  "Before the date, the hall burns down. Nobody's fault.",
  "Performance has become impossible.",
  "The contract becomes void. This is frustration."]},
 {k:"big",e:"🇮🇳",h:"Indian rule",p:["In India, frustration is decided under s.56.","Case: Satyabrata Ghose v Mugneeram Bangur (1954)."]},
 {k:"story",e:"🧳",h:"Anticipatory breach",lines:[
  "A man hires a courier to start work in June.",
  "In May, he says: 'I won't need you.'",
  "The courier need not wait till June.",
  "He can sue at once. (s.39; Hochster v De la Tour)"]},
 {k:"check",q:"A party refuses to perform before the due date. Must the other side wait till that date to sue?",o:["No","Yes"],a:0,
  yes:"Correct. Anticipatory breach lets him sue at once.",no:"Not quite. He may sue immediately (Hochster v De la Tour)."},
 {k:"exam",h:"Write this in your exam",line:"A contract is discharged by performance, agreement, impossibility, operation of law or breach. An act becoming impossible or unlawful after the contract is made makes it void (s.56; Satyabrata Ghose). On anticipatory breach, the promisee may sue at once (s.39).",tip:"Use the wedding hall example for frustration."},
 {k:"end",h:"In one line",line:"Done, agreed, impossible, by law, or broken — that is how contracts end."}
]},

k3l2:{title:"Damages and quasi-contracts",minutes:2,cards:[
 {k:"big",e:"💸",h:"Damages for breach (s.73)",p:["Money for loss that naturally arose from the breach, or that both sides knew was likely.","No damages for remote, indirect loss."]},
 {k:"story",e:"⚙️",h:"The broken shaft",lines:[
  "A mill's shaft broke. It was sent for repair by a carrier.",
  "The carrier delayed. The mill stayed shut and lost profit.",
  "The carrier did not know the mill would stop.",
  "Lost profit was too remote. (Hadley v Baxendale, 1854)"]},
 {k:"check",q:"A loss the other party could not have known about at the time of the contract. Can you claim it?",o:["No","Yes"],a:0,
  yes:"Right. Remote, unknown loss is not payable.",no:"Not quite. Under s.73 and Hadley v Baxendale, remote loss is not paid."},
 {k:"big",e:"📝",h:"Named sum (s.74)",p:["If the contract names a sum for breach, the court gives reasonable compensation up to that sum."]},
 {k:"big",e:"🤲",h:"Quasi-contracts (ss.68–72)",p:["No contract at all, but the law makes a person pay back a benefit.","It is about fairness."]},
 {k:"sort",h:"Two examples",hint:"Tap each card",items:[
  ["👛","Finder of goods (s.71)","A finder who keeps goods has the duties of a bailee."],
  ["💳","Mistake (s.72)","Money paid by mistake must be paid back."]]},
 {k:"exam",h:"Write this in your exam",line:"Under s.73, damages are given for loss naturally arising from the breach or which the parties knew was likely, not for remote loss (Hadley v Baxendale). Where a sum is named, reasonable compensation up to that sum is given (s.74). Sections 68–72 deal with quasi-contracts.",tip:"Give the s.72 example of money paid by mistake."},
 {k:"end",h:"In one line",line:"Pay natural, known losses; return benefits you should not keep."}
]},

/* ───── Family Law: Sources and schools ───── */
f1l1:{title:"Sources of Hindu law",minutes:2,cards:[
 {k:"big",e:"🕉️",h:"Where does Hindu law come from?",p:["From old texts, customs, judges and Parliament."]},
 {k:"reveal",h:"Ancient sources",hint:"Tap each one",items:[
  ["Shruti","The Vedas — what was 'heard'."],
  ["Smritis","What was 'remembered': Manu, Yajnavalkya, Narada."],
  ["Commentaries and digests","Scholars explaining the Smritis."],
  ["Custom","Long-followed practice of a family, caste or region."]]},
 {k:"reveal",h:"Modern sources",hint:"Tap each one",items:[
  ["Justice, equity and good conscience","Used when no rule exists."],
  ["Judicial decisions","Precedents of the courts."],
  ["Legislation","Acts of Parliament."]]},
 {k:"big",e:"📗",h:"Main source today: legislation",p:["Hindu Marriage Act 1955, Hindu Succession Act 1956, and the adoption and guardianship Acts of 1956."]},
 {k:"reveal",h:"A valid custom must be",hint:"Tap it",items:[
  ["Four tests","Ancient, certain, reasonable, and not against public policy."]]},
 {k:"check",q:"A 'custom' started only last year. Is it a valid custom?",o:["No","Yes"],a:0,
  yes:"Correct. A custom must be ancient.",no:"Not quite. A valid custom must be ancient."},
 {k:"exam",h:"Write this in your exam",line:"Sources of Hindu law are ancient (Shruti, Smritis, commentaries and digests, custom) and modern (justice, equity and good conscience, precedent, legislation). Today legislation is the main source.",tip:"Add the four tests of a valid custom."},
 {k:"end",h:"In one line",line:"Old texts and custom, now mostly Acts of Parliament."}
]},

f1l2:{title:"Schools and who is a Hindu",minutes:2,cards:[
 {k:"big",e:"🏫",h:"Two schools of Hindu law",p:["Different regions followed different commentaries."]},
 {k:"sort",h:"Mitakshara vs Dayabhaga",hint:"Tap each card",items:[
  ["📜","Mitakshara","By Vijnaneshwara on Yajnavalkya Smriti. Most of India. Right in joint property by birth; passes by survivorship."],
  ["📜","Dayabhaga","By Jimutavahana. Bengal and Assam. No right by birth; passes by succession."]]},
 {k:"check",q:"Under which school does a son get a right in joint property by birth?",o:["Mitakshara","Dayabhaga"],a:0,
  yes:"Right.",no:"Not quite. Dayabhaga gives no right by birth. Mitakshara does."},
 {k:"big",e:"🧑‍🤝‍🧑",h:"Who is a Hindu for these Acts?",p:["Hindus by religion (including Virashaivas and Lingayats), Buddhists, Jains and Sikhs."]},
 {k:"big",e:"🚫",h:"Who is not",p:["Muslims, Christians, Parsis and Jews."]},
 {k:"story",e:"🛕",h:"The Swaminarayan case",lines:[
  "Followers of the Swaminarayan sect said they were not Hindus.",
  "The Supreme Court explained the broad features of Hinduism.",
  "It held the sect to be Hindu.",
  "Case: Yagnapurushdasji (1966)."]},
 {k:"exam",h:"Write this in your exam",line:"Mitakshara (Vijnaneshwara) gives a right by birth and devolution by survivorship; Dayabhaga (Jimutavahana) gives no right by birth. The Hindu law Acts apply to Hindus, Buddhists, Jains and Sikhs (Yagnapurushdasji).",tip:"Draw a two-column comparison."},
 {k:"end",h:"In one line",line:"Mitakshara = by birth; Dayabhaga = by succession; Acts cover Hindus, Buddhists, Jains, Sikhs."}
]},

/* ───── Family Law: Marriage and divorce ───── */
f2l1:{title:"A valid Hindu marriage",minutes:2,cards:[
 {k:"big",e:"💍",h:"A valid Hindu marriage",p:["Section 5 of the Hindu Marriage Act, 1955 lists the conditions."]},
 {k:"reveal",h:"Conditions (s.5)",hint:"Tap each one",items:[
  ["Monogamy","No living spouse at the time of marriage."],
  ["Sound mind","Able to give valid consent."],
  ["Age","Groom 21, bride 18."],
  ["Prohibited degrees","Not too closely related, unless custom allows."],
  ["Not sapindas","Not within sapinda relationship, unless custom allows."]]},
 {k:"big",e:"🔥",h:"Ceremonies (s.7)",p:["Marriage by customary rites.","Where saptapadi is part of the rites, the marriage is complete on the seventh step."]},
 {k:"sort",h:"Void vs voidable",hint:"Tap each card",items:[
  ["❌","Void (s.11)","Bigamous, within prohibited degrees, or sapindas. No marriage at all."],
  ["⚠️","Voidable (s.12)","Impotence, unsound mind, force or fraud, pregnancy by another man. Valid until cancelled."]]},
 {k:"check",q:"A man marries again while his first wife is alive. The second marriage is…",o:["Void","Voidable"],a:0,
  yes:"Correct. A bigamous marriage is void (s.11).",no:"Not quite. Bigamy makes it void, not just voidable."},
 {k:"big",e:"🚔",h:"Bigamy is a crime",p:["Section 17 makes bigamy punishable.","Converting to Islam to marry again does not avoid it (Sarla Mudgal, 1995)."]},
 {k:"exam",h:"Write this in your exam",line:"Section 5 of the HMA lays down monogamy, sound mind, age (21 and 18), and bars prohibited degrees and sapinda relationships unless custom permits. A bigamous marriage is void (s.11) and punishable (s.17); conversion does not avoid it (Sarla Mudgal).",tip:"Explain saptapadi under s.7."},
 {k:"end",h:"In one line",line:"One spouse, sound mind, right age, not close relatives, proper rites."}
]},

f2l2:{title:"Divorce and remedies",minutes:2,cards:[
 {k:"big",e:"🏛️",h:"Matrimonial remedies",p:["The Hindu Marriage Act gives four remedies."]},
 {k:"reveal",h:"Four remedies",hint:"Tap each one",items:[
  ["Restitution (s.9)","Order to resume living together."],
  ["Judicial separation (s.10)","Live apart; marriage continues."],
  ["Nullity (ss.11–12)","Declare the marriage void or annul it."],
  ["Divorce (s.13)","End the marriage."]]},
 {k:"reveal",h:"Some divorce grounds (s.13)",hint:"Tap each one",items:[
  ["Adultery","Voluntary relations with someone else."],
  ["Cruelty","Mental or physical cruelty."],
  ["Desertion","For two years."],
  ["Others","Conversion, serious mental disorder, venereal disease, renouncing the world, not heard of for seven years."]]},
 {k:"story",e:"🤝",h:"Mutual consent (s.13B)",lines:[
  "A couple has lived apart for one year.",
  "They both agree to divorce and file together.",
  "Normally, a second motion after six months.",
  "The six months can be waived. (Amardeep Singh, 2017)"]},
 {k:"check",q:"Can a divorce petition be filed within one year of marriage?",o:["Only for exceptional hardship","Yes, always"],a:0,
  yes:"Correct. Section 14 bars it, except for exceptional hardship.",no:"Not quite. Section 14 bars it in the first year, except for exceptional hardship."},
 {k:"exam",h:"Write this in your exam",line:"The HMA provides restitution of conjugal rights (s.9), judicial separation (s.10), nullity (ss.11–12) and divorce (s.13). Divorce by mutual consent requires one year's separation (s.13B); the six-month waiting period may be waived (Amardeep Singh).",tip:"List at least five s.13 grounds."},
 {k:"end",h:"In one line",line:"Restitution, separation, nullity, divorce; mutual consent after one year apart."}
]},

f2l3:{title:"Maintenance and dowry",minutes:2,cards:[
 {k:"big",e:"💵",h:"Maintenance",p:["Money for a spouse who cannot support himself or herself."]},
 {k:"sort",h:"Two stages",hint:"Tap each card",items:[
  ["⏳","During the case (s.24)","Interim maintenance and costs of the case."],
  ["📌","After the decree (s.25)","Permanent alimony."]]},
 {k:"check",q:"Under the HMA, can a husband claim maintenance from his wife?",o:["Yes","No"],a:0,
  yes:"Correct. Both husband and wife can claim.",no:"Not quite. Sections 24 and 25 allow either spouse to claim."},
 {k:"big",e:"🚫",h:"Dowry",p:["The Dowry Prohibition Act, 1961 makes giving and taking dowry an offence."]},
 {k:"reveal",h:"Dowry death",hint:"Tap it",items:[
  ["Meaning","A woman dies of burns, bodily injury or unnaturally within seven years of marriage, after cruelty for dowry. Punished under the BNS (old IPC s.304B)."]]},
 {k:"big",e:"⚠️",h:"Cruelty",p:["Cruelty by the husband or his relatives is also an offence under the BNS (old IPC s.498A)."]},
 {k:"exam",h:"Write this in your exam",line:"Either spouse may claim interim maintenance (s.24) and permanent alimony (s.25). Giving and taking dowry are offences under the Dowry Prohibition Act, 1961; dowry death and cruelty are punished under the BNS (old IPC ss.304B and 498A).",tip:"Explain the seven-year rule in dowry death."},
 {k:"end",h:"In one line",line:"Either spouse can get maintenance; dowry, dowry death and cruelty are crimes."}
]},

/* ───── Family Law: Family, property and children ───── */
f3l1:{title:"Joint family and succession",minutes:2,cards:[
 {k:"big",e:"👨‍👩‍👧‍👦",h:"The joint family",p:["A Hindu Undivided Family (HUF) includes all descendants of a common ancestor."]},
 {k:"reveal",h:"Two words",hint:"Tap each one",items:[
  ["Coparcenary","A smaller group inside the HUF with a right in joint property by birth."],
  ["Karta","The manager of the joint family property."]]},
 {k:"big",e:"🏡",h:"Can the karta sell?",p:["Yes, for legal necessity or for the benefit of the estate."]},
 {k:"story",e:"👧",h:"Daughters as coparceners",lines:[
  "Before 2005, only sons were coparceners by birth.",
  "The 2005 amendment to s.6 changed this.",
  "A daughter is now a coparcener by birth, like a son.",
  "Even if her father died before 2005. (Vineeta Sharma, 2020)"]},
 {k:"check",q:"Kavya's father died in 2001. Does she have a coparcenary right by birth?",o:["Yes","No"],a:0,
  yes:"Correct. Vineeta Sharma: the father need not be alive in 2005.",no:"Not quite. Vineeta Sharma (2020) says she has it even if her father died before 2005."},
 {k:"big",e:"👑",h:"A woman's property",p:["A female Hindu's property is her absolute property (s.14).","Case: Tulasamma (1977)."]},
 {k:"exam",h:"Write this in your exam",line:"After the 2005 amendment to s.6 of the Hindu Succession Act, a daughter is a coparcener by birth in the same manner as a son (Vineeta Sharma, 2020). Property of a female Hindu is her absolute property (s.14; Tulasamma).",tip:"Explain HUF vs coparcenary first."},
 {k:"end",h:"In one line",line:"Daughters equal coparceners by birth; a woman's property is fully hers."}
]},

f3l2:{title:"Guardianship and adoption",minutes:2,cards:[
 {k:"big",e:"🧸",h:"Guardianship",p:["Who looks after a minor child and his property?","Hindu Minority and Guardianship Act, 1956."]},
 {k:"big",e:"👨‍👧",h:"Natural guardian (s.6)",p:["Of a boy or unmarried girl: the father, and after him, the mother.","A child under five is ordinarily in the mother's custody."]},
 {k:"story",e:"🏦",h:"Gita Hariharan (1999)",lines:[
  "A mother applied to the RBI for her child.",
  "The rule said the father is guardian, 'after' him the mother.",
  "The Supreme Court read 'after' as 'in the absence of'.",
  "So the mother can act even while the father is alive."]},
 {k:"big",e:"❤️",h:"The most important rule (s.13)",p:["The welfare of the minor comes first, above everything."]},
 {k:"reveal",h:"Who can be adopted (HAMA, 1956)",hint:"Tap it",items:[
  ["Four conditions","A Hindu, under 15, unmarried, and not already adopted — unless custom allows otherwise."]]},
 {k:"check",q:"A married man wants to adopt a child. Does he need his wife's consent?",o:["Yes","No"],a:0,
  yes:"Correct. Section 7 requires the wife's consent.",no:"Not quite. Under s.7, he needs his wife's consent."},
 {k:"exam",h:"Write this in your exam",line:"Under s.6 of the HMGA, the father, and after him the mother, is the natural guardian; 'after' means 'in the absence of' (Gita Hariharan). The welfare of the minor is paramount (s.13). Under HAMA, a male Hindu needs his wife's consent to adopt (s.7).",tip:"List the four conditions for the child to be adopted."},
 {k:"end",h:"In one line",line:"Father then mother, child's welfare first; adoption needs the wife's consent."}
]}
});
})(window);
