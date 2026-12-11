/* Lesson Scroll v98 — Constitution Path, Unit V: minority rights, writs, property, Directive
   Principles and Fundamental Duties. 5 lean beginner lessons (about 15–18 screens each). Built from
   the checked notes in constitution-path-data.js and the KSLU Constitutional Law–I syllabus.
   Written in our own simple words. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

cu5l1:{title:"Articles 29 and 30: minority rights",cards:[
 {k:"big",e:"🏫",h:"Protecting language, culture and schools",p:["India has many religions and languages.","Articles 29 and 30 make sure smaller groups can keep their culture and run their own schools and colleges."]},
 {k:"word",w:"Minority",say:"my-NOR-i-tee",parts:[["minor","smaller"]],means:"A group smaller in number than others in a State — by religion (e.g. Christians, Muslims) or by language (e.g. Tulu or Konkani speakers in some States).",hook:"MINOR = smaller in number, not smaller in rights."},
 {k:"chapter",n:"Part 1",h:"Article 29"},
 {k:"reveal",h:"Two clauses",hint:"Tap each",items:[
  ["29(1)","Any section of citizens with a distinct language, script or culture may conserve it — not only minorities."],
  ["29(2)","No citizen can be refused admission to a State-run or State-aided institution only on religion, race, caste or language."]]},
 {k:"story",e:"📖",tag:"Mangaluru",h:"Keeping a language alive",lines:[
  "A Konkani-speaking group wants to teach its children Konkani in the evenings.",
  "Article 29(1) protects their right to conserve their language and script.",
  "The State cannot force them to give it up."]},
 {k:"chapter",n:"Part 2",h:"Article 30"},
 {k:"word",w:"Linguistic minority",say:"lin-GWIS-tik",parts:[["lingua","Latin: tongue, language"]],means:"A group whose mother tongue is spoken by fewer people in that State — e.g. Telugu speakers in Karnataka.",hook:"LINGUA = tongue. A minority by language."},
 {k:"reveal",h:"Article 30 in short",hint:"Tap each",items:[
  ["30(1)","All minorities, religious or linguistic, may establish and administer educational institutions of their choice."],
  ["30(1A)","If the State takes over the property of such an institution, the amount paid must not destroy the right."],
  ["30(2)","No discrimination in Government aid because it is run by a minority."]]},
 {k:"compare",h:"Article 29 vs Article 30",cols:["Article 29","Article 30"],rows:[
  ["Who","Any section of citizens","Only minorities"],
  ["What","Conserve language, script, culture","Set up and run educational institutions"]],tip:"29 = culture for all; 30 = schools for minorities."},
 {k:"casecard",id:"con-tmapai",line:"Colleges from Manipal and across India asked: how far can the Government control our admissions and fees?"},
 {k:"reveal",h:"Other key cases",hint:"Tap each",items:[
  ["St. Stephen's College (1992)","An aided minority college may admit up to about 50% from its own community."],
  ["P.A. Inamdar (2005)","The State cannot impose its reservation quotas on unaided private colleges."]]},
 {k:"trap",wrong:"A minority institution is free from all Government rules.",right:"The State can make rules for standards, health, discipline and fair admission — but cannot take over management."},
 {k:"bucket",h:"Article 29 or Article 30?",bins:["Article 29","Article 30"],items:[
  ["A Kodava group conserving its culture",0,"Any section of citizens."],
  ["A Christian society running a college",1,"Religious minority's institution."],
  ["Admission refused because of caste in an aided school",0,"29(2)."]]},
 {k:"check",q:"Under T.M.A. Pai, the unit for deciding 'minority' is the…",o:["State","Whole country"],a:0,
  yes:"Correct.",no:"Not quite. It is decided State by State."},
 {k:"exam",h:"Write this in your exam",line:"Article 29(1) lets any section of citizens conserve its distinct language, script or culture, and 29(2) bars denial of admission to State-run or aided institutions on religion, race, caste or language. Article 30(1) gives religious and linguistic minorities the right to establish and administer educational institutions. In T.M.A. Pai Foundation (2002), minority status is decided State-wise; the State may regulate standards but not take over management.",tip:"Add St. Stephen's (1992) and P.A. Inamdar (2005)."},
 {k:"end",h:"In one line",line:"29 = keep your culture; 30 = minorities may run their own schools."}
]},

cu5l2:{title:"Writs: Articles 32 and 226",cards:[
 {k:"big",e:"📨",h:"A right is useless without a remedy",p:["What if the State breaks your fundamental right?","Article 32 lets you go straight to the Supreme Court. Article 226 lets you go to the High Court."]},
 {k:"word",w:"Writ",say:"RIT",parts:[["writ","something written"]],means:"A written order from a High Court or the Supreme Court telling a person or authority to do, or stop doing, something.",hook:"A WRITten command from the court."},
 {k:"compare",h:"Article 32 vs Article 226",cols:["Article 32","Article 226"],rows:[
  ["Court","Supreme Court","High Court"],
  ["For","Fundamental rights only","Fundamental rights and other legal rights"],
  ["Nature","Itself a fundamental right","A constitutional power, discretionary"]],tip:"226 is wider in purpose; 32 is a guaranteed right."},
 {k:"chapter",n:"Part 1",h:"The five writs"},
 {k:"word",w:"Habeas corpus",say:"HAY-bee-us KOR-pus",parts:[["habeas","you may have"],["corpus","the body"]],means:"'Produce the body.' The court orders the person holding someone to bring them before the court and justify the detention.",hook:"The guard of personal liberty — 'Bring the person here!'"},
 {k:"word",w:"Mandamus",say:"man-DAY-mus",parts:[["mandamus","Latin: we command"]],means:"An order to a public authority to do a public duty it is refusing to do.",hook:"MANDamus = MANDATORY — do your duty."},
 {k:"compare",h:"Prohibition vs certiorari",cols:["Prohibition","Certiorari"],rows:[
  ["When","While the case is still going on","After the order is made"],
  ["Effect","Stops the lower court","Quashes the order"]],tip:"Prohibition prevents; certiorari cures."},
 {k:"word",w:"Quo warranto",say:"kwoh wa-RAN-toh",parts:[["quo warranto","Latin: by what authority?"]],means:"Asks a person holding a public office: by what right do you hold it? If not qualified, they are removed.",hook:"'Show your WARRANT for the post!'"},
 {k:"chapter",n:"Part 2",h:"Public interest litigation"},
 {k:"word",w:"Locus standi",say:"LOH-kus STAN-dai",parts:[["locus","place"],["standi","of standing"]],means:"The right to approach a court — usually only the person affected. PIL relaxed it, so a public-spirited person can file for others.",hook:"Who has a 'place to stand' in court?"},
 {k:"story",e:"⛓️",tag:"Bihar, 1979",h:"Forgotten in jail",lines:[
  "Newspapers report thousands of undertrial prisoners in Bihar jails for years — longer than their possible sentences.",
  "A lawyer files a petition for them (Hussainara Khatoon).",
  "The Supreme Court orders many released and declares speedy trial part of Article 21."]},
 {k:"casecard",id:"con-admjabalpur",line:"During the Emergency, the State said detained persons could not even ask a court why they were held."},
 {k:"trap",wrong:"Article 32 can never be suspended.",right:"In an emergency the right to move courts for some rights can be suspended (Article 359) — but never for Articles 20 and 21 (since the 44th Amendment)."},
 {k:"bucket",h:"Which writ?",bins:["Habeas corpus","Mandamus"],items:[
  ["Police hold a man without telling anyone",0,"Produce the body."],
  ["A municipality refuses to issue a licence it must give",1,"Do your public duty."],
  ["A woman is kept locked up by her relatives",0,"Works against private persons too."]]},
 {k:"check",q:"Which writ asks 'by what authority do you hold this office?'",o:["Quo warranto","Certiorari"],a:0,
  yes:"Correct.",no:"Not quite. Certiorari quashes a lower court's order."},
 {k:"exam",h:"Write this in your exam",line:"Article 32 makes the right to move the Supreme Court for enforcing fundamental rights itself a fundamental right; Article 226 empowers High Courts to issue writs for fundamental and other legal rights. The five writs are habeas corpus, mandamus, prohibition, certiorari and quo warranto. Public interest litigation relaxed locus standi (S.P. Gupta, 1981). ADM Jabalpur (1976) was overruled in Puttaswamy (2017), and the 44th Amendment protects Articles 20 and 21 in emergencies.",tip:"Draw a table: writ, meaning, against whom, when."},
 {k:"end",h:"In one line",line:"32 = Supreme Court for rights; 226 = High Court, wider; five writs."}
]},

cu5l3:{title:"Right to property",cards:[
 {k:"big",e:"🏡",h:"From fundamental right to constitutional right",p:["Property was once a fundamental right.","Land reform laws and court cases fought over it for 30 years. In 1978 it moved out of Part III."]},
 {k:"word",w:"Eminent domain",say:"EM-i-nent do-MAYN",parts:[["eminent","high, superior"],["domain","ownership, territory"]],means:"The power of the State to take private property for a public purpose, like roads or dams, usually with payment.",hook:"The State's 'higher ownership' over all land in the country."},
 {k:"chapter",n:"Part 1",h:"The long fight (1950–1978)"},
 {k:"compare",h:"Before and after 1978",cols:["Before 1978","After 1978"],rows:[
  ["Where","Articles 19(1)(f) and 31","Article 300A"],
  ["Type","Fundamental right","Constitutional right"],
  ["Remedy","Article 32 and 226","Article 226 (and civil courts)"]]},
 {k:"reveal",h:"Step by step",hint:"Tap each",items:[
  ["First Amendment, 1951","Articles 31A and 31B and the Ninth Schedule — protecting land reform (zamindari abolition) laws."],
  ["R.C. Cooper (1970)","Bank nationalisation struck down for unfair compensation."],
  ["25th Amendment, 1971","'Compensation' replaced by 'amount'; Article 31C added."],
  ["44th Amendment, 1978","19(1)(f) and 31 removed; Article 300A added."]]},
 {k:"word",w:"Ninth Schedule",say:"",parts:[["ninth","number nine"],["schedule","a list attached to the Constitution"]],means:"A list of laws (mostly land reform) protected by Article 31B from challenge for breaking fundamental rights.",hook:"A shelter for land laws — but since I.R. Coelho (2007), not a fortress."},
 {k:"reveal",h:"I.R. Coelho (2007)",hint:"Tap",items:[
  ["Rule","Laws added to the Ninth Schedule after 24 April 1973 (the Kesavananda date) can be tested against the basic structure."]]},
 {k:"chapter",n:"Part 2",h:"Article 300A today"},
 {k:"big",e:"📜",h:"Article 300A",p:["No person shall be deprived of his property save by authority of law.","So: only by a valid law — not by an officer's order alone."]},
 {k:"casecard",id:"con-vidyadevi",line:"An elderly widow's land was taken for a road with no papers and no payment — she waited over 40 years."},
 {k:"trap",wrong:"Since 1978 the Government can take anyone's land freely.",right:"Only by a valid, fair and reasonable law (K.T. Plantation, 2011) — and courts now call property a human right (Vidya Devi, 2020)."},
 {k:"bucket",h:"Allowed under Article 300A?",bins:["Allowed","Not allowed"],items:[
  ["Land acquired under the 2013 Land Acquisition Act with compensation",0,"By authority of law."],
  ["An officer fences off land with no law or order",1,"No authority of law."],
  ["A road built on private land with no proceedings",1,"Vidya Devi."]]},
 {k:"check",q:"Is the right to property a fundamental right today?",o:["No — a constitutional right (300A)","Yes — Article 19(1)(f)"],a:0,
  yes:"Correct.",no:"Not quite. 19(1)(f) was removed in 1978."},
 {k:"exam",h:"Write this in your exam",line:"The right to property was originally a fundamental right under Articles 19(1)(f) and 31. Clashes with land reform led to Articles 31A, 31B and the Ninth Schedule (1951) and the 25th Amendment (1971). The 44th Amendment (1978) deleted both and inserted Article 300A: no person shall be deprived of property save by authority of law. Such law must be just and reasonable (K.T. Plantation, 2011), and property is a human right (Vidya Devi, 2020).",tip:"Add I.R. Coelho (2007) on the Ninth Schedule."},
 {k:"end",h:"In one line",line:"No longer fundamental — but still no taking without a fair law."}
]},

cu5l4:{title:"Directive Principles of State Policy",cards:[
 {k:"big",e:"🧭",h:"The goals of the State",p:["Fundamental rights say what the State must NOT do.","Directive Principles (Part IV) say what the State SHOULD do — to build a welfare State."]},
 {k:"word",w:"Directive Principles",say:"di-REK-tiv",parts:[["directive","an instruction, a direction"],["principles","basic rules"]],means:"Guidelines in Part IV (Articles 36–51) that the State should follow when making laws and policies.",hook:"DIRECTIVE = gives DIRECTION to the Government."},
 {k:"word",w:"Non-justiciable",say:"non-jus-TISH-ya-bul",parts:[["non","not"],["justiciable","can be decided by a court"]],means:"Cannot be enforced in a court. Article 37 says Directive Principles are non-justiciable, but fundamental in governance.",hook:"You cannot SUE the Government to build a panchayat — but it SHOULD."},
 {k:"compare",h:"Rights vs Directive Principles",cols:["Fundamental rights","Directive Principles"],rows:[
  ["Part","III","IV"],
  ["Enforceable in court?","Yes","No (Article 37)"],
  ["Nature","Limits on the State","Goals for the State"],
  ["Borrowed from","USA","Ireland"]]},
 {k:"chapter",n:"Part 1",h:"Three groups"},
 {k:"reveal",h:"Socialist principles",hint:"Tap",items:[
  ["Examples","38 welfare State; 39 equal pay for equal work and no concentration of wealth; 39A free legal aid; 41–43 right to work and a living wage."]]},
 {k:"reveal",h:"Gandhian principles",hint:"Tap",items:[
  ["Examples","40 village panchayats; 43 cottage industries; 46 help for weaker sections; 47 prohibition of intoxicating drinks; 48 protect cows."]]},
 {k:"reveal",h:"Liberal-intellectual principles",hint:"Tap",items:[
  ["Examples","44 Uniform Civil Code; 45 early childhood care; 48A environment; 49 monuments; 50 separate judiciary from executive; 51 international peace."]]},
 {k:"word",w:"Uniform Civil Code",say:"",parts:[["uniform","the same for all"],["civil code","rules on marriage, divorce, inheritance"]],means:"One set of personal laws for all citizens, whatever their religion. Article 44 asks the State to try to secure it.",hook:"UNIFORM — like a school uniform, the same for everyone."},
 {k:"chapter",n:"Part 2",h:"Rights vs Directive Principles — who wins?"},
 {k:"compare",h:"How the courts changed",cols:["Case","View"],rows:[
  ["Champakam (1951)","Rights prevail"],
  ["Kesavananda (1973)","Both matter; Article 31C partly upheld"],
  ["Minerva Mills (1980)","Harmony — neither above the other"]],tip:"Today: read them together (harmonious construction)."},
 {k:"casecard",id:"con-minerva",line:"The 42nd Amendment put every Directive Principle above Articles 14 and 19 — a Bengaluru mill challenged it."},
 {k:"trap",wrong:"Directive Principles are useless because courts cannot enforce them.",right:"Courts use them to give meaning to rights — e.g. free legal aid (39A) and education read into Article 21."},
 {k:"bucket",h:"Right or Directive Principle?",bins:["Fundamental right","Directive Principle"],items:[
  ["Equal pay for equal work",1,"Article 39(d)."],
  ["Freedom of speech",0,"Article 19(1)(a)."],
  ["Village panchayats",1,"Article 40."],
  ["Right to life",0,"Article 21."]]},
 {k:"check",q:"Which Article makes Directive Principles non-justiciable?",o:["Article 37","Article 32"],a:0,
  yes:"Correct.",no:"Not quite. Article 32 is the remedy for fundamental rights."},
 {k:"exam",h:"Write this in your exam",line:"Directive Principles of State Policy in Part IV (Articles 36–51), borrowed from Ireland, are goals for a welfare State. Under Article 37 they are not enforceable by courts but are fundamental in governance. They may be grouped as socialist (38, 39, 39A, 41–43), Gandhian (40, 43, 46–48) and liberal-intellectual (44, 45, 48A, 49–51). Champakam (1951) gave rights priority; Minerva Mills (1980) held that harmony between Parts III and IV is part of the basic structure.",tip:"Give one example from each group."},
 {k:"end",h:"In one line",line:"Goals, not commands — but rights and goals must work together."}
]},

cu5l5:{title:"Fundamental Duties",cards:[
 {k:"big",e:"🇮🇳",h:"Rights come with duties",p:["The original Constitution had no list of duties.","Part IVA (Article 51A) was added in 1976 — eleven duties of every citizen today."]},
 {k:"word",w:"Fundamental duties",say:"",parts:[["fundamental","basic"],["duties","what one must do"]],means:"Basic moral duties of every citizen towards the country, listed in Article 51A.",hook:"Rights are what you GET; duties are what you GIVE."},
 {k:"reveal",h:"How they came",hint:"Tap each",items:[
  ["Swaran Singh Committee (1976)","Recommended adding duties."],
  ["42nd Amendment, 1976","Added Part IVA with 10 duties. The idea came from the USSR Constitution."],
  ["86th Amendment, 2002","Added the 11th duty, 51A(k), on children's education."]]},
 {k:"chapter",n:"Part 1",h:"The eleven duties (grouped)"},
 {k:"reveal",h:"Towards the nation",hint:"Tap",items:[
  ["(a)–(d)","Respect the Constitution, Flag and Anthem; cherish the ideals of the freedom struggle; uphold sovereignty, unity and integrity; defend the country."]]},
 {k:"reveal",h:"Towards society",hint:"Tap",items:[
  ["(e)–(f)","Promote harmony and brotherhood; give up practices against the dignity of women; value our composite culture."]]},
 {k:"reveal",h:"Towards nature, mind and work",hint:"Tap",items:[
  ["(g)–(j)","Protect the environment and have compassion for living creatures; develop scientific temper; safeguard public property and give up violence; strive for excellence."],
  ["(k)","Parents and guardians must give children aged 6–14 the chance of education."]]},
 {k:"word",w:"Scientific temper",say:"",parts:[["scientific","based on reason and evidence"],["temper","attitude of mind"]],means:"Thinking with reason, asking questions and checking facts, instead of blind belief. A duty under 51A(h).",hook:"Ask 'How do we know?' before believing."},
 {k:"story",e:"🌳",tag:"Cubbon Park, Bengaluru",h:"A duty in daily life",lines:[
  "Students clean up plastic after a weekend crowd in the park.",
  "They are doing 51A(g) (environment) and 51A(i) (public property).",
  "No court ordered them — that is the point of duties."]},
 {k:"trap",wrong:"Fundamental Duties apply to foreigners in India too.",right:"Article 51A says 'every citizen of India'."},
 {k:"compare",h:"Rights vs duties",cols:["Fundamental rights","Fundamental duties"],rows:[
  ["Part","III","IVA (Article 51A)"],
  ["Enforceable in court?","Yes","Not directly"],
  ["Borrowed from","USA","USSR"]]},
 {k:"reveal",h:"Do courts use them?",hint:"Tap",items:[
  ["Yes, indirectly","Courts use duties to interpret laws and to judge whether a restriction on a right is reasonable."],
  ["Backed by laws","Some duties are enforced by separate Acts, e.g. the Prevention of Insults to National Honour Act, 1971."]]},
 {k:"bucket",h:"Right or duty?",bins:["Right","Duty"],items:[
  ["Protect the environment",1,"51A(g)."],
  ["Freedom of religion",0,"Article 25."],
  ["Develop scientific temper",1,"51A(h)."]]},
 {k:"check",q:"Which amendment added the 11th duty?",o:["86th (2002)","42nd (1976)"],a:0,
  yes:"Correct — 51A(k) on education.",no:"Not quite. The 42nd added the first ten."},
 {k:"exam",h:"Write this in your exam",line:"Fundamental Duties were added as Part IVA (Article 51A) by the 42nd Amendment, 1976, on the Swaran Singh Committee's recommendation, inspired by the USSR Constitution. There are eleven duties, the last (51A(k)) added by the 86th Amendment, 2002. They include respecting the Constitution, Flag and Anthem, protecting the environment and developing scientific temper. They are not directly enforceable, but courts use them to interpret laws and judge reasonable restrictions.",tip:"List at least five duties with their clauses."},
 {k:"end",h:"In one line",line:"Eleven duties in 51A — not enforced in court, but they guide both citizens and courts."}
]}

});
})(window);
