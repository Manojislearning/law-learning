/* Lesson Scroll v97 — Constitution Path, Unit III (Articles 15–19) and Unit IV (Articles 20–28):
   8 lean beginner lessons (about 15–18 screens each). Built from the checked notes in
   constitution-path-data.js and the KSLU Constitutional Law–I syllabus. Written in our own simple
   words. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT III — EQUALITY AND FREEDOMS ═════════════ */
cu3l1:{title:"Article 15: no discrimination",cards:[
 {k:"big",e:"🚫",h:"No discrimination — but help is allowed",p:["Article 14 is the general rule of equality.","Article 15 is a specific rule: no discrimination on five grounds. Then it allows special help for those left behind."]},
 {k:"word",w:"Discrimination",say:"dis-KRIM-i-NAY-shun",parts:[["discriminate","to separate, to treat differently"]],means:"Treating a person worse than others because of who they are — e.g. their religion, caste or sex.",hook:"DIS-CRIMINATE — treating a person like a criminal for who they are."},
 {k:"reveal",h:"The five grounds in 15(1)",hint:"Tap",items:[
  ["Religion, race, caste, sex, place of birth","The State shall not discriminate against a citizen ONLY on these grounds."],
  ["Why 'only'?","If there is another valid reason as well, the law may survive."]]},
 {k:"story",e:"🍽️",tag:"A hotel in Hubballi",h:"Entry refused",lines:[
  "A hotel stops a man at the door because of his caste.",
  "Article 15(2) says no citizen can be refused entry to shops, hotels, wells, roads or public places on these grounds.",
  "This clause works even against private owners of public places."]},
 {k:"chapter",n:"Part 1",h:"Special provisions are allowed"},
 {k:"compare",h:"The 'help' clauses",cols:["Clause","Who it helps"],rows:[
  ["15(3)","Women and children"],
  ["15(4) (1951)","Backward classes, SCs and STs"],
  ["15(5) (2005)","Same groups — admission, even in private colleges"],
  ["15(6) (2019)","Economically weaker sections, up to 10%"]],tip:"15(1) forbids unfair treatment; 15(3)–(6) allow helpful treatment."},
 {k:"casecard",id:"champakam",line:"A student with good marks was refused a medical seat because the Government shared seats by caste."},
 {k:"word",w:"Protective discrimination",say:"",parts:[["protective","to protect, to shield"],["discrimination","different treatment"]],means:"Special treatment given to weaker groups to bring real equality — like reservation. Allowed by 15(3)–(6) and 16(4).",hook:"Giving a shorter runner a head start so the race is fair."},
 {k:"trap",wrong:"Reservation goes against equality.",right:"The courts see it as part of equality — treating unequals differently to make them truly equal (Indra Sawhney)."},
 {k:"reveal",h:"EWS reservation",hint:"Tap",items:[
  ["103rd Amendment, 2019","Added 15(6) and 16(6): up to 10% for economically weaker sections not already covered by other reservations."],
  ["Janhit Abhiyan (2022)","The Supreme Court upheld it by 3:2."]]},
 {k:"bucket",h:"Allowed under Article 15?",bins:["Allowed","Not allowed"],items:[
  ["A State college only for women",0,"15(3)."],
  ["A public well closed to one caste",1,"15(2)."],
  ["Seats reserved for SC and ST students",0,"15(4)/(5)."],
  ["Refusing a job form because of religion alone",1,"Discrimination only on religion."]]},
 {k:"check",q:"Which amendment added 15(4) after Champakam?",o:["The First (1951)","The 42nd (1976)"],a:0,
  yes:"Correct.",no:"Not quite. The First Amendment came right after Champakam."},
 {k:"exam",h:"Write this in your exam",line:"Article 15(1) forbids the State from discriminating against any citizen only on grounds of religion, race, caste, sex or place of birth, and 15(2) extends this to shops, hotels and public places. Special provisions are allowed for women and children (15(3)), backward classes, SCs and STs (15(4), added after Champakam Dorairajan, 1951), admissions (15(5)) and economically weaker sections (15(6), upheld in Janhit Abhiyan, 2022).",tip:"Draw the four 'help' clauses as a table."},
 {k:"end",h:"In one line",line:"No discrimination on five grounds — but special help for the weaker is allowed."}
]},

cu3l2:{title:"Articles 16 and 17: jobs and untouchability",cards:[
 {k:"big",e:"💼",h:"Equal chance at Government jobs",p:["Article 16 is equality for public employment.","Article 17 ends untouchability. Article 18 ends titles."]},
 {k:"compare",h:"Article 15 vs Article 16",cols:["Article 15","Article 16"],rows:[
  ["Area","Public places, education, all State action","Government jobs only"],
  ["Grounds","Religion, race, caste, sex, birthplace","Same, plus descent and residence"]],tip:"Jobs = 16. Everything else = 15."},
 {k:"chapter",n:"Part 1",h:"Reservation in jobs"},
 {k:"reveal",h:"16(4) and what came after",hint:"Tap each",items:[
  ["16(4)","Reservation in posts for backward classes not adequately represented in State services."],
  ["16(4A) (1995)","Reservation in promotion for SCs and STs."],
  ["16(4B) (2000)","Unfilled reserved seats can be carried to the next year."],
  ["16(6) (2019)","Up to 10% for economically weaker sections."]]},
 {k:"casecard",id:"con-indra",line:"The Mandal Commission report led to a 27% quota for OBCs — and nine judges had to decide the limits."},
 {k:"compare",h:"What Indra Sawhney said",cols:["Point","Holding"],rows:[
  ["27% OBC quota","Valid"],
  ["Creamy layer","Must be left out"],
  ["Total limit","Usually not above 50%"],
  ["Promotions","No reservation (later changed by 16(4A))"]]},
 {k:"chapter",n:"Part 2",h:"Article 17: untouchability"},
 {k:"word",w:"Untouchability",say:"un-TUCH-a-BIL-i-tee",parts:[["un-","not"],["touch","to come in contact"]],means:"The old caste practice of treating some people as 'impure' and keeping them away. Article 17 abolishes it and makes it an offence.",hook:"Article 17 is one of the few rights that is a crime to break."},
 {k:"reveal",h:"Laws that enforce Article 17",hint:"Tap each",items:[
  ["Protection of Civil Rights Act, 1955","First called the Untouchability (Offences) Act."],
  ["SC/ST (Prevention of Atrocities) Act, 1989","Stronger punishments for crimes against SCs and STs."]]},
 {k:"trap",wrong:"Fundamental rights work only against the State.",right:"Articles 17, 23 and 24 also work against private persons (PUDR, 1982)."},
 {k:"reveal",h:"Article 18: no titles",hint:"Tap",items:[
  ["What it bans","The State gives no titles (like 'Raja' or 'Sir'), except military and academic distinctions."],
  ["Awards","Bharat Ratna and Padma awards are not titles — but must not be used before or after a name (Balaji Raghavan, 1996)."]]},
 {k:"bucket",h:"Article 16 or Article 17?",bins:["Article 16","Article 17"],items:[
  ["A Government job ad open only to men",0,"Public employment."],
  ["Separate tumblers for a caste at a tea stall",1,"Untouchability."],
  ["Reservation in promotion",0,"16(4A)."]]},
 {k:"check",q:"Which ground is in 16(2) but not in 15(1)?",o:["Residence","Caste"],a:0,
  yes:"Correct — descent and residence.",no:"Not quite. Caste is in both."},
 {k:"exam",h:"Write this in your exam",line:"Article 16 guarantees equality of opportunity in public employment and forbids discrimination on grounds including descent and residence. 16(4) allows reservation for backward classes; Indra Sawhney (1992) upheld the 27% OBC quota, excluded the creamy layer and set a usual 50% ceiling. 16(4A), 16(4B) and 16(6) were added later. Article 17 abolishes untouchability and makes it punishable, even against private persons. Article 18 abolishes titles.",tip:"Mention the Protection of Civil Rights Act, 1955."},
 {k:"end",h:"In one line",line:"16 = equal chance at Government jobs; 17 = untouchability is a crime; 18 = no titles."}
]},

cu3l3:{title:"Article 19(1)(a): speech and expression",cards:[
 {k:"big",e:"🎤",h:"The freedom to speak your mind",p:["Article 19 gives citizens six freedoms.","The first, 19(1)(a), is speech and expression — the base of democracy."]},
 {k:"reveal",h:"What counts as 'expression'?",hint:"Tap each",items:[
  ["Words","Speaking, writing, printing."],
  ["Pictures and films","Art, cartoons, cinema."],
  ["Online","Posts, videos, messages."],
  ["The press","Newspapers and media (Romesh Thappar, 1950)."],
  ["Silence","The right not to speak (Bijoe Emmanuel, 1986)."]]},
 {k:"story",e:"🏫",tag:"A school in Kerala, 1985",h:"Three silent students",lines:[
  "Every morning the school sings the national anthem.",
  "Three children stand up respectfully but do not sing — their faith does not allow it.",
  "They are expelled. The Supreme Court orders them back: silence is also protected."]},
 {k:"chapter",n:"Part 1",h:"The limits: Article 19(2)"},
 {k:"word",w:"Reasonable restriction",say:"",parts:[["reasonable","fair, sensible"],["restriction","a limit"]],means:"A limit on a freedom that is fair, not excessive, and based on a ground listed in the Constitution. The courts decide.",hook:"A speed limit, not a ban on driving."},
 {k:"reveal",h:"The eight grounds in 19(2)",hint:"Tap",items:[
  ["Country","Sovereignty and integrity of India; security of the State; friendly relations with foreign States."],
  ["Society","Public order; decency or morality."],
  ["Individuals and courts","Defamation; contempt of court; incitement to an offence."]]},
 {k:"trap",wrong:"Criticising the Government is not protected.",right:"Criticism is protected. Only the eight listed grounds can justify limits — 'hurting the Government's image' is not one."},
 {k:"casecard",id:"shreya",line:"Two young women were arrested for a Facebook post — and a law student challenged the law behind it."},
 {k:"compare",h:"Discussion, advocacy, incitement",cols:["Kind of speech","Protected?"],rows:[
  ["Discussion","Yes"],
  ["Advocacy (strongly supporting a cause)","Yes"],
  ["Incitement (pushing people to violence)","No — can be restricted"]],tip:"The line drawn in Shreya Singhal."},
 {k:"word",w:"Prior restraint",say:"",parts:[["prior","before"],["restraint","a stopping"]],means:"Stopping speech before it is published, like censorship. Courts allow it only rarely, e.g. film certification (K.A. Abbas, 1970).",hook:"Stopping the words BEFORE they are said."},
 {k:"bucket",h:"Protected or can be restricted?",bins:["Protected","Can be restricted"],items:[
  ["A post criticising a Government policy",0,"Discussion."],
  ["A speech urging a crowd to burn a bus",1,"Incitement."],
  ["A false story ruining a person's name",1,"Defamation."],
  ["Standing silently during the national anthem",0,"Bijoe Emmanuel."]]},
 {k:"check",q:"Section 66A of the IT Act was…",o:["Struck down (Shreya Singhal)","Upheld"],a:0,
  yes:"Correct — 2015.",no:"Not quite. It was struck down as vague and too wide."},
 {k:"exam",h:"Write this in your exam",line:"Article 19(1)(a) guarantees citizens freedom of speech and expression, including the press (Romesh Thappar, 1950), films, online speech and the right to silence (Bijoe Emmanuel, 1986). Article 19(2) permits reasonable restrictions only on eight grounds, such as public order, defamation and the security of the State. In Shreya Singhal (2015), Section 66A of the IT Act was struck down as vague; only incitement, not discussion or advocacy, may be restricted.",tip:"List all eight 19(2) grounds."},
 {k:"end",h:"In one line",line:"Say it, write it, post it — limits only on the eight 19(2) grounds."}
]},

cu3l4:{title:"Article 19: the other freedoms",cards:[
 {k:"big",e:"🗺️",h:"Five more freedoms",p:["Assemble, associate, move, reside, work.","Each comes with its own reasonable limits."]},
 {k:"compare",h:"Freedom and its limit clause",cols:["Freedom","Restrictions in"],rows:[
  ["(b) Assemble peaceably without arms","19(3)"],
  ["(c) Form associations, unions, co-operatives","19(4)"],
  ["(d) Move freely; (e) reside and settle","19(5)"],
  ["(g) Any profession, trade or business","19(6)"]],tip:"Letters b, c, d, e, g — 'f' is missing."},
 {k:"reveal",h:"What happened to 19(1)(f)?",hint:"Tap",items:[
  ["44th Amendment, 1978","The right to property was removed from Part III."],
  ["Now","It is a constitutional right under Article 300A: no one can be deprived of property except by authority of law."]]},
 {k:"chapter",n:"Part 1",h:"Each freedom, one line"},
 {k:"reveal",h:"Assembly and associations",hint:"Tap each",items:[
  ["19(1)(b)","Meetings and peaceful protests — no arms. Limited for public order and integrity of India."],
  ["19(1)(c)","Forming unions or associations. 'Co-operative societies' added in 2011."]]},
 {k:"reveal",h:"Movement and residence",hint:"Tap each",items:[
  ["19(1)(d) and (e)","Travel and settle anywhere in India. Limits: general public interest and protection of Scheduled Tribes."]]},
 {k:"word",w:"Profession",say:"pro-FESH-un",parts:[["profess","to declare openly"]],means:"Work that needs special training, like law or medicine. 19(1)(g) also covers any occupation, trade or business.",hook:"Lawyer, doctor, auto driver, shopkeeper — all covered by 19(1)(g)."},
 {k:"word",w:"State monopoly",say:"mo-NOP-o-lee",parts:[["mono","one"],["poly","to sell (Greek)"]],means:"When only the State may run a business, keeping private persons out. Allowed under 19(6) since the First Amendment, 1951.",hook:"MONO-poly = only ONE seller — here, the State."},
 {k:"story",e:"🚕",tag:"Bengaluru",h:"Can a city limit autos?",lines:[
  "A city decides that only licensed drivers with proper permits may run autos.",
  "A driver without a licence says his 19(1)(g) right is broken.",
  "Licensing and safety rules are reasonable restrictions under 19(6).",
  "The right to work is not a right to work without rules."]},
 {k:"trap",wrong:"A freedom under Article 19 can never be limited by the State.",right:"Every 19(1) freedom can be limited — but only by a law, on the listed grounds, and reasonably."},
 {k:"bucket",h:"Valid limit or breach?",bins:["Valid limit","Breach"],items:[
  ["Only qualified doctors may practise",0,"19(6) qualifications."],
  ["Ban on all trade unions forever",1,"Excessive."],
  ["Outsiders need a permit for some tribal areas",0,"19(5) protects STs."]]},
 {k:"check",q:"Where is the right to property today?",o:["Article 300A","Article 19(1)(f)"],a:0,
  yes:"Correct.",no:"Not quite. 19(1)(f) was removed in 1978."},
 {k:"exam",h:"Write this in your exam",line:"Article 19(1) gives citizens the freedoms to assemble peaceably without arms, form associations, unions and co-operative societies, move freely, reside and settle anywhere in India, and practise any profession, trade or business. Each is subject to reasonable restrictions under 19(3)–(6). The right to property (19(1)(f)) was removed by the 44th Amendment, 1978, and is now in Article 300A.",tip:"A table of freedom vs restriction clause earns marks."},
 {k:"end",h:"In one line",line:"Assemble, associate, move, reside, work — each with its own fair limits."}
]},

/* ═════════════ UNIT IV — LIFE, LIBERTY AND RELIGION ═════════════ */
cu4l1:{title:"Article 20: protection in criminal cases",cards:[
 {k:"big",e:"🛡️",h:"Three shields for an accused",p:["Article 20 protects a person accused of a crime.","It cannot be suspended even in an emergency."]},
 {k:"chapter",n:"Part 1",h:"20(1) No punishment by a later law"},
 {k:"word",w:"Ex post facto law",say:"EKS post FAK-toh",parts:[["ex post facto","Latin: from a thing done afterwards"]],means:"A law that punishes an act done before the law was made, or raises the punishment after the act.",hook:"POST = after. A law made AFTER the act cannot make it a crime."},
 {k:"story",e:"🛵",tag:"Mangaluru",h:"A new offence",lines:[
  "In March, Arun rides without a helmet in a small town where it was not an offence.",
  "In June, a new law makes it an offence with a fine.",
  "He cannot be fined for March.",
  "That is 20(1)."]},
 {k:"trap",wrong:"Article 20(1) stops every law from applying to the past.",right:"Only criminal laws. Tax and civil laws can apply to the past."},
 {k:"chapter",n:"Part 2",h:"20(2) Not punished twice"},
 {k:"word",w:"Double jeopardy",say:"JEP-ar-dee",parts:[["double","twice"],["jeopardy","danger, risk"]],means:"Being put at risk of punishment twice for the same offence. Article 20(2) forbids being prosecuted and punished twice.",hook:"Same offence, same person — only ONE round of punishment."},
 {k:"reveal",h:"When does 20(2) apply?",hint:"Tap",items:[
  ["Needs both","An earlier prosecution AND punishment, by a court or judicial tribunal, for the same offence."],
  ["Maqbool Hussain (1953)","Customs officers confiscated gold. Not 'prosecution', so a later criminal trial was allowed."]]},
 {k:"chapter",n:"Part 3",h:"20(3) No forced self-accusation"},
 {k:"word",w:"Self-incrimination",say:"in-KRIM-i-NAY-shun",parts:[["self","oneself"],["incriminate","to show someone guilty"]],means:"Being forced to give evidence that proves your own guilt. Article 20(3) says no accused can be compelled to be a witness against himself.",hook:"You cannot be forced to be your OWN prosecutor."},
 {k:"casecard",id:"con-selvi",line:"Accused persons were drugged for 'truth serum' tests without their consent."},
 {k:"compare",h:"Allowed or not?",cols:["Test","Under 20(3)"],rows:[
  ["Fingerprints, handwriting, blood samples","Allowed — not 'testimony'"],
  ["Forced narco-analysis or lie-detector","Not allowed (Selvi, 2010)"]]},
 {k:"check",q:"Does 20(3) apply during police questioning?",o:["Yes","No, only in court"],a:0,
  yes:"Correct — Nandini Satpathy (1978).",no:"Not quite. Nandini Satpathy applied it to police questioning."},
 {k:"exam",h:"Write this in your exam",line:"Article 20(1) bars conviction under an ex post facto criminal law and a heavier penalty than the law allowed when the act was done. Article 20(2) bars prosecution and punishment twice for the same offence (Maqbool Hussain, 1953). Article 20(3) protects an accused from being compelled to be a witness against himself, including during police questioning (Nandini Satpathy, 1978); forced narco-analysis is barred (Selvi, 2010).",tip:"Add: Article 20 cannot be suspended in an emergency (44th Amendment)."},
 {k:"end",h:"In one line",line:"No later law, no second punishment, no forced confession."}
]},

cu4l2:{title:"Article 21 and 21A: life, liberty, education",cards:[
 {k:"big",e:"❤️",h:"The heart of fundamental rights",p:["Article 21: no person shall be deprived of life or personal liberty except according to procedure established by law.","One short sentence — and courts have read dozens of rights into it."]},
 {k:"word",w:"Personal liberty",say:"LIB-er-tee",parts:[["personal","of the person"],["liberty","freedom"]],means:"Freedom of the body and of personal choices — not to be detained, watched or controlled without a fair law.",hook:"LIBERTY = being free in your own life."},
 {k:"chapter",n:"Part 1",h:"From narrow to wide"},
 {k:"compare",h:"Gopalan vs Maneka",cols:["A.K. Gopalan (1950)","Maneka Gandhi (1978)"],rows:[
  ["Procedure","Any law-made procedure is enough","Must be fair, just and reasonable"],
  ["Rights read","Separately","14, 19 and 21 together"]],tip:"Maneka is the turning point."},
 {k:"casecard",id:"maneka",line:"A passport was taken away 'in public interest' — no reasons, no hearing."},
 {k:"chapter",n:"Part 2",h:"What 'life' includes now"},
 {k:"reveal",h:"Rights read into Article 21",hint:"Tap each",items:[
  ["Livelihood","Olga Tellis (1985) — pavement dwellers in Bombay."],
  ["Dignity and shelter","A life with dignity, not mere animal existence."],
  ["Clean environment","Pollution-free air and water."],
  ["Speedy trial and legal aid","Fair criminal process."],
  ["Privacy","Puttaswamy (2017)."]]},
 {k:"word",w:"Privacy",say:"PRY-va-see",parts:[["private","one's own, not public"]],means:"The right to be left alone and to control information about one's body, choices and personal data.",hook:"Your phone, your body, your choices — yours."},
 {k:"casecard",id:"puttaswamy",line:"A retired judge from Bengaluru questioned the Aadhaar scheme — and nine judges declared privacy a fundamental right."},
 {k:"chapter",n:"Part 3",h:"Article 21A: right to education"},
 {k:"reveal",h:"How 21A came",hint:"Tap",items:[
  ["Mohini Jain (1992), Unni Krishnan (1993)","Education was read into Article 21 — Mohini Jain began over capitation fees in Karnataka."],
  ["86th Amendment, 2002","Added 21A: free and compulsory education for ages 6–14. RTE Act, 2009."]]},
 {k:"trap",wrong:"Article 21 protects only Indian citizens.",right:"It says 'no person' — foreigners in India are protected too."},
 {k:"check",q:"Which case made privacy a fundamental right?",o:["Puttaswamy (2017)","A.K. Gopalan (1950)"],a:0,
  yes:"Correct — nine judges, unanimous.",no:"Not quite. Gopalan was the narrow early view."},
 {k:"exam",h:"Write this in your exam",line:"Article 21 protects every person's life and personal liberty against deprivation except by procedure established by law. A.K. Gopalan (1950) read it narrowly, but Maneka Gandhi (1978) required the procedure to be fair, just and reasonable. 'Life' now includes livelihood (Olga Tellis, 1985), dignity, a clean environment, speedy trial and privacy (Puttaswamy, 2017). Article 21A (86th Amendment, 2002) guarantees free and compulsory education for children aged 6 to 14.",tip:"List five rights read into Article 21, each with a case."},
 {k:"end",h:"In one line",line:"Life means a life with dignity; any procedure must be fair."}
]},

cu4l3:{title:"Articles 22 to 24: arrest, forced labour, children",cards:[
 {k:"big",e:"🚔",h:"Arrest, detention and exploitation",p:["Article 22: rights when arrested or detained.","Articles 23 and 24: the right against exploitation."]},
 {k:"chapter",n:"Part 1",h:"Article 22: on arrest"},
 {k:"reveal",h:"Four rights on arrest",hint:"Tap each",items:[
  ["Grounds","To be told why, as soon as possible."],
  ["Lawyer","To consult and be defended by a lawyer of choice."],
  ["24 hours","To be produced before the nearest magistrate within 24 hours (travel time not counted)."],
  ["No longer detention","Not to be held beyond 24 hours without a magistrate's order."]]},
 {k:"word",w:"Preventive detention",say:"pre-VEN-tiv",parts:[["prevent","to stop before it happens"],["detention","keeping in custody"]],means:"Keeping a person in custody to stop a feared future harm, without a trial — not to punish a past crime.",hook:"PUNITIVE = punish the past. PREVENTIVE = stop the future."},
 {k:"compare",h:"Ordinary arrest vs preventive detention",cols:["Ordinary arrest","Preventive detention"],rows:[
  ["Why","A crime already done","A feared future act"],
  ["Magistrate in 24 hours","Yes","No"],
  ["Main safeguard","Trial in court","Advisory Board after 3 months"]]},
 {k:"reveal",h:"D.K. Basu (1997)",hint:"Tap",items:[
  ["Arrest guidelines","Police must wear name tags, prepare an arrest memo, inform a relative, and allow a medical check. Many are now in the criminal procedure law."]]},
 {k:"chapter",n:"Part 2",h:"Articles 23 and 24"},
 {k:"word",w:"Begar",say:"bay-GAAR",parts:[["begar","Hindi/Urdu: work without pay"]],means:"Forced work without payment, an old feudal practice. Banned by Article 23 with trafficking and other forced labour.",hook:"BEGAR — work 'BE-GAR' (without) payment."},
 {k:"reveal",h:"Key cases",hint:"Tap each",items:[
  ["PUDR — Asiad case (1982)","Workers building Asian Games sites were paid below the minimum wage. That is forced labour."],
  ["Bandhua Mukti Morcha (1984)","Bonded labourers in quarries must be found, freed and rehabilitated."],
  ["M.C. Mehta (1996)","Children in Sivakasi fireworks and match factories — a welfare fund and schooling ordered."]]},
 {k:"trap",wrong:"Compulsory service for the public is always forced labour.",right:"23(2) allows compulsory service for public purposes (like military service), if it is without discrimination."},
 {k:"bucket",h:"Which Article?",bins:["Article 23","Article 24"],items:[
  ["A worker forced to repay a loan by working for free",0,"Bonded labour."],
  ["A 12-year-old working in a fireworks factory",1,"Child below 14 in hazardous work."],
  ["Women trafficked for work",0,"Traffic in human beings."]]},
 {k:"check",q:"Within how many hours must an arrested person see a magistrate?",o:["24","72"],a:0,
  yes:"Correct.",no:"Not quite. Article 22(2) says 24 hours."},
 {k:"exam",h:"Write this in your exam",line:"Article 22 gives an arrested person the right to be told the grounds, to consult a lawyer of choice and to be produced before a magistrate within 24 hours; for preventive detention, detention beyond 3 months needs an Advisory Board's report. Article 23 bans trafficking, begar and forced labour, including work below the minimum wage (PUDR, 1982). Article 24 bars children below 14 from factories, mines and hazardous work (M.C. Mehta, 1996).",tip:"Add D.K. Basu (1997) for arrest guidelines."},
 {k:"end",h:"In one line",line:"Told why, lawyer, magistrate in 24 hours; no forced labour; no child in danger."}
]},

cu4l4:{title:"Articles 25 to 28: freedom of religion",cards:[
 {k:"big",e:"🕊️",h:"Freedom of religion in a secular State",p:["India has no State religion.","Articles 25–28 protect faith — and let the State make social reforms."]},
 {k:"chapter",n:"Part 1",h:"Article 25"},
 {k:"reveal",h:"Four parts of Article 25(1)",hint:"Tap each",items:[
  ["Conscience","Freedom to believe — or not believe — inside your mind."],
  ["Profess","To declare your faith openly."],
  ["Practise","To perform rituals and worship."],
  ["Propagate","To spread your faith by teaching it."]]},
 {k:"word",w:"Propagate",say:"PROP-a-gate",parts:[["propagare","Latin: to spread, like a plant"]],means:"To spread one's religion by explaining it. Rev. Stanislaus (1977): this is not a right to convert another person.",hook:"Spread the seeds — but you cannot force them to grow in someone else."},
 {k:"reveal",h:"Limits on Article 25",hint:"Tap",items:[
  ["Subject to","Public order, morality, health and the other fundamental rights."],
  ["25(2)","The State may regulate secular (economic, political) activities linked to religion and make social reforms, like opening temples to all castes."],
  ["Sikhs","Wearing and carrying a kirpan is part of professing Sikhism."]]},
 {k:"chapter",n:"Part 2",h:"Article 26: religious groups"},
 {k:"word",w:"Religious denomination",say:"di-NOM-i-NAY-shun",parts:[["denomination","a named group within a religion"]],means:"A group of people with a common faith, a common organisation and a distinct name — e.g. a mutt or sect.",hook:"A NAMED group within a faith — like the Madhva mutts of Udupi."},
 {k:"casecard",id:"con-shirurmutt",line:"The head of an Udupi mutt fought a law that let a Government officer control the mutt's affairs."},
 {k:"compare",h:"Essential or not?",cols:["Practice","Protected?"],rows:[
  ["Core to the faith (essential)","Yes"],
  ["Secular, e.g. managing money","State may regulate"]],tip:"The 'essential religious practices' test — from Shirur Mutt."},
 {k:"chapter",n:"Part 3",h:"Articles 27 and 28"},
 {k:"compare",h:"Two short Articles",cols:["Article 27","Article 28"],rows:[
  ["Rule","No tax to promote a particular religion","No religious instruction in wholly State-funded schools"],
  ["Note","A fee for services is allowed","Aided schools need the student's consent"]]},
 {k:"bucket",h:"Protected or can be regulated?",bins:["Protected","Can be regulated"],items:[
  ["Daily worship rituals in a temple",0,"Essential practice."],
  ["Accounts of a temple's money",1,"Secular activity."],
  ["Loudspeakers at midnight",1,"Public order and health."]]},
 {k:"check",q:"Is freedom of religion absolute?",o:["No","Yes"],a:0,
  yes:"Correct — public order, morality, health and other rights limit it.",no:"Not quite. Article 25 itself lists limits."},
 {k:"exam",h:"Write this in your exam",line:"Article 25 gives every person freedom of conscience and the right to profess, practise and propagate religion, subject to public order, morality, health and other fundamental rights; propagation does not include a right to convert (Rev. Stanislaus, 1977). Article 26 lets religious denominations manage their own religious affairs; only essential religious practices are protected (Shirur Mutt, 1954). Article 27 bars taxes for a particular religion, and Article 28 bars religious instruction in wholly State-funded institutions.",tip:"Add Bijoe Emmanuel (1986) for Articles 25 and 19(1)(a)."},
 {k:"end",h:"In one line",line:"Believe, declare, practise, spread — essentials protected, secular parts regulated."}
]}

});
})(window);
