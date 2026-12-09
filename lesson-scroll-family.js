/* Lesson Scroll v85 — Family Law Path (Hindu law), short version. (Contract moved to lesson-scroll-contract.js in v91.)
   Beginner stories in simple English, built only from the checked notes in family-path-data.js.
   Study help, not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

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
