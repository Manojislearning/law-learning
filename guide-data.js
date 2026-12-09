/* Law Guide v91 — Student → Study → Law Guide (#guide).
   Four long beginner scrolls: law degrees, course and exam words, kinds of lawyers, courts and judges.
   Card kinds are the Lesson Scroll kinds. Plain text only. Checked 9 Dec 2026 against: KSLU 3-year LL.B. Regulations,
   Advocates Act 1961, Constitution of India (Arts 76, 124, 165, 217, 233), BNSS 2023 Ss 6–23, BCI announcements on the
   AIBE (Jan 2026), Supreme Court: Jitender @ Kalla (13 May 2025), Senior Advocate Guidelines 2026, All India Judges
   Association (20 May 2025) and Bhumika Trust (21 Aug 2026), Supreme Court Rules 2013 (Advocates-on-Record).
   Study help, not legal advice: eligibility rules change, so check the latest notification. */
(function(root){
"use strict";
root.LAW_GUIDE={
 checked:"9 Dec 2026",
 list:[
  {id:"guide-degrees",tag:"Part 1",minutes:7,title:"Kinds of law degrees in India",
   summary:"3-year LL.B., 5-year BA LL.B. and its cousins, NLUs and CLAT, LL.M., PhD, diplomas, and which degrees let you practise."},
  {id:"guide-terms",tag:"Part 2",minutes:7,title:"Course and exam words, made easy",
   summary:"Semester, unit, bare act, internal marks, hall ticket, backlog, moot court, clinical papers, viva, internship diary and more."},
  {id:"guide-lawyers",tag:"Part 3",minutes:8,title:"Kinds and levels of lawyers",
   summary:"From law graduate to advocate, AIBE, senior advocate and Advocate-on-Record, plus government lawyers like the Attorney General and Public Prosecutor."},
  {id:"guide-judges",tag:"Part 4",minutes:8,title:"Courts and judges, step by step",
   summary:"The court ladder from magistrate to Supreme Court, what each judge does, and how you can become a judge after your LL.B."}
 ]
};

var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═══════════ PART 1: DEGREES ═══════════ */
"guide-degrees":{title:"Kinds of law degrees in India",minutes:7,cards:[
 {k:"chapter",n:"Part 1",h:"Kinds of law degrees",p:"A map of every road into law, in simple words."},
 {k:"story",e:"🎒",h:"Three friends, three roads",lines:[
  "Asha finished Class 12 and joined a 5-year BA LL.B.",
  "You finished a degree first, so you joined the 3-year LL.B.",
  "Ravi already has an LL.B. and now studies LL.M.",
  "All three are on the road to law. Let us see each road."]},
 {k:"word",w:"LL.B.",say:"ell-ell-bee",parts:[["Legum","Latin: of laws"],["Baccalaureus","Latin: bachelor"]],means:"Bachelor of Laws, the first degree in law.",ex:"Why two Ls? In Latin, writing a letter twice shows plural. LL = laws.",hook:"LL.B. = Laws, Bachelor. LL.M. = Laws, Master."},
 {k:"reveal",h:"Who controls law degrees?",hint:"Tap each one",items:[
  ["Bar Council of India (BCI)","Sets the rules for law courses and approves colleges whose graduates can become advocates."],
  ["University","Teaches, holds exams and gives the degree. For you, that is KSLU, Hubballi."],
  ["Your college","An affiliated college of the university, like Sri Lakshmi Law College."]]},
 {k:"compare",h:"The two main roads",cols:["","3-year LL.B.","5-year integrated"],rows:[
  ["Join after","Any degree","Class 12 (PUC)"],
  ["Semesters","6","10"],
  ["Subjects","Only law","Law plus arts, business, commerce or science"],
  ["Degree","LL.B.","BA LL.B., BBA LL.B. and others"],
  ["Can practise?","Yes","Yes"]],tip:"Both lead to the same profession. The 3-year course is shorter because you already have a degree."},
 {k:"sort",h:"Cousins of the 5-year course",hint:"Tap each card",items:[
  ["📚","BA LL.B.","Law with arts subjects like political science, history and sociology."],
  ["💼","BBA LL.B.","Law with business management subjects."],
  ["🧾","B.Com. LL.B.","Law with commerce and accounts."],
  ["🔬","B.Sc. LL.B.","Law with science subjects. Useful for patents and technology law."],
  ["🏅","(Hons.)","Some universities add Hons. Extra special papers; the right to practise is the same."]]},
 {k:"big",e:"🏛️",h:"What is an NLU?",p:["National Law Universities are special law universities, one in many States.","In Karnataka, it is the National Law School of India University, Bengaluru."]},
 {k:"reveal",h:"Entrance exams",hint:"Tap each one",items:[
  ["CLAT","Common Law Admission Test, for most NLUs, for 5-year and LL.M. seats."],
  ["AILET","Entrance test of National Law University Delhi."],
  ["Other tests","Some private universities use their own tests or LSAT-India."],
  ["KSLU colleges","For the 3-year LL.B., KSLU rules say admission is strictly on merit."]]},
 {k:"big",e:"✅",h:"Who can join the 3-year LL.B.?",p:["A graduate in any subject.","KSLU rules ask for at least 45% marks, or 40% for SC and ST students."]},
 {k:"think",q:"You already have a B.Sc. degree. Should you join a 5-year B.Sc. LL.B. now?",a:"No. You already have a degree, so the 3-year LL.B. is the shorter road. The 5-year course is meant for students coming straight after Class 12."},
 {k:"big",e:"🔎",h:"Check before joining any college",p:["The college must be approved by the Bar Council of India for that year.","If it is not approved, its graduates may face trouble enrolling as advocates."]},
 {k:"trap",wrong:"An NLU degree is a higher degree than a KSLU degree.",right:"Both are LL.B. degrees. Both let you enrol as an advocate. NLUs are famous for placements, not for a higher rank of degree."},
 {k:"big",e:"📮",h:"Distance and online law degrees",p:["To practise as an advocate, the BCI wants a regular LL.B. with classes and attendance.","A distance or online LL.B. does not make you eligible to enrol as an advocate."]},
 {k:"big",e:"👍",h:"Good news for distance graduates",p:["A first degree by distance, followed by a regular LL.B., is fine.","In December 2026, the BCI said such graduates cannot be refused enrolment for that reason alone."]},
 {k:"check",q:"Meena did BA by distance and then a regular 3-year LL.B. Can she enrol as an advocate?",o:["Yes, her LL.B. is regular","No, her first degree was by distance"],a:0,
  yes:"Right. The LL.B. itself must be regular. Her BA by distance does not stop her.",no:"Not quite. The BCI said a distance first degree alone is no reason to refuse enrolment."},
 {k:"chapter",n:"After LL.B.",h:"Higher studies",p:"For teaching, research or deep expertise."},
 {k:"word",w:"LL.M.",say:"ell-ell-em",parts:[["Legum","of laws"],["Magister","master"]],means:"Master of Laws, a postgraduate degree after LL.B.",ex:"You pick one area, like constitutional law, criminal law or business law.",hook:"M for Master, after B for Bachelor."},
 {k:"reveal",h:"LL.M. rules to know",hint:"Tap each one",items:[
  ["Only after LL.B.","BCI rules say only law graduates can do an LL.M."],
  ["One or two years","BCI's 2020 rules want a two-year LL.M., but many NLUs still run one-year LL.M.s. Check before you join."],
  ["Not online","BCI says LL.M. in online, distance or part-time mode is not valid."]]},
 {k:"reveal",h:"Other studies",hint:"Tap each one",items:[
  ["PhD in law","Research degree after LL.M. Needed for senior teaching posts."],
  ["UGC NET or KSET","Tests to become an assistant professor, usually after LL.M."],
  ["Diplomas","Short courses like cyber law or IPR. They add skills but do not let you practise."]]},
 {k:"big",e:"✈️",h:"Foreign law degrees",p:["A law degree from abroad does not let you practise in India straight away.","The BCI asks foreign law graduates to pass its qualifying exam first."]},
 {k:"big",e:"📜",h:"Old name: B.L.",p:["Some older lawyers write B.L. after their name.","It is an older name for the Bachelor of Laws degree."]},
 {k:"check",q:"Which degree do you need before you can join an LL.M.?",o:["An LL.B.","Any degree"],a:0,
  yes:"Right. LL.M. is only for law graduates.",no:"Not quite. Under BCI rules, LL.M. is only after an LL.B."},
 {k:"exam",h:"Remember this",line:"LL.B. is the first law degree: 3 years after a degree or 5 years after Class 12. LL.M. and PhD come after it. Only a regular LL.B. lets you enrol as an advocate.",tip:"Bar Council of India sets the rules; the university gives the degree."},
 {k:"end",h:"In one line",line:"3-year or 5-year, the LL.B. is your key; LL.M. and PhD are for going deeper."}
]},

/* ═══════════ PART 2: COURSE AND EXAM WORDS ═══════════ */
"guide-terms":{title:"Course and exam words, made easy",minutes:7,cards:[
 {k:"chapter",n:"Part 2",h:"Words you hear in college",p:"Teachers use these words every day. Here is what they mean."},
 {k:"reveal",h:"The course",hint:"Tap each one",items:[
  ["Semester","Half of an academic year. KSLU semesters are 18 weeks long."],
  ["Paper or course","One subject, like Law of Torts. Sem 1 has five papers."],
  ["Unit","A part of a paper. Each KSLU paper has five units."],
  ["Syllabus","The official list of topics the university can ask in the exam."]]},
 {k:"compare",h:"Which book is which?",cols:["","What it is","Use it for"],rows:[
  ["Bare Act","The law itself, word for word, with no explanation","Exact section words"],
  ["Prescribed book","The textbook named in the syllabus","Main study"],
  ["Reference book","Extra books listed in the syllabus","Deeper reading"],
  ["Notes","Short summaries from teachers or seniors","Quick revision only"]],tip:"Bare Act for the words of the law; textbook for the meaning."},
 {k:"word",w:"Bare Act",say:"bear act",parts:[["Bare","nothing added"],["Act","a law made by Parliament or a State"]],means:"The text of a law with no comments or explanations.",ex:"A bare act of the Contract Act shows Section 2(a) exactly as Parliament wrote it.",hook:"Bare = nothing on it, like a bare wall."},
 {k:"chapter",n:"Exams",h:"How you are tested",p:"Two kinds of marks make up your result."},
 {k:"sort",h:"Two kinds of marks",hint:"Tap each card",items:[
  ["🏫","Internal assessment","Marks given by your college: internal tests, assignments, seminars and attendance."],
  ["🎓","University exam","The end-of-semester exam set by KSLU. Many Sem 1 papers are 80 marks."]]},
 {k:"big",e:"📝",h:"The KSLU 80-mark paper",p:["Three hours. One question from each of the five units.","Each question has a 10-mark essay and a 6-mark short note or problem, with choices."]},
 {k:"reveal",h:"Exam day words",hint:"Tap each one",items:[
  ["Hall ticket","Your entry pass for the exam. No hall ticket, no exam."],
  ["Register number","Your exam number. Write it, never your name, on the answer book."],
  ["Answer booklet","The book you write in. Do not tear pages or write your name inside."],
  ["Malpractice","Copying or carrying chits. It can cancel your exam."]]},
 {k:"big",e:"🙋",h:"Attendance and the hall ticket",p:["Without enough attendance, you do not get the hall ticket.","The college asks for 75%. KSLU rules let the Principal allow a student with at least 65%, for written reasons."]},
 {k:"think",q:"The college holds back your hall ticket. What are the usual reasons?",a:"Low attendance, internal tests or assignments not done, or admission documents and fees still pending. Fix these early, not in exam week."},
 {k:"big",e:"🗣️",h:"Medium of the exam",p:["You may write the whole paper in English or the whole paper in Kannada.","Kannada-medium students also write one compulsory English paper."]},
 {k:"word",w:"Condonation",say:"con-doe-NAY-shun",parts:[["condone","to forgive"]],means:"Allowing a small shortage, like low attendance, for a good reason.",ex:"Sick for three weeks with a doctor's certificate? You may ask for condonation.",hook:"Condone = forgive a little gap."},
 {k:"reveal",h:"After the results",hint:"Tap each one",items:[
  ["Pass","At least the minimum marks in a paper."],
  ["Backlog","A paper you failed. You write it again in a later exam."],
  ["Promotion","KSLU moves you to the next semester even with a backlog."],
  ["Revaluation","Asking the university to check your answer book again, for a fee."]]},
 {k:"big",e:"⏳",h:"Time limit",p:["Finish all papers within six years of admission.","After that, KSLU gives two more chances in a row."]},
 {k:"sort",h:"Your class at the end",hint:"Tap each card",items:[
  ["🥇","Distinction","70% and above."],
  ["🥈","First Class","60% to below 70%."],
  ["🥉","Second Class","50% to below 60%."],
  ["✔️","Pass Class","40% to below 50%."]]},
 {k:"chapter",n:"Practical work",h:"Learning by doing",p:"Law school is not only exams."},
 {k:"reveal",h:"Moot court words",hint:"Tap each one",items:[
  ["Moot court","A pretend court where students argue a made-up case before judges."],
  ["Moot proposition","The made-up case facts you are given."],
  ["Memorial","The written argument you submit, for one side."],
  ["Oralist","The student who argues in front of the judges."],
  ["Researcher","The student who finds laws and cases for the team."]]},
 {k:"big",e:"🩺",h:"Clinical papers",p:["Practical papers in the LL.B. course.","They train you in professional ethics, ways to settle disputes, drafting, and moot court with internship."]},
 {k:"reveal",h:"More practical words",hint:"Tap each one",items:[
  ["Internship","Working with lawyers, courts or NGOs. KSLU needs at least 12 weeks in the course."],
  ["Internship diary","Your daily record of the internship. It is marked in the final semester."],
  ["Viva voce","An oral exam: teachers ask, you answer by speaking."],
  ["Seminar","You study a topic and present it to the class."],
  ["Legal aid camp","Students teach villagers about their legal rights."]]},
 {k:"word",w:"Viva voce",say:"VEE-vah VOH-chay",parts:[["viva","living"],["voce","voice"]],means:"An exam you answer by speaking, not writing.",ex:"In Sem 5, the drafting paper ends with a 10-mark viva.",hook:"Viva voce = with the living voice."},
 {k:"big",e:"🎓",h:"At the very end",p:["Provisional degree certificate: proof you passed, until the final certificate comes.","Convocation: the ceremony where the university gives degrees."]},
 {k:"check",q:"You failed one Sem 1 paper. What happens?",o:["You go to Sem 2 and write it again later","You must repeat the whole of Sem 1"],a:0,
  yes:"Right. It becomes a backlog. You move up and clear it in a later exam.",no:"Not quite. KSLU promotes you; the failed paper is a backlog you clear later."},
 {k:"check",q:"Which book shows the exact words of Section 73 of the Contract Act?",o:["The bare act","Seniors' notes"],a:0,
  yes:"Right. The bare act has the exact words of the law.",no:"Not quite. Notes can be wrong; the bare act has the exact words."},
 {k:"exam",h:"Remember this",line:"Each paper has five units. Your result is internal marks plus the university exam. Keep attendance for the hall ticket, clear backlogs early, and do 12 weeks of internship with a diary.",tip:"Open Student → Exam Pattern to see how a KSLU paper is set."},
 {k:"end",h:"In one line",line:"Know the words, and the college notices will start to make sense."}
]},

/* ═══════════ PART 3: LAWYERS ═══════════ */
"guide-lawyers":{title:"Kinds and levels of lawyers",minutes:8,cards:[
 {k:"chapter",n:"Part 3",h:"From student to senior",p:"How a law graduate becomes an advocate, and where the road can go."},
 {k:"trap",wrong:"Every law graduate is an advocate.",right:"A law graduate becomes an advocate only after enrolling with a State Bar Council."},
 {k:"reveal",h:"The rule book for lawyers",hint:"Tap each one",items:[
  ["Advocates Act, 1961","The main law on who can practise and how lawyers are controlled."],
  ["Bar Council of India","The national body. It sets rules and conducts the AIBE."],
  ["State Bar Council","Enrols advocates in each State. Ours is the Karnataka State Bar Council."]]},
 {k:"trap",wrong:"The Bar Council and the Bar Association are the same.",right:"The Bar Council is the official regulator made by law. A Bar Association is a club of lawyers at a court, like a union."},
 {k:"chapter",n:"Becoming an advocate",h:"Three steps",p:"Degree, enrolment, bar exam."},
 {k:"sort",h:"The three steps",hint:"Tap each step",items:[
  ["1️⃣","LL.B. degree","Finish a regular LL.B. from a BCI-approved college."],
  ["2️⃣","Enrolment","Apply to the State Bar Council. Your name goes on its roll."],
  ["3️⃣","AIBE","Pass the All India Bar Examination to get your Certificate of Practice."]]},
 {k:"word",w:"AIBE",say:"A-I-B-E",parts:[["All India","for the whole country"],["Bar Examination","test for lawyers"]],means:"The Bar Council of India's exam that every new advocate must pass to practise.",ex:"Pass it and you get a Certificate of Practice.",hook:"No AIBE, no regular practice."},
 {k:"big",e:"🆕",h:"AIBE news (2026)",p:["The BCI told the Supreme Court in January 2026 that the AIBE will be held twice a year.","Final-semester students may sit for it, if they then clear their final exams."]},
 {k:"word",w:"Enrolment",say:"en-ROLL-ment",parts:[["en","put in"],["roll","the list"]],means:"Getting your name entered on the State Bar Council's list of advocates.",ex:"You get an enrolment number, like KAR/1234/2029.",hook:"Enrol = put your name on the roll."},
 {k:"compare",h:"Same person, many names",cols:["Word","Meaning in India"],rows:[
  ["Lawyer","Anyone trained in law. A general word."],
  ["Advocate","A lawyer enrolled with a Bar Council who can argue in court."],
  ["Counsel","The advocate who argues a case for a client."],
  ["Vakil","Old word for advocate, still used in villages."],
  ["Barrister","Qualified in England. In India, they practise as advocates."]],tip:"In Indian courts, the legal title is Advocate."},
 {k:"trap",wrong:"A power of attorney holder is a kind of lawyer.",right:"A power of attorney only lets a person act for someone, like signing papers. It does not make anyone a lawyer."},
 {k:"word",w:"Vakalatnama",say:"vuh-KAA-lut-naa-maa",parts:[["vakalat","acting for someone"],["nama","document"]],means:"The paper a client signs to let an advocate act for them in a case.",ex:"No vakalatnama, no right to appear for that client.",hook:"Vakalat = authority, nama = paper."},
 {k:"chapter",n:"Levels at the Bar",h:"Climbing up",p:"Years of work and skill take you higher."},
 {k:"sort",h:"From junior to senior",hint:"Tap each card",items:[
  ["🌱","Junior advocate","Works in a senior's office. Learns drafting, filing and court practice."],
  ["🧑‍⚖️","Independent advocate","Has their own clients and office."],
  ["⭐","Senior Advocate","A title given by the Supreme Court or a High Court for great ability and standing."]]},
 {k:"big",e:"⭐",h:"Senior Advocate",p:["Given under Section 16 of the Advocates Act, with the advocate's consent.","A Senior Advocate argues with another advocate on record and does not draft pleadings."]},
 {k:"big",e:"🆕",h:"How seniors are chosen now",p:["In May 2025, the Supreme Court stopped the points-and-interview system.","In February 2026, it published new Senior Advocate Guidelines."]},
 {k:"word",w:"Advocate-on-Record",say:"ad-vo-kut on REK-ord",parts:[["AOR","short form"]],means:"The only kind of advocate who can file cases and act for parties in the Supreme Court.",ex:"Others can argue there, but an AOR must file the case.",hook:"AOR = the one on the Supreme Court's record."},
 {k:"reveal",h:"How to become an AOR",hint:"Tap each step",items:[
  ["4 years","Practise as an advocate for at least four years."],
  ["1 year training","Train under an AOR with at least ten years as an AOR."],
  ["Exam","Pass the AOR exam held by the Supreme Court. It is known to be very hard."]]},
 {k:"chapter",n:"Government lawyers",h:"Lawyers for the State",p:"The government also needs advocates."},
 {k:"reveal",h:"For the whole country",hint:"Tap each one",items:[
  ["Attorney General of India","The top law officer of India (Article 76). Advises the Union Government."],
  ["Solicitor General","Second law officer. Helps the Attorney General."],
  ["Additional Solicitors General","Help the Solicitor General in the Supreme Court and High Courts."]]},
 {k:"reveal",h:"For the State",hint:"Tap each one",items:[
  ["Advocate General","The top law officer of a State, like Karnataka (Article 165)."],
  ["Public Prosecutor","Argues criminal cases for the State in the Sessions Court."],
  ["Assistant Public Prosecutor","Argues criminal cases for the State in the magistrate courts."],
  ["Government Pleader","Argues civil cases for the government."]]},
 {k:"trap",wrong:"The Public Prosecutor works for the police and must win at any cost.",right:"The Public Prosecutor works for the State and justice. They must be fair, even to the accused."},
 {k:"sort",h:"Other paths with an LL.B.",hint:"Tap each card",items:[
  ["🏢","Corporate lawyer","Works in a company's legal team (in-house counsel) or a law firm."],
  ["🤝","Legal aid lawyer","Helps poor people through the Legal Services Authority."],
  ["✍️","Notary","Attests documents and signatures. Appointed by the government after years of practice."],
  ["🎓","Teacher or researcher","Teaches law after LL.M. and NET."],
  ["⚖️","Judge","Joins the judiciary through an exam. See Part 4."]]},
 {k:"check",q:"Who must file a case in the Supreme Court?",o:["An Advocate-on-Record","Any Senior Advocate"],a:0,
  yes:"Right. Only an AOR can file and act for a party there.",no:"Not quite. A Senior Advocate argues, but an AOR files."},
 {k:"check",q:"You finish your LL.B. and enrol. What else do you need to practise regularly?",o:["Pass the AIBE","Become a Senior Advocate"],a:0,
  yes:"Right. The AIBE gives you the Certificate of Practice.",no:"Not quite. Senior designation comes much later. First you pass the AIBE."},
 {k:"exam",h:"Remember this",line:"LL.B., then enrolment with the State Bar Council, then the AIBE. Advocates grow from junior to independent to Senior Advocate (Section 16). Only an Advocate-on-Record files in the Supreme Court.",tip:"Bar Council = regulator; Bar Association = lawyers' club."},
 {k:"end",h:"In one line",line:"Degree, enrol, pass the AIBE, then build your name step by step."}
]},

/* ═══════════ PART 4: COURTS AND JUDGES ═══════════ */
"guide-judges":{title:"Courts and judges, step by step",minutes:8,cards:[
 {k:"chapter",n:"Part 4",h:"The court ladder",p:"India has one connected system of courts, like a pyramid."},
 {k:"sort",h:"From top to bottom",hint:"Tap each level",items:[
  ["🏛️","Supreme Court","The highest court of India, in New Delhi."],
  ["🏢","High Court","The top court of a State. Ours sits in Bengaluru."],
  ["🏠","District courts","Civil and criminal courts in every district."],
  ["🪑","Magistrate courts","Courts for smaller criminal cases."]]},
 {k:"chapter",n:"Supreme Court",h:"The top of the ladder",p:"Its decisions bind every court in India."},
 {k:"reveal",h:"Supreme Court facts",hint:"Tap each one",items:[
  ["Strength","34 judges in all: the Chief Justice of India and 33 others."],
  ["Chief Justice","Justice Surya Kant is the Chief Justice of India now."],
  ["Retirement","Judges retire at 65."],
  ["Who can be a judge","Five years as a High Court judge, ten years as a High Court advocate, or a distinguished jurist (Article 124)."]]},
 {k:"word",w:"Collegium",say:"kuh-LEE-jee-um",parts:[["college","a group working together"]],means:"The group of senior-most judges that recommends who becomes a judge of the Supreme Court and High Courts.",ex:"For the Supreme Court, it is the Chief Justice and the four senior-most judges.",hook:"Collegium = colleagues choosing colleagues."},
 {k:"chapter",n:"High Court",h:"The top of the State",p:"Every State has a High Court, or shares one."},
 {k:"reveal",h:"Karnataka High Court",hint:"Tap each one",items:[
  ["Main seat","Bengaluru."],
  ["Permanent benches","Dharwad and Kalaburagi, so north Karnataka need not travel to Bengaluru."],
  ["Strength","62 judges sanctioned, including additional judges."],
  ["Retirement","High Court judges retire at 62."]]},
 {k:"big",e:"📏",h:"Who can be a High Court judge?",p:["Ten years in a judicial office, or ten years as an advocate of a High Court (Article 217).","They are appointed on the collegium's recommendation."]},
 {k:"compare",h:"Benches",cols:["Bench","Judges","Used for"],rows:[
  ["Single bench","1","Most ordinary cases"],
  ["Division bench","2","Appeals and important cases"],
  ["Full bench","3 or more","Settling a conflict between earlier decisions"],
  ["Constitution bench","5 or more","Big questions on the Constitution"]],tip:"More judges, bigger question."},
 {k:"chapter",n:"District level",h:"Where most cases begin",p:"Every district has civil and criminal courts."},
 {k:"sort",h:"Civil side (property, money, family)",hint:"Tap each card",items:[
  ["🔝","District Judge","The senior-most judge of the district. Hears big cases and appeals."],
  ["🔼","Senior Civil Judge","Hears bigger civil cases."],
  ["🔽","Civil Judge (Junior Division)","The first post in judicial service. Hears smaller civil cases."]]},
 {k:"sort",h:"Criminal side (BNSS, 2023)",hint:"Tap each card",items:[
  ["🔝","Sessions Judge","Tries the most serious crimes, like murder. The District Judge is also the Sessions Judge."],
  ["⚖️","Chief Judicial Magistrate","Heads the magistrates of a district. Can give up to 7 years."],
  ["🔼","Judicial Magistrate First Class","Can give up to 3 years and a fine up to ₹50,000."],
  ["🔽","Judicial Magistrate Second Class","Can give up to 1 year and a fine up to ₹10,000."]]},
 {k:"big",e:"🗑️",h:"Gone under BNSS",p:["The BNSS removed Metropolitan Magistrates and Assistant Sessions Judges.","Now cities and villages have the same kinds of magistrates."]},
 {k:"big",e:"🪪",h:"One judge, two hats",p:["In Karnataka, a court board may say 'Civil Judge and JMFC'.","The same judge hears civil cases and also works as a magistrate."]},
 {k:"trap",wrong:"A Tahsildar or Deputy Commissioner acting as Executive Magistrate is a judge.",right:"Executive Magistrates are government officers who keep public order. They are not judges and do not try crimes."},
 {k:"reveal",h:"Special courts and bodies",hint:"Tap each one",items:[
  ["Family Court","Divorce, maintenance and custody cases."],
  ["Consumer Commission","District, State and National levels, for consumer complaints."],
  ["Motor Accident Claims Tribunal","Compensation for road accidents."],
  ["Lok Adalat","People's court that settles cases by agreement, quickly and free."]]},
 {k:"chapter",n:"Becoming a judge",h:"Your road to the bench",p:"You can join as a judge after your LL.B."},
 {k:"big",e:"📝",h:"The Civil Judge exam",p:["The High Court holds the exam for Civil Judge (Junior Division).","It usually has a preliminary exam, a main written exam and an interview."]},
 {k:"story",e:"🔄",h:"The practice rule keeps changing",lines:[
  "2002: fresh law graduates could write the exam.",
  "May 2025: the Supreme Court said you need 3 years of practice first.",
  "August 2026: the Supreme Court reduced it to 1 year of actual practice."]},
 {k:"reveal",h:"The rule after August 2026",hint:"Tap each one",items:[
  ["Till 31 March 2027","Fresh graduates can apply. If selected, they do 1 year academy training and 1 year law clerkship."],
  ["From 1 April 2027","You need at least one year of actual practice as an advocate."],
  ["LL.M. does not count","A postgraduate degree is not treated as practice."]]},
 {k:"big",e:"🧭",h:"What it means for you",p:["You will finish your LL.B. around 2029.","Plan to practise at least one year before the Civil Judge exam, unless the rule changes again."]},
 {k:"reveal",h:"Higher judicial posts",hint:"Tap each one",items:[
  ["District Judge (direct)","Advocates with at least 7 years of practice can apply (Article 233)."],
  ["District Judge (promotion)","Civil judges move up by seniority and by a department exam."],
  ["High Court judge","From senior district judges or senior advocates, through the collegium."]]},
 {k:"compare",h:"Words for judges",cols:["Word","Used for"],rows:[
  ["Justice","Judges of the Supreme Court and High Courts"],
  ["Judge","District and civil court judges"],
  ["Magistrate","Judges of criminal magistrate courts"],
  ["Hon'ble","Short for honourable, a polite title"]],tip:"Justice Surya Kant, but District Judge Ramesh."},
 {k:"check",q:"Which court tries a murder case first?",o:["Sessions Court","Judicial Magistrate Second Class"],a:0,
  yes:"Right. Serious crimes like murder are tried by the Sessions Court.",no:"Not quite. A second-class magistrate can give only up to 1 year. Murder goes to the Sessions Court."},
 {k:"check",q:"From April 2027, what do you need before the Civil Judge exam?",o:["At least one year of practice","Three years of practice"],a:0,
  yes:"Right. The Supreme Court reduced it to one year of actual practice in August 2026.",no:"Not quite. That was the May 2025 rule. It is now one year."},
 {k:"exam",h:"Remember this",line:"Supreme Court (34 judges, retire at 65), High Courts (retire at 62), District Judge and Sessions Judge, Civil Judges, and Judicial Magistrates of the first and second class under BNSS.",tip:"Rules on practice for the Civil Judge exam change; check the latest notification."},
 {k:"end",h:"In one line",line:"Magistrate to Supreme Court is one ladder, and an LL.B. lets you climb it as a lawyer or a judge."}
]}

});
})(typeof window==="object"?window:globalThis);
