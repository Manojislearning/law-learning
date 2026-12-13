/* Lesson Scroll v93 — Family Law Path (Family Law–I: Hindu Law), 7 lessons, beginner versions.
   Kept lean on purpose (about 15–18 screens): story, hard words one by one, side-by-side comparisons,
   one-at-a-time sorting, case cards and the exam line. Built from the checked notes in family-path-data.js,
   checked against the Family Law–I class notes (Units I–V) in the student's Drive. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT I — SOURCES, DHARMA AND SCHOOLS ═════════════ */
f1l1:{title:"Sources of Hindu law",cards:[
 {k:"big",e:"🕉️",h:"Where does Hindu law come from?",p:["Before Parliament made Acts, Hindu law came from old texts and long customs.","Today: Dharma, the old sources, the new sources, and custom."]},
 {k:"word",w:"Dharma",say:"DHAR-ma",parts:[["dhri","Sanskrit: to hold, to support"]],means:"Duty and right conduct — religious, moral, social and legal duties together. For Hindus, law was one branch of Dharma.",hook:"Dharma is what 'holds' society together. Hindu law = duty-based law."},
 {k:"compare",h:"Two ways of seeing law",cols:["Dharma (Hindu view)","Modern (Austin's) view"],rows:[
  ["Focus","Duties","Commands of the sovereign"],
  ["Law and morality","Mixed together","Kept separate"]]},
 {k:"chapter",n:"Part 1",h:"Ancient sources (4)"},
 {k:"word",w:"Shruti",say:"SHROO-tee",parts:[["shru","to hear"]],means:"'What was heard' — the four Vedas, believed to be divine revelation. The first source in theory, but with very little actual law.",hook:"SHRUti = HEARD (the Vedas)."},
 {k:"word",w:"Smriti",say:"SMRI-tee",parts:[["smri","to remember"]],means:"'What was remembered' — texts by sages like Manu, Yajnavalkya and Narada. The main base of old Hindu law.",hook:"SMRIti = reMEMbered. Heard first (Shruti), remembered later (Smriti)."},
 {k:"compare",h:"Shruti vs Smriti",cols:["Shruti","Smriti"],rows:[
  ["Meaning","Heard","Remembered"],
  ["Examples","Rig, Yajur, Sama, Atharva Vedas","Manu, Yajnavalkya, Narada"],
  ["Legal value","Little law","Main source of old law"]]},
 {k:"reveal",h:"The other two ancient sources",hint:"Tap each",items:[
  ["Commentaries and digests","Scholars explaining the Smritis (7th century to about 1800). They created the schools — Mitakshara and Dayabhaga."],
  ["Custom (achara)","A rule that, by long usage in a family, class or area, has got the force of law. It can even override a Smriti."]]},
 {k:"chapter",n:"Part 2",h:"Custom"},
 {k:"reveal",h:"Three kinds of custom",hint:"Tap each",items:[
  ["Local","Followed in one region."],
  ["Class","Followed by a particular caste or community."],
  ["Family","Followed only within one family."]]},
 {k:"compare",h:"A valid custom must be…",cols:["Test","Meaning"],rows:[
  ["Ancient","Followed for a long time"],
  ["Certain","Clear, not vague"],
  ["Reasonable","Not against public policy or a law"],
  ["Continuous","Followed without a break"]],tip:"A-C-R-C: Ancient, Certain, Reasonable, Continuous."},
 {k:"chapter",n:"Part 3",h:"Modern sources (3)"},
 {k:"reveal",h:"Modern sources",hint:"Tap each",items:[
  ["Legislation","Acts of Parliament — now the main source: Hindu Marriage Act 1955, Hindu Succession Act 1956, HAMA 1956, HMGA 1956."],
  ["Judicial precedent","Decisions of the courts, binding under Article 141."],
  ["Justice, equity and good conscience","Fair play, used when no rule exists."]]},
 {k:"trap",wrong:"Custom still beats the Acts.",right:"After codification, the Act overrides any custom on that point — unless the Act itself saves the custom (e.g. sapinda marriages where custom allows)."},
 {k:"bucket",h:"Ancient or modern source?",bins:["Ancient","Modern"],items:[
  ["Manu Smriti",0,"A Smriti — ancient."],
  ["Hindu Succession Act, 1956",1,"Legislation — modern."],
  ["A Supreme Court judgment",1,"Precedent — modern."],
  ["Mitakshara commentary",0,"Commentary — ancient."]]},
 {k:"check",q:"Which is the main source of Hindu law today?",o:["Legislation","Shruti"],a:0,
  yes:"Correct.",no:"Not quite. Shruti is first in theory, but Acts govern today."},
 {k:"exam",h:"Write this in your exam",line:"For Hindus, law is a branch of Dharma (duty). The ancient sources are Shruti (the Vedas), Smriti (Manu, Yajnavalkya, Narada), commentaries and digests, and custom (ancient, certain, reasonable, continuous). The modern sources are legislation, judicial precedent, and justice, equity and good conscience. Today, legislation is the main source.",tip:"Draw the ancient vs modern chart."},
 {k:"end",h:"In one line",line:"Heard (Shruti), remembered (Smriti), explained, followed (custom) — now mostly Acts."}
]},

f1l2:{title:"Schools and who is a Hindu",cards:[
 {k:"big",e:"🏫",h:"Two schools, and who Hindu law covers",p:["Different commentaries gave rise to two schools.","Then: who exactly is a 'Hindu' for these Acts?"]},
 {k:"chapter",n:"Part 1",h:"Mitakshara and Dayabhaga"},
 {k:"word",w:"Mitakshara",say:"mi-TAAK-sha-ra",parts:[["mita","measured"],["akshara","words"]],means:"A commentary by Vijnaneshwara on the Yajnavalkya Smriti. Followed in most of India.",hook:"MITAKSHARA = Most of India."},
 {k:"word",w:"Dayabhaga",say:"DAA-ya-BHAA-ga",parts:[["daya","inheritance"],["bhaga","division"]],means:"A digest by Jimutavahana. Followed in Bengal and Assam.",hook:"DAYABHAGA = Division of inheritance — in the East."},
 {k:"compare",h:"The key differences",cols:["Mitakshara","Dayabhaga"],rows:[
  ["Son's right in joint property","By birth","Only on father's death"],
  ["Property passes by","Survivorship","Succession"],
  ["Shares","Not fixed (joint tenancy)","Fixed (tenancy in common)"],
  ["Can a member sell his share?","No","Yes"]],tip:"Mitakshara = BIRTH. Dayabhaga = DEATH (of the father)."},
 {k:"word",w:"Survivorship",say:"sur-VY-vor-ship",parts:[["survive","live on"]],means:"When a coparcener dies, his interest goes to the surviving coparceners, not to his heirs.",hook:"The family 'pot' stays with those still alive."},
 {k:"reveal",h:"Five sub-schools of Mitakshara",hint:"Tap",items:[
  ["The five","Benares (North India), Mithila (North Bihar), Maharashtra or Bombay, Dravida or Madras (South India, incl. Karnataka), and Punjab."]]},
 {k:"chapter",n:"Part 2",h:"Who is a Hindu?"},
 {k:"reveal",h:"Three groups",hint:"Tap each",items:[
  ["Hindu by religion","Hindus in any form (including Virashaivas and Lingayats), Buddhists, Jains and Sikhs — and converts or reconverts."],
  ["Hindu by birth","A child whose parents (or one parent, if brought up as such) are Hindu, Buddhist, Jain or Sikh."],
  ["Not Muslim, Christian, Parsi or Jew","Anyone else in India not governed by another law, unless shown otherwise."]]},
 {k:"casecard",id:"fam-yagna",line:"Followers of the Swaminarayan sect said they were not Hindus, so a temple-entry law shouldn't apply to their temple."},
 {k:"reveal",h:"Becoming a Hindu by conversion",hint:"Tap",items:[
  ["Perumal Nadar (1971)","No formal ceremony is essential. A genuine intention to become Hindu, followed by conduct, can be enough."]]},
 {k:"bucket",h:"Do the Hindu law Acts apply?",bins:["Yes","No"],items:[
  ["A Lingayat family in Hubballi.",0,"Virashaivas and Lingayats are Hindus by religion."],
  ["A Jain trader in Mysuru.",0,"Jains are covered."],
  ["A Parsi family in Mumbai.",1,"Parsis are excluded."],
  ["A Sikh couple in Bidar.",0,"Sikhs are covered."]]},
 {k:"check",q:"Under which school does a son get a right in joint property by birth?",o:["Mitakshara","Dayabhaga"],a:0,
  yes:"Correct.",no:"Not quite. Dayabhaga gives the right only on the father's death."},
 {k:"exam",h:"Write this in your exam",line:"Mitakshara (Vijnaneshwara on Yajnavalkya Smriti; most of India, with five sub-schools) gives a son a right in joint property by birth, with devolution by survivorship; Dayabhaga (Jimutavahana; Bengal and Assam) gives the right only on the father's death, with fixed, transferable shares. The Acts apply to Hindus, Buddhists, Jains and Sikhs (Yagnapurushdasji, 1966).",tip:"Use the four-row difference table."},
 {k:"end",h:"In one line",line:"Mitakshara = birth; Dayabhaga = father's death; Acts cover Hindus, Buddhists, Jains, Sikhs."}
]},

/* ═════════════ UNIT III — MARRIAGE AND DIVORCE ═════════════ */
f2l1:{title:"A valid Hindu marriage",cards:[
 {k:"big",e:"💍",h:"When is a Hindu marriage valid?",p:["Earlier, marriage was a sacrament — a holy, lifelong bond.","The Hindu Marriage Act, 1955 now sets the rules."]},
 {k:"word",w:"Sacrament",say:"SAK-ra-ment",parts:[["sacred","holy"]],means:"A holy and permanent bond. Old Hindu marriage was a sacrament, not a contract.",hook:"Today it is partly a sacrament, partly a contract (divorce is possible)."},
 {k:"chapter",n:"Part 1",h:"Conditions (s.5)"},
 {k:"reveal",h:"Five conditions",hint:"Tap each",items:[
  ["Monogamy","Neither has a living spouse."],
  ["Sound mind","Able to give valid consent; no serious mental disorder making them unfit for marriage."],
  ["Age","Groom 21, bride 18."],
  ["Not within prohibited degrees","Not too closely related — unless custom allows."],
  ["Not sapindas","Not sapindas of each other — unless custom allows."]]},
 {k:"word",w:"Sapinda",say:"sa-PIN-da",parts:[["sa","same"],["pinda","rice-ball offering to ancestors"]],means:"Close blood relatives — within 3 generations on the mother's side and 5 on the father's side (s.3(f)).",hook:"People who offer the same pinda = too closely related to marry."},
 {k:"chapter",n:"Part 2",h:"Ceremonies (s.7)"},
 {k:"word",w:"Saptapadi",say:"sap-ta-PA-dee",parts:[["sapta","seven"],["padi","steps"]],means:"Seven steps around the sacred fire. Where it is part of the rites, the marriage is complete on the seventh step.",hook:"SAPTA = seven (like 'September' was the 7th month)."},
 {k:"chapter",n:"Part 3",h:"Void vs voidable"},
 {k:"compare",h:"Void (s.11) vs voidable (s.12)",cols:["Void","Voidable"],rows:[
  ["Grounds","Bigamy, prohibited degrees, sapindas","Impotence, unsound mind, force or fraud, pregnancy by another man"],
  ["Valid now?","Never valid","Valid till annulled"],
  ["Children","Legitimate (s.16)","Legitimate (s.16)"]],tip:"Void = no marriage at all. Voidable = a marriage that can be cancelled."},
 {k:"casecard",id:"sarla",line:"Hindu husbands converted to Islam only to marry again without divorcing their first wives."},
 {k:"casecard",id:"fam-seema",line:"Should every marriage in India, of every religion, be compulsorily registered?"},
 {k:"bucket",h:"Void or voidable?",bins:["Void","Voidable"],items:[
  ["A man marries again while his first wife is alive.",0,"Bigamy — void (s.11)."],
  ["Consent was obtained by fraud about a material fact.",1,"Voidable (s.12)."],
  ["The bride was pregnant by another man at marriage, unknown to the groom.",1,"Voidable (s.12)."],
  ["The parties are sapindas with no custom allowing it.",0,"Void (s.11)."]]},
 {k:"check",q:"Is a child of a void marriage legitimate?",o:["Yes (s.16)","No"],a:0,
  yes:"Correct. Section 16 protects children.",no:"Not quite. Section 16 treats them as legitimate."},
 {k:"exam",h:"Write this in your exam",line:"Section 5 of the HMA requires monogamy, sound mind, age (21 and 18), and that the parties are not within prohibited degrees or sapindas unless custom permits. Under s.7, saptapadi completes the marriage on the seventh step. A bigamous marriage is void (s.11) and punishable (s.17; Sarla Mudgal). Children of void and voidable marriages are legitimate (s.16).",tip:"Add Seema v Ashwani Kumar on compulsory registration."},
 {k:"end",h:"In one line",line:"One spouse, sound mind, right age, not close relatives, proper rites."}
]},

f2l2:{title:"Divorce and remedies",cards:[
 {k:"big",e:"🏛️",h:"When a marriage breaks down",p:["The Hindu Marriage Act gives four remedies.","Plus some grounds only a wife can use."]},
 {k:"compare",h:"Four remedies",cols:["Remedy","What it does"],rows:[
  ["Restitution (s.9)","Order to resume living together"],
  ["Judicial separation (s.10)","Live apart; marriage continues"],
  ["Nullity (ss.11–12)","Declares void / annuls voidable marriage"],
  ["Divorce (s.13)","Ends the marriage"]]},
 {k:"chapter",n:"Part 1",h:"Restitution of conjugal rights"},
 {k:"word",w:"Conjugal rights",say:"KON-joo-gul",parts:[["conjugal","of husband and wife"]],means:"The right of a spouse to the company of the other.",hook:"CONJUGAL = 'joined' (the 'jug' in it means a yoke)."},
 {k:"casecard",id:"sarojrani",line:"Is it constitutional for a court to order a spouse to come back and live with the other?"},
 {k:"chapter",n:"Part 2",h:"Divorce grounds (s.13)"},
 {k:"reveal",h:"Grounds for either spouse",hint:"Tap",items:[
  ["Main grounds","Adultery, cruelty, desertion for 2 years, conversion, serious mental disorder, venereal disease, renouncing the world, not heard of for 7 years."]]},
 {k:"word",w:"Cruelty",say:"KROO-ul-tee",parts:[["cruel","causing pain"]],means:"Conduct that makes the other reasonably fear it is harmful or unsafe to live together — mental or physical.",hook:"Not ordinary quarrels — conduct that makes living together harmful."},
 {k:"casecard",id:"fam-dastane",line:"A husband said his wife's behaviour was cruel. But they had kept living together. Could he get relief?"},
 {k:"reveal",h:"Extra grounds for the wife only (s.13(2))",hint:"Tap each",items:[
  ["Pre-1955 bigamy","Husband's other wife from before 1955 is alive."],
  ["Rape, sodomy or bestiality","Husband guilty of these."],
  ["Maintenance order","Order for her maintenance, and no living together for 1 year since."],
  ["Child marriage","Married before 15; she rejected it before turning 18."]]},
 {k:"chapter",n:"Part 3",h:"Mutual consent and timing"},
 {k:"casecard",id:"amardeep",line:"The couple had settled everything. Must they still wait six months for divorce by mutual consent?"},
 {k:"casecard",id:"shilpa",line:"Can the Supreme Court end a marriage that has completely broken down, though the Act has no such ground?"},
 {k:"trap",wrong:"A divorce petition can be filed any time after marriage.",right:"Not within one year of marriage, except for exceptional hardship or depravity (s.14)."},
 {k:"bucket",h:"Which remedy fits?",bins:["Judicial separation","Divorce"],items:[
  ["She wants to live apart but not end the marriage yet.",0,"Marriage continues."],
  ["Both agree to end the marriage after living apart for a year.",1,"Mutual consent divorce (s.13B)."]]},
 {k:"check",q:"Can the six-month wait in mutual consent divorce be waived?",o:["Yes","Never"],a:0,
  yes:"Correct (Amardeep Singh, 2017).",no:"Not quite. Amardeep Singh says it can be waived."},
 {k:"exam",h:"Write this in your exam",line:"The HMA provides restitution of conjugal rights (s.9; upheld in Saroj Rani), judicial separation (s.10), nullity (ss.11–12) and divorce (s.13) on grounds such as adultery, cruelty (Dastane v Dastane) and desertion, with extra grounds for the wife (s.13(2)). Mutual consent divorce (s.13B) needs one year's separation; the six-month period may be waived (Amardeep Singh).",tip:"List the four wife-only grounds."},
 {k:"end",h:"In one line",line:"Come back (s.9), live apart (s.10), annul (ss.11–12) or end it (s.13)."}
]},

f2l3:{title:"Maintenance and dowry",cards:[
 {k:"big",e:"💵",h:"Money support and dowry",p:["Two Acts give maintenance: the HMA and HAMA.","And dowry is a crime."]},
 {k:"word",w:"Maintenance",say:"MAYN-te-nance",parts:[["maintain","keep up"]],means:"Money for food, clothing, residence, education and medical care of a person who cannot support himself or herself.",hook:"Enough to MAINTAIN a decent life."},
 {k:"chapter",n:"Part 1",h:"Under the Hindu Marriage Act"},
 {k:"compare",h:"During vs after the case",cols:["Section 24","Section 25"],rows:[
  ["When","While the case is going on","At or after the decree"],
  ["Name","Interim maintenance + costs","Permanent alimony"],
  ["Who can claim","Husband or wife","Husband or wife"]]},
 {k:"chapter",n:"Part 2",h:"Under HAMA, 1956"},
 {k:"reveal",h:"Wife's separate residence (s.18)",hint:"Tap",items:[
  ["She may live apart and still get maintenance if the husband…","Deserted her, was cruel, has another wife or a concubine at home, converted, or for any other justifiable cause."]]},
 {k:"reveal",h:"Others who can claim under HAMA",hint:"Tap each",items:[
  ["Children and aged parents (s.20)","A Hindu must maintain his minor children and aged, infirm parents."],
  ["Dependants (s.21–22)","Heirs who take the estate must maintain the deceased's dependants."],
  ["Widowed daughter-in-law (s.19)","Her father-in-law must maintain her only if she cannot maintain herself from her own property, her husband's or parents' estate, or her children."]]},
 {k:"compare",h:"HMA vs HAMA",cols:["HMA ss.24–25","HAMA s.18"],rows:[
  ["Needs a pending case?","Yes","No"],
  ["Who claims","Either spouse","Wife (and others in ss.20–22)"]]},
 {k:"chapter",n:"Part 3",h:"Dowry"},
 {k:"word",w:"Dowry",say:"DOW-ree",parts:[["dower","property given at marriage"]],means:"Property or valuable security given or agreed to be given, directly or indirectly, in connection with the marriage (Dowry Prohibition Act, 1961, s.2).",hook:"Small presents given freely, without demand and listed, are allowed (s.3(2)); demands are not."},
 {k:"reveal",h:"Dowry crimes",hint:"Tap each",items:[
  ["Giving or taking dowry","An offence under the Dowry Prohibition Act, 1961."],
  ["Dowry death","Unnatural death within 7 years of marriage after cruelty for dowry — BNS s.80 (old IPC s.304B)."],
  ["Cruelty by husband or relatives","BNS s.85 (old IPC s.498A)."]]},
 {k:"bucket",h:"Dowry or not?",bins:["Dowry","Not dowry"],items:[
  ["The groom's family demands a car before the wedding.",0,"A demand in connection with marriage."],
  ["Parents freely give their daughter jewellery, without any demand.",1,"Voluntary gifts are not dowry."]]},
 {k:"check",q:"Can a husband claim maintenance under the HMA?",o:["Yes","No"],a:0,
  yes:"Correct — ss.24 and 25 apply to either spouse.",no:"Not quite. Either spouse can claim under the HMA."},
 {k:"exam",h:"Write this in your exam",line:"Either spouse may claim interim maintenance (s.24) and permanent alimony (s.25) under the HMA. Under HAMA, a wife may live separately and claim maintenance on grounds like desertion, cruelty or another wife (s.18); children, aged parents and dependants are also covered (ss.20–22). Giving and taking dowry are offences (Dowry Prohibition Act, 1961); dowry death and cruelty are punished under BNS ss.80 and 85.",tip:"Draw the HMA vs HAMA table."},
 {k:"end",h:"In one line",line:"HMA for spouses in a case; HAMA for wife, children, parents, dependants; dowry is a crime."}
]},

/* ═════════════ UNIT II, IV, V — FAMILY PROPERTY AND CHILDREN ═════════════ */
f3l1:{title:"Joint family and succession",cards:[
 {k:"big",e:"👨‍👩‍👧‍👦",h:"Family property",p:["Who owns the family property, who manages it, and who gets it when someone dies?"]},
 {k:"chapter",n:"Part 1",h:"Joint family"},
 {k:"compare",h:"HUF vs coparcenary",cols:["Joint family (HUF)","Coparcenary"],rows:[
  ["Who","All descendants of a common ancestor, wives, unmarried daughters","Narrower group with a right in property by birth"],
  ["Size","Bigger","Smaller (inside the HUF)"]],tip:"Every coparcener is a family member; not every family member is a coparcener."},
 {k:"word",w:"Coparcener",say:"koh-PAR-sin-er",parts:[["co","together"],["parcener","one who shares"]],means:"A member who has a right in joint family property by birth and can ask for partition.",hook:"CO-PARCENER = CO-sharer by birth."},
 {k:"word",w:"Karta",say:"KAR-ta",parts:[["karta","the doer"]],means:"The manager of the joint family property, usually the senior-most coparcener.",hook:"KARTA = the one who acts for the family."},
 {k:"reveal",h:"When can the karta sell family property?",hint:"Tap each",items:[
  ["Legal necessity","Food, medical care, marriage, paying family debts."],
  ["Benefit of the estate","To protect or improve the property."],
  ["Pious duties","Religious or charitable acts."]]},
 {k:"word",w:"Partition",say:"par-TISH-un",parts:[["part","divide"]],means:"Ending joint status by dividing shares — by agreement, a clear declaration, a suit, or arbitration.",hook:"Joint → separate."},
 {k:"reveal",h:"Pious obligation",hint:"Tap",items:[
  ["Meaning","Old rule: a son must pay his father's debts that are not illegal or immoral. Abolished for debts after the 2005 amendment (s.6(4))."]]},
 {k:"chapter",n:"Part 2",h:"Daughters and women"},
 {k:"casecard",id:"vineeta",line:"Since 2005, daughters are coparceners. But what if the father died before 2005?"},
 {k:"casecard",id:"fam-tulasamma",line:"A widow got property for her maintenance, with only a life interest written in. Did it become fully hers?"},
 {k:"chapter",n:"Part 3",h:"Succession when there is no will"},
 {k:"word",w:"Intestate",say:"in-TES-tayt",parts:[["in","not"],["testate","having made a will"]],means:"Dying without a will. The Hindu Succession Act, 1956 then decides who inherits.",hook:"No TESTament (will) = intestate."},
 {k:"compare",h:"Who inherits first?",cols:["Male dies (s.8)","Female dies (s.15)"],rows:[
  ["First","Class I heirs: children, widow, mother, children of predeceased children","Her children and husband"],
  ["Next","Class II heirs (father, siblings…)","Husband's heirs, then her parents"]],tip:"Property a woman got from her parents goes back to her father's heirs if she has no children."},
 {k:"bucket",h:"Can the karta sell?",bins:["Yes","No"],items:[
  ["To pay for a family member's surgery.",0,"Legal necessity."],
  ["To fund his own gambling debts.",1,"Not legal necessity, not for the estate."]]},
 {k:"check",q:"After 2005, is a daughter a coparcener by birth?",o:["Yes","Only if married"],a:0,
  yes:"Correct — s.6 as amended, and Vineeta Sharma.",no:"Not quite. Married or unmarried, she is a coparcener by birth."},
 {k:"exam",h:"Write this in your exam",line:"A coparcenary is the narrower body within the HUF with a right by birth; the karta may alienate joint property for legal necessity, benefit of the estate or pious duties. After the 2005 amendment, a daughter is a coparcener by birth (s.6), even if her father died before 2005 (Vineeta Sharma). A female Hindu's property is her absolute property (s.14; Tulasamma). Intestate succession follows ss.8 and 15.",tip:"Draw the s.8 vs s.15 table."},
 {k:"end",h:"In one line",line:"Karta manages; daughters are equal coparceners; no will → ss.8 and 15."}
]},

f3l2:{title:"Guardianship and adoption",cards:[
 {k:"big",e:"🧸",h:"Children: guardians and adoption",p:["Who looks after a minor child and his property? And how is a child adopted?"]},
 {k:"chapter",n:"Part 1",h:"Guardianship (HMGA, 1956)"},
 {k:"word",w:"Guardian",say:"GAR-dee-un",parts:[["guard","protect"]],means:"A person who looks after a minor's person or property, or both.",hook:"A GUARDian GUARDS the child."},
 {k:"reveal",h:"Kinds of guardian",hint:"Tap each",items:[
  ["Natural","Father, then mother (s.6)."],
  ["Testamentary","Appointed by a parent's will (s.9)."],
  ["Court-appointed","Appointed by the court."],
  ["De facto","Looks after the child without legal authority — cannot deal with the minor's property (s.11)."]]},
 {k:"reveal",h:"Guardian's power over property (s.8)",hint:"Tap each",items:[
  ["Needs court permission","To sell, mortgage, gift or exchange the minor's immovable property, or lease it for over 5 years or beyond majority (s.8(2))."],
  ["Without permission","The deal is voidable at the minor's option (s.8(3))."]]},
 {k:"big",e:"👶",h:"Under five",p:["Custody of a child under 5 is ordinarily with the mother (s.6)."]},
 {k:"casecard",id:"githa",line:"The RBI said only the father could act for the child. The mother challenged it."},
 {k:"big",e:"❤️",h:"The most important rule (s.13)",p:["The welfare of the minor is the paramount consideration."]},
 {k:"chapter",n:"Part 2",h:"Adoption (HAMA, 1956)"},
 {k:"word",w:"Adoption",say:"a-DOP-shun",parts:[["adopt","take as one's own"]],means:"Taking a child as your own; the child leaves the birth family and fully joins the new one (s.12).",hook:"A complete transfer from one family to another."},
 {k:"compare",h:"Who can adopt, and whom?",cols:["Point","Rule"],rows:[
  ["Child","Hindu, under 15, unmarried, not already adopted"],
  ["Married man","Needs wife's consent (s.7)"],
  ["Woman","Can adopt; if married, with husband's consent (s.8)"],
  ["Opposite sex","At least 21 years older than the child (s.11)"]]},
 {k:"trap",wrong:"A man can adopt without telling his wife.",right:"A married man needs his wife's consent (s.7)."},
 {k:"bucket",h:"Valid adoption?",bins:["Valid","Not valid"],items:[
  ["A couple adopts a 10-year-old Hindu girl with both consenting.",0,"All conditions met."],
  ["A man adopts a 17-year-old unmarried boy, with no custom allowing it.",1,"The child must be under 15."]]},
 {k:"check",q:"Custody of a child under five is ordinarily with…",o:["The mother","The father"],a:0,
  yes:"Correct (s.6).",no:"Not quite. Under five — ordinarily the mother."},
 {k:"exam",h:"Write this in your exam",line:"Under s.6 of the HMGA, the father, and after him the mother, is the natural guardian; custody of a child under five is ordinarily with the mother, and 'after' means 'in the absence of' (Githa Hariharan). The minor's welfare is paramount (s.13). Under HAMA, the child must be a Hindu, under 15 and unmarried, and a married man needs his wife's consent (s.7).",tip:"List the four kinds of guardian."},
 {k:"end",h:"In one line",line:"Father then mother, welfare first; adoption needs the wife's consent."}
]}
});
})(window);
