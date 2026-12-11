/* Lesson Scroll v96 — Constitution Path, Unit I and the start of Unit II: 7 lean beginner lessons
   (about 15–18 screens each). Built from the checked notes in constitution-path-data.js and the
   KSLU Constitutional Law–I syllabus. Written in our own simple words. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ UNIT I — CONSTITUTION BASICS ═════════════ */
cu1l1:{title:"What is a Constitution?",cards:[
 {k:"big",e:"📘",h:"The rulebook for the rule-makers",p:["Ordinary laws are rules for people.","A Constitution is the rulebook for the Government itself: who makes laws, who runs the country, who judges — and the limits on all of them."]},
 {k:"story",e:"🏏",tag:"A cricket club in Mysuru",h:"Who makes the rules?",lines:[
  "A cricket club has a captain, a committee and members.",
  "The club's written rules say who picks the team, who handles money, and what the captain cannot do.",
  "Even the captain must follow those rules.",
  "A country's Constitution does the same job for the Government."]},
 {k:"word",w:"Constituent Assembly",say:"con-STIT-yoo-ent",parts:[["constituent","one that makes or forms"],["assembly","a gathering of members"]],means:"The body that wrote India's Constitution, 1946–1949. Dr Rajendra Prasad was its President.",hook:"CONSTITUENT Assembly = the body that CONSTITUTES (makes) the Constitution."},
 {k:"reveal",h:"Key dates and people",hint:"Tap each",items:[
  ["26 November 1949","The Constitution was adopted. Now celebrated as Constitution Day."],
  ["26 January 1950","The Constitution came into force. Now Republic Day."],
  ["Dr B.R. Ambedkar","Chairman of the Drafting Committee — often called the chief architect of the Constitution."]]},
 {k:"chapter",n:"Part 1",h:"Kinds of Constitution"},
 {k:"compare",h:"Written vs unwritten",cols:["Written","Unwritten"],rows:[
  ["Form","One main document","Spread over Acts, customs, judgments"],
  ["Example","India, USA","United Kingdom"]],tip:"Even the UK has written Acts — just no single 'Constitution' book."},
 {k:"word",w:"Rigid Constitution",say:"",parts:[["rigid","stiff, hard to bend"]],means:"A Constitution that needs a special, harder process to amend than an ordinary law. Example: USA.",hook:"RIGID = hard to bend. FLEXIBLE = bends like an ordinary law (UK)."},
 {k:"compare",h:"Federal vs unitary",cols:["Federal","Unitary"],rows:[
  ["Power","Shared between Centre and States","Kept mainly at the Centre"],
  ["Example","USA, Australia","UK, France"]]},
 {k:"chapter",n:"Part 2",h:"Constitutionalism"},
 {k:"word",w:"Constitutionalism",say:"con-sti-TOO-shun-a-lizm",parts:[["constitution","the basic law"],["-ism","an idea or belief"]],means:"The idea of limited government: those in power must act only within the limits set by the Constitution.",hook:"Having a Constitution is the BOOK. Constitutionalism is actually OBEYING the book."},
 {k:"reveal",h:"What makes constitutionalism work?",hint:"Tap each",items:[
  ["Rule of law","No one is above the law."],
  ["Separation of powers","Legislature, executive and judiciary check each other."],
  ["Fundamental rights","Limits the Government cannot cross."],
  ["Judicial review","Courts can strike down what breaks the Constitution."]]},
 {k:"trap",wrong:"Any country with a written Constitution has constitutionalism.",right:"A dictator can have a written Constitution and ignore it. Constitutionalism needs real limits that are actually obeyed."},
 {k:"bucket",h:"Written or unwritten?",bins:["Written","Unwritten"],items:[
  ["India",0,"One main document."],
  ["United Kingdom",1,"No single document."],
  ["USA",0,"Written — and the shortest major one."]]},
 {k:"check",q:"Which idea means 'government with limits'?",o:["Constitutionalism","Unitary State"],a:0,
  yes:"Correct.",no:"Not quite. Unitary is about where power sits, not its limits."},
 {k:"exam",h:"Write this in your exam",line:"A Constitution is the basic law that creates the organs of government, gives them powers and limits those powers. Constitutions may be written or unwritten, rigid or flexible, and federal or unitary. Constitutionalism means limited government, secured by the rule of law, separation of powers, fundamental rights and judicial review. India's Constitution was adopted on 26 November 1949 and came into force on 26 January 1950.",tip:"Draw the three pairs: written–unwritten, rigid–flexible, federal–unitary."},
 {k:"end",h:"In one line",line:"A Constitution gives power and limits it; constitutionalism means those limits are obeyed."}
]},

cu1l2:{title:"Salient features",cards:[
 {k:"big",e:"⭐",h:"What makes India's Constitution special?",p:["'Salient' means most noticeable.","A favourite exam question: list and explain the main features."]},
 {k:"word",w:"Salient features",say:"SAY-lee-ent",parts:[["salient","standing out, most noticeable"]],means:"The main, stand-out features of something — here, of the Indian Constitution.",hook:"SALIENT = what SALUTES you first — the features you notice first."},
 {k:"chapter",n:"Part 1",h:"Size and sources"},
 {k:"reveal",h:"The longest written Constitution",hint:"Tap",items:[
  ["Originally","395 Articles, 22 Parts and 8 Schedules."],
  ["Today","12 Schedules, and many more Articles added by amendments."],
  ["Why so long?","It covers Centre and States, many rights, and detailed rules from the 1935 Act."]]},
 {k:"compare",h:"Borrowed ideas",cols:["Source","What India took"],rows:[
  ["GoI Act 1935","Federal scheme, emergency powers"],
  ["UK","Parliamentary system, rule of law"],
  ["USA","Fundamental rights, judicial review"],
  ["Ireland","Directive Principles"],
  ["Canada","Strong Centre"]],tip:"Borrowed, but adapted to Indian needs."},
 {k:"chapter",n:"Part 2",h:"How power is arranged"},
 {k:"word",w:"Quasi-federal",say:"KWAY-zai FED-er-al",parts:[["quasi","almost, as if"],["federal","power shared with States"]],means:"Federal in form, but with a strong Centre. K.C. Wheare used this word for India.",hook:"QUASI = 'almost'. Almost federal, leaning to the Centre."},
 {k:"reveal",h:"Why a strong Centre?",hint:"Tap each",items:[
  ["Emergency powers","In an emergency, the country can work almost like a unitary State."],
  ["Single Constitution, single citizenship","States do not have their own Constitutions or citizenship."],
  ["Governor","Appointed by the President, not elected by the State."]]},
 {k:"compare",h:"India vs USA",cols:["India","USA"],rows:[
  ["Government","Parliamentary (PM answers to Lok Sabha)","Presidential"],
  ["Citizenship","Single","Dual (federal and state)"],
  ["Amendment","Partly rigid, partly flexible","Very rigid"]]},
 {k:"chapter",n:"Part 3",h:"Rights and values"},
 {k:"reveal",h:"More features to list",hint:"Tap each",items:[
  ["Fundamental rights","Part III — enforceable in court."],
  ["Directive Principles","Part IV — goals for the State, not enforceable in court."],
  ["Fundamental duties","Part IVA — added in 1976."],
  ["Secular State","No official religion; all faiths treated equally."],
  ["Universal adult franchise","Every adult citizen (18+) can vote."],
  ["Independent judiciary","With the power of judicial review."]]},
 {k:"trap",wrong:"India is a fully federal country like the USA.",right:"India is federal with a unitary bias — a strong Centre, single citizenship, and emergency powers."},
 {k:"bucket",h:"Feature of India's Constitution?",bins:["Yes","No"],items:[
  ["Single citizenship",0,"Correct — one citizenship for all of India."],
  ["Presidential government",1,"No — India has a parliamentary system."],
  ["Directive Principles",0,"Yes — Part IV, taken from Ireland."],
  ["Each State has its own Constitution",1,"No — one Constitution for all."]]},
 {k:"check",q:"Directive Principles were borrowed from…",o:["Ireland","USA"],a:0,
  yes:"Correct.",no:"Not quite. The USA gave fundamental rights and judicial review."},
 {k:"exam",h:"Write this in your exam",line:"The salient features of the Indian Constitution are: the longest written Constitution; drawn from many sources (mainly the Government of India Act 1935); partly rigid and partly flexible; federal with a unitary bias (quasi-federal, K.C. Wheare); parliamentary government; single citizenship; fundamental rights, Directive Principles and fundamental duties; a secular State; universal adult franchise; an independent judiciary with judicial review; and emergency provisions.",tip:"Use one sub-heading per feature, with one line each."},
 {k:"end",h:"In one line",line:"Long, borrowed, quasi-federal, parliamentary, with rights, duties and goals."}
]},

cu1l3:{title:"The Preamble",cards:[
 {k:"big",e:"📜",h:"The opening page of the Constitution",p:["The Preamble is the introduction.","In one paragraph it says who gives the Constitution, what kind of country India is, and what it wants to achieve."]},
 {k:"word",w:"Preamble",say:"PREE-am-bul",parts:[["pre","before"],["amble","to walk"]],means:"An introduction that 'walks before' the main text. It states the purpose of the document.",hook:"PRE-AMBLE = what walks in FRONT of the Constitution."},
 {k:"big",e:"🗣️",h:"Who gives the Constitution?",p:["'We, the people of India … do hereby adopt, enact and give to ourselves this Constitution.'","Power comes from the people — not from a king or the British Parliament."]},
 {k:"chapter",n:"Part 1",h:"What kind of country? (SSSDR)"},
 {k:"reveal",h:"Sovereign, Socialist, Secular, Democratic, Republic",hint:"Tap each",items:[
  ["Sovereign","India decides its own matters; no outside power controls it."],
  ["Socialist","The State works to reduce inequality of income and status."],
  ["Secular","No State religion; the State treats all religions equally."],
  ["Democratic","Government by elected representatives of the people."],
  ["Republic","The head of State (the President) is elected, not a hereditary king."]]},
 {k:"compare",h:"Republic vs monarchy",cols:["Republic (India)","Monarchy (UK)"],rows:[
  ["Head of State","Elected President","Hereditary King or Queen"],
  ["Term","Fixed (5 years)","For life"]],tip:"The UK is democratic, but not a republic."},
 {k:"chapter",n:"Part 2",h:"What does India want? (JLEF)"},
 {k:"reveal",h:"The four objectives",hint:"Tap each",items:[
  ["Justice","Social, economic and political."],
  ["Liberty","Of thought, expression, belief, faith and worship."],
  ["Equality","Of status and of opportunity."],
  ["Fraternity","Brotherhood — dignity of the individual and unity and integrity of the Nation."]]},
 {k:"word",w:"Fraternity",say:"fra-TER-ni-tee",parts:[["frater","Latin: brother"]],means:"A feeling of brotherhood among all citizens, so that every person is respected and the country stays united.",hook:"FRATERnity — like FRATernal twins: brothers."},
 {k:"chapter",n:"Part 3",h:"Is the Preamble part of the Constitution?"},
 {k:"compare",h:"Two answers over time",cols:["In re Berubari (1960)","Kesavananda Bharati (1973)"],rows:[
  ["Part of the Constitution?","No","Yes"],
  ["Can it be amended?","Not discussed","Yes, but not its basic features"]],tip:"Learn both — the later case is the law now."},
 {k:"casecard",id:"kesavananda",line:"A swami from a mutt near Kasaragod went to court over land laws — and the case decided the limits of Parliament's power."},
 {k:"reveal",h:"The only amendment so far",hint:"Tap",items:[
  ["42nd Amendment, 1976","Added 'Socialist', 'Secular' and 'integrity'."],
  ["Challenged later","In 2024 the Supreme Court refused to remove 'Socialist' and 'Secular' (Dr Balram Singh v Union of India)."]]},
 {k:"trap",wrong:"You can go to court to enforce the Preamble by itself.",right:"The Preamble is not enforceable by itself. It is a key to read the Articles when their meaning is unclear."},
 {k:"check",q:"Which amendment added 'Socialist' and 'Secular'?",o:["42nd (1976)","44th (1978)"],a:0,
  yes:"Correct.",no:"Not quite. The 44th undid some 42nd changes, but not these words."},
 {k:"exam",h:"Write this in your exam",line:"The Preamble shows that the source of authority is the people of India. It declares India a Sovereign, Socialist, Secular, Democratic Republic, and lists the objectives of Justice, Liberty, Equality and Fraternity. 'Socialist', 'Secular' and 'integrity' were added by the 42nd Amendment, 1976. Berubari (1960) said the Preamble is not part of the Constitution; Kesavananda Bharati (1973) held that it is, though it is not enforceable by itself.",tip:"Memory aids: SSSDR for the nature, JLEF for the goals."},
 {k:"end",h:"In one line",line:"We the people → SSSDR → JLEF; part of the Constitution (Kesavananda)."}
]},

cu1l4:{title:"Citizenship",cards:[
 {k:"big",e:"🪪",h:"Who is a citizen of India?",p:["A citizen is a full member of the country, with political rights like voting.","Part II (Articles 5–11) and the Citizenship Act, 1955 answer this."]},
 {k:"word",w:"Citizen",say:"SIT-i-zen",parts:[["city","town (Latin civitas)"]],means:"A full member of a country, owing it loyalty and getting full rights, including the right to vote and hold certain offices.",hook:"CITIzen — first meant a member of a CITY."},
 {k:"compare",h:"Citizen vs alien",cols:["Citizen","Alien (foreigner)"],rows:[
  ["Vote and hold high office","Yes","No"],
  ["Article 14 and 21","Protected","Also protected"],
  ["Article 19","Protected","Not protected"]],tip:"Articles 15, 16, 19, 29 and 30 are for citizens only."},
 {k:"chapter",n:"Part 1",h:"Part II — citizens on 26 January 1950"},
 {k:"word",w:"Domicile",say:"DOM-i-sile",parts:[["domus","Latin: home"]],means:"The place a person treats as their permanent home. Under Article 5, domicile in India was the main test for citizenship in 1950.",hook:"DOMicile = DOMestic = HOME."},
 {k:"reveal",h:"Articles 5 to 11",hint:"Tap each",items:[
  ["Article 5","Domicile in India plus birth, parent's birth, or 5 years' residence."],
  ["Articles 6 and 7","Migrants from Pakistan, and those who went to Pakistan."],
  ["Article 8","Persons of Indian origin living abroad."],
  ["Article 9","Voluntarily taking foreign citizenship — no longer Indian."],
  ["Article 11","Parliament can make laws on citizenship."]]},
 {k:"chapter",n:"Part 2",h:"The Citizenship Act, 1955"},
 {k:"reveal",h:"Five ways to become a citizen",hint:"Tap each",items:[
  ["Birth","Born in India (stricter rules for births after 1987 and 2004)."],
  ["Descent","Born abroad to an Indian citizen parent."],
  ["Registration","E.g. a person married to an Indian citizen, after living here 7 years."],
  ["Naturalisation","A foreigner who has lived in India for a long time."],
  ["Incorporation of territory","A new area becomes part of India — e.g. Goa, Sikkim."]]},
 {k:"word",w:"Naturalisation",say:"NACH-ra-lai-ZAY-shun",parts:[["natural","as if born to it"],["-isation","the process"]],means:"The process by which a foreigner who has lived in India long enough becomes a citizen.",hook:"Becoming a citizen 'as NATURALLY as if born here'."},
 {k:"compare",h:"Three ways to lose citizenship",cols:["Way","How"],rows:[
  ["Renunciation","You give it up by declaration"],
  ["Termination","Automatic on voluntarily taking another citizenship"],
  ["Deprivation","Government order — e.g. citizenship got by fraud"]],tip:"R-T-D: Renounce, Terminate, Deprive."},
 {k:"trap",wrong:"OCI card holders are dual citizens of India.",right:"India allows single citizenship only. OCI gives a lifelong visa and some benefits — no vote, no Government jobs."},
 {k:"reveal",h:"A recent change",hint:"Tap",items:[
  ["Citizenship (Amendment) Act, 2019","A faster route for Hindu, Sikh, Buddhist, Jain, Parsi and Christian migrants from Afghanistan, Bangladesh and Pakistan who entered by 31 December 2014. Its validity has been challenged."]]},
 {k:"bucket",h:"Way to get or lose citizenship?",bins:["Get","Lose"],items:[
  ["Naturalisation",0,"A way to get citizenship."],
  ["Renunciation",1,"Giving it up."],
  ["Descent",0,"Through an Indian parent."],
  ["Deprivation",1,"Taken away by Government order."]]},
 {k:"check",q:"Which right can a foreigner in India claim?",o:["Article 21 (life and liberty)","Article 19 (freedom of speech)"],a:0,
  yes:"Correct.",no:"Not quite. Article 19 is for citizens only."},
 {k:"exam",h:"Write this in your exam",line:"Part II (Articles 5–11) decided citizenship on 26 January 1950 by domicile, migration and Indian origin; Article 9 ends citizenship on voluntarily taking foreign citizenship, and Article 11 lets Parliament legislate. The Citizenship Act, 1955 provides five modes of acquisition (birth, descent, registration, naturalisation, incorporation of territory) and three modes of loss (renunciation, termination, deprivation). India has single citizenship.",tip:"Add that Articles 15, 16, 19, 29 and 30 are for citizens only."},
 {k:"end",h:"In one line",line:"Part II for 1950; the 1955 Act for today — 5 ways in, 3 ways out."}
]},

/* ═════════════ UNIT II — THE STATE, VOID LAWS AND REVIEW ═════════════ */
cu2l1:{title:"Article 12: who is 'the State'?",cards:[
 {k:"big",e:"🏛️",h:"Rights against whom?",p:["Most fundamental rights protect you against 'the State'.","So the first question in any rights case is: is the other side 'the State'?"]},
 {k:"story",e:"🎓",tag:"A college in Bengaluru",h:"Who can be sued?",lines:[
  "Ravi is refused admission by an unfair interview.",
  "If the college is a Government college, he can file a writ for breach of Article 14.",
  "If it is a purely private college, the answer may be different.",
  "Article 12 decides which side of the line the college is on."]},
 {k:"chapter",n:"Part 1",h:"The four groups in Article 12"},
 {k:"reveal",h:"'The State' includes…",hint:"Tap each",items:[
  ["Government and Parliament of India","The Union."],
  ["Government and Legislature of each State","E.g. the Karnataka Government and Legislature."],
  ["Local authorities","Municipal corporations (like BBMP), panchayats, district boards."],
  ["Other authorities","Bodies the courts have added over time — see next."]]},
 {k:"word",w:"Other authorities",say:"",parts:[["other","not named above"],["authorities","bodies with power"]],means:"Bodies not named in Article 12 but treated as 'State' by the courts — e.g. statutory corporations and Government-controlled bodies.",hook:"The OPEN door in Article 12 — the courts decide who walks in."},
 {k:"chapter",n:"Part 2",h:"How the courts widened it"},
 {k:"reveal",h:"Step by step",hint:"Tap each",items:[
  ["Rajasthan Electricity Board v Mohan Lal (1967)","Bodies created by a statute, with power to make binding rules, are State."],
  ["Sukhdev Singh (1975)","ONGC, LIC and IFC are State."],
  ["Ajay Hasia (1981)","Even a registered society can be State if it is an 'instrumentality' of Government."],
  ["Pradeep Kumar Biswas (2002)","Test: is it financially, functionally and administratively controlled by Government?"]]},
 {k:"word",w:"Instrumentality",say:"in-stru-men-TAL-i-tee",parts:[["instrument","a tool"]],means:"A body that works as a tool or agent of the Government. If it is one, it counts as 'State' under Article 12.",hook:"If the Government holds the TOOL, the tool is the State."},
 {k:"casecard",id:"con-ajayhasia",line:"An engineering college run by a society gave a third of admission marks for a two-minute interview."},
 {k:"compare",h:"State or not?",cols:["Body","Result"],rows:[
  ["LIC, ONGC (made by statute)","State"],
  ["BCCI (cricket board)","Not State — Zee Telefilms (2005)"],
  ["A family-owned private company","Not State"]],tip:"BCCI can still face a writ under Article 226 for public functions."},
 {k:"trap",wrong:"Courts are 'the State' when they decide cases.",right:"When deciding cases, courts are not 'State' (Naresh Mirajkar, 1966). Their administrative and rule-making work can be."},
 {k:"bucket",h:"State under Article 12?",bins:["State","Not State"],items:[
  ["Bengaluru city corporation (BBMP)",0,"Local authority."],
  ["A private family-owned shop",1,"Purely private."],
  ["LIC",0,"Statutory corporation."],
  ["BCCI",1,"Zee Telefilms (2005)."]]},
 {k:"check",q:"A society fully funded and controlled by the Government is…",o:["State (instrumentality)","Never State"],a:0,
  yes:"Correct — Ajay Hasia.",no:"Not quite. Form does not matter; control does."},
 {k:"exam",h:"Write this in your exam",line:"Under Article 12, 'the State' includes the Government and Parliament of India, the Government and Legislature of each State, and all local and other authorities. Courts have widened 'other authorities': statutory bodies (Rajasthan SEB v Mohan Lal, 1967), instrumentalities of the State (Ajay Hasia, 1981), and bodies under deep and pervasive Government control (Pradeep Kumar Biswas, 2002). BCCI is not State (Zee Telefilms, 2005).",tip:"List the six Ajay Hasia tests if marks allow."},
 {k:"end",h:"In one line",line:"Government, legislatures, local bodies, and anything the Government really controls."}
]},

cu2l2:{title:"Article 13: laws against rights are void",cards:[
 {k:"big",e:"🛡️",h:"The shield of fundamental rights",p:["Article 13 says: any law that breaks fundamental rights is void to that extent.","It works on old laws (before 1950) and new laws (after 1950)."]},
 {k:"compare",h:"Old laws vs new laws",cols:["13(1) Pre-Constitution laws","13(2) Post-Constitution laws"],rows:[
  ["Made","Before 26 January 1950","After 26 January 1950"],
  ["If they clash with rights","Void to that extent from 1950","Void from the start"]],tip:"Old laws: void from 1950 onwards, not for the past (Keshavan Madhava Menon, 1951)."},
 {k:"reveal",h:"13(3) and 13(4)",hint:"Tap each",items:[
  ["13(3): 'law' includes…","Ordinances, orders, bye-laws, rules, regulations, notifications, and customs and usages."],
  ["13(4) (24th Amendment, 1971)","A constitutional amendment under Article 368 is not 'law' under Article 13."]]},
 {k:"chapter",n:"Part 1",h:"Doctrine of eclipse"},
 {k:"word",w:"Doctrine of eclipse",say:"ee-KLIPS",parts:[["eclipse","a shadow that hides the sun"]],means:"A pre-Constitution law that clashes with a fundamental right is not dead — only hidden by a shadow. Remove the shadow, and it works again.",hook:"Like a solar eclipse: the sun is still there, just hidden."},
 {k:"casecard",id:"con-bhikaji",line:"A 1947 law pushed private bus owners out of business — then the Constitution arrived, and later changed."},
 {k:"trap",wrong:"Eclipse applies to all laws, old and new.",right:"Mainly to pre-Constitution laws. A post-Constitution law that breaks rights is void from the start (Deep Chand, 1959) — though it stays valid against non-citizens (Ambica Mills, 1974)."},
 {k:"chapter",n:"Part 2",h:"Doctrine of severability"},
 {k:"word",w:"Severability",say:"SEV-er-a-BIL-i-tee",parts:[["sever","to cut off"]],means:"If only one part of a law is bad and it can be cut away, only that part is struck down. The rest stays.",hook:"Like cutting off a rotten part of a mango and eating the rest."},
 {k:"story",e:"✂️",tag:"A.K. Gopalan, 1950",h:"Cutting off one section",lines:[
  "The Preventive Detention Act, 1950 was challenged.",
  "Section 14 stopped a detained person from telling the court the grounds of detention.",
  "The Supreme Court struck down only Section 14.",
  "The rest of the Act survived."]},
 {k:"chapter",n:"Part 3",h:"Can you give up a right?"},
 {k:"word",w:"Waiver",say:"WAY-ver",parts:[["waive","to give up a right"]],means:"Giving up a right on purpose. Fundamental rights cannot be waived (Basheshar Nath v CIT, 1959).",hook:"You can WAVE goodbye to a ticket, not to your fundamental rights."},
 {k:"bucket",h:"Eclipse or severability?",bins:["Eclipse","Severability"],items:[
  ["An old law sleeps, then revives after an amendment",0,"Shadow removed."],
  ["One bad section struck down, the rest stays",1,"Cut away the bad part."],
  ["A 1947 law revives when Article 19(6) changes",0,"Bhikaji Narain."]]},
 {k:"check",q:"Does 'law' in Article 13 include a custom?",o:["Yes","No"],a:0,
  yes:"Correct — 13(3) includes customs and usages.",no:"Not quite. 13(3) expressly includes custom and usage."},
 {k:"exam",h:"Write this in your exam",line:"Article 13(1) makes pre-Constitution laws void to the extent they are inconsistent with fundamental rights, and 13(2) forbids the State from making laws that take away or abridge them. 'Law' includes ordinances, rules, notifications, customs and usages (13(3)), but not constitutional amendments (13(4)). The doctrine of eclipse (Bhikaji Narain, 1955) revives a pre-Constitution law once the conflict is removed; the doctrine of severability strikes down only the invalid part.",tip:"Add: fundamental rights cannot be waived (Basheshar Nath, 1959)."},
 {k:"end",h:"In one line",line:"Bad laws are void; old ones only sleep (eclipse); cut off just the bad part (severability)."}
]},

cu2l3:{title:"Judicial review and amending rights",cards:[
 {k:"big",e:"⚖️",h:"Who has the last word?",p:["Parliament makes laws and can amend the Constitution.","Courts check whether those laws and amendments stay within limits.","This lesson is a 30-year story of that tug of war."]},
 {k:"word",w:"Judicial review",say:"joo-DI-shul",parts:[["judicial","of judges"],["review","to look again"]],means:"The power of courts to examine a law or Government action and strike it down if it breaks the Constitution.",hook:"Judges REVIEW (look again at) what Parliament did."},
 {k:"reveal",h:"Where does it come from?",hint:"Tap each",items:[
  ["Article 13","Laws against fundamental rights are void."],
  ["Article 32","The Supreme Court enforces fundamental rights by writs."],
  ["Article 226","High Courts issue writs for rights and other legal rights."]]},
 {k:"word",w:"Amendment",say:"a-MEND-ment",parts:[["amend","to correct or change"]],means:"A formal change to the Constitution, made by Parliament under Article 368.",hook:"AMEND = MEND it — repair or change the text."},
 {k:"chapter",n:"Part 1",h:"The tug of war (1951–1980)"},
 {k:"compare",h:"Can Parliament amend fundamental rights?",cols:["Case","Answer"],rows:[
  ["Shankari Prasad (1951), Sajjan Singh (1965)","Yes — an amendment is not 'law'"],
  ["Golak Nath (1967)","No — an amendment is 'law' under 13(2)"],
  ["Kesavananda Bharati (1973)","Yes, but not the basic structure"],
  ["Minerva Mills (1980)","Limited amending power is itself basic"]],tip:"Yes → No → Yes-but → the 'but' is protected."},
 {k:"casecard",id:"con-golaknath",line:"A family in Punjab lost its farmland and told Parliament: you cannot touch our fundamental rights."},
 {k:"reveal",h:"Parliament replies",hint:"Tap",items:[
  ["24th Amendment, 1971","Added 13(4) and 368(3): an amendment is not 'law' under Article 13. Parliament can amend any part."]]},
 {k:"word",w:"Basic structure",say:"",parts:[["basic","the base, the core"],["structure","the frame of a building"]],means:"The core features of the Constitution that Parliament cannot destroy, even by amendment — e.g. judicial review, federalism, secularism, democracy.",hook:"You can repaint and add rooms — but you cannot pull out the foundation."},
 {k:"casecard",id:"kesavananda",line:"Thirteen judges, five months of hearings, and a 7:6 decision that still limits Parliament."},
 {k:"casecard",id:"con-minerva",line:"A Bengaluru textile mill took on the 42nd Amendment — and won."},
 {k:"trap",wrong:"After Kesavananda, Parliament cannot amend fundamental rights at all.",right:"It can amend them. It only cannot damage the basic structure."},
 {k:"bucket",h:"Who said yes, who said no?",bins:["Parliament can amend rights","Parliament cannot"],items:[
  ["Shankari Prasad (1951)",0,"An amendment is not 'law'."],
  ["Golak Nath (1967)",1,"An amendment is 'law' under 13(2)."],
  ["Sajjan Singh (1965)",0,"Followed Shankari Prasad."]]},
 {k:"check",q:"Which case gave the basic structure doctrine?",o:["Kesavananda Bharati","Golak Nath"],a:0,
  yes:"Correct — 1973, 13 judges, 7:6.",no:"Not quite. Golak Nath said rights could not be amended at all."},
 {k:"exam",h:"Write this in your exam",line:"Judicial review is the power of courts to strike down unconstitutional laws and actions, under Articles 13, 32 and 226. In Shankari Prasad (1951) and Sajjan Singh (1965), Parliament could amend fundamental rights; Golak Nath (1967) held it could not. After the 24th Amendment (1971), Kesavananda Bharati (1973) held that Parliament can amend any part but not the basic structure. Minerva Mills (1980) held that judicial review and limited amending power are part of it.",tip:"Draw the four cases as a timeline."},
 {k:"end",h:"In one line",line:"Parliament can amend; courts guard the basic structure."}
]}

});
})(window);
