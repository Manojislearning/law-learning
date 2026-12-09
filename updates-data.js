/* Updates & Rules v88 — Student → Updates & Rules (#updates).
   LAW_UPDATES.list: one card per update, newest first, with a short summary and the scroll that explains it.
   The scrolls use the Lesson Scroll card kinds (big, story, reveal, sort, check, exam, end) and are added to
   LESSON_SCROLLS under "upd-" ids, so they open full-screen like lesson scrolls but do not appear in Games.
   Sources: college class group (Sep–Dec 2026), KSLU calendar 2026–27, KSLU 3-year LL.B. Regulations (2009) and
   Second Amendment (2015), KSLU circular 2555(A) of 12.03.2026, KSLU 3-year LL.B. syllabus (Sem I, with BNS).
   Plain text only. Study help, not legal advice: check the original notice when it matters. */
(function(root){
"use strict";
root.LAW_UPDATES={
 checked:"2026-12-09",
 list:[
  {id:"upd-college",when:"8 Dec 2026",tag:"College",title:"College notices, Sem 1",
   summary:"Attendance is checked every month. Internal tests are compulsory. Kannada medium means an extra English paper. Notes are in five Google Classrooms.",
   source:"SLLC class group, 10 Sep – 8 Dec 2026"},
  {id:"upd-calendar",when:"9 Dec 2026",tag:"KSLU",title:"KSLU calendar 2026–27",
   summary:"Odd semester classes end on 28 Jan 2027. Exams, valuation and results fall between 29 Jan and 14 Mar 2027. Sem 2 starts on 15 Mar 2027.",
   source:"KSLU academic calendar 2026–27"},
  {id:"upd-cases",when:"9 Dec 2026",tag:"App",title:"13 new offer and acceptance cases",
   summary:"Harvey v Facey, Hyde v Wrench, Adams v Lindsell and ten more are now in the Case Book, each with facts, held and an exam line.",
   source:"Class list: Offer and Acceptance, 20 cases"},
  {id:"upd-syllabus",when:"9 Dec 2026",tag:"Syllabus",title:"Sem 1 syllabus check",
   summary:"Your five papers and the English paper match the KSLU syllabus in the app. Two points to watch: Consumer Protection Act 2019 and the 2018 Specific Relief changes.",
   source:"KSLU 3-year LL.B. syllabus, Sem I (with BNS)"},
  {id:"upd-circular",when:"12 Mar 2026",tag:"KSLU",title:"New Labour Codes and Drafting syllabus",
   summary:"Labour Law I and II are now Labour and Industrial Law I and II, taught from the four new Labour Codes. The Sem 5 drafting paper now includes legislative and plain-language drafting.",
   source:"KSLU circular 2555(A), 12 Mar 2026"},
  {id:"upd-rules",when:"2009, amended 2015",tag:"Rules",title:"KSLU rules for the 3-year LL.B.",
   summary:"Six semesters of 18 weeks. 12 weeks of internship in the course. Attendance needed to sit exams. Finish in 6 years, plus 2 extra attempts.",
   source:"KSLU Regulations, 3-year LL.B. (2009) and Second Amendment (2015)"}
 ]
};

var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

"upd-college":{title:"College notices, Sem 1",minutes:3,cards:[
 {k:"big",e:"📣",h:"What the college told us",p:["From 10 September to 8 December 2026.","Only study things. No fees, uniform or festivals."]},
 {k:"big",e:"🕘",h:"Classes",p:["Classes run from 9:00 AM to 2:45 PM.","Be in your seat by 8:55 AM."]},
 {k:"reveal",h:"Attendance rules",hint:"Tap each one",items:[
  ["Monthly check","Your attendance percentage is shared every month."],
  ["Below 75%","You must sit in the library after class hours to become eligible for the exam."],
  ["Saturday classes","Revision classes for irregular students. Missing all of them can lead to cancelled admission."],
  ["Hall ticket","No minimum attendance means no hall ticket for the university exam."]]},
 {k:"check",q:"Your attendance is 70%. What does the college ask you to do?",o:["Sit in the library after class hours","Nothing, 70% is enough"],a:0,
  yes:"Right. Below 75%, the college asks you to make up hours in the library.",no:"Not quite. The college has set 75%. Below that, you sit in the library after class."},
 {k:"big",e:"📝",h:"Internal tests",p:["Internal tests are compulsory.","The timetable was posted as an image on 28 November. Check the class group."]},
 {k:"sort",h:"Exam medium",hint:"Tap each card",items:[
  ["🇬🇧","English medium","Give your correct full name to Dhanya ma'am."],
  ["🟡","Kannada medium","You must also write a compulsory English paper and attend English classes."]]},
 {k:"reveal",h:"Where the notes are",hint:"Tap each one",items:[
  ["Google Classrooms","One each for Constitution, Contract, Torts, Family Law and BNS."],
  ["Kannada notes","Shared for all five papers. Use them only as extra reading with the textbook."],
  ["Assignment","Keep the Constitution assignment in a separate book."]]},
 {k:"story",e:"⚖️",h:"Moot court",lines:["You got a moot proposition, a sample memorial and video guides.","The preliminary round was on Monday 7 December."]},
 {k:"big",e:"🗂️",h:"Admission papers",p:["KSLU approves each admission.","It needs your original documents and degree marks card, and 50% of the fee paid.","If anything is pending, ask the office."]},
 {k:"exam",h:"Remember this",line:"Attend at least 75% of classes, write every internal test, choose your exam medium, and keep your documents complete.",tip:"Check the class group for the internal test timetable."},
 {k:"end",h:"In one line",line:"Attendance, internals, exam medium and documents decide whether you can sit the exam."}
]},

"upd-calendar":{title:"KSLU calendar 2026–27",minutes:2,cards:[
 {k:"big",e:"📅",h:"The year in two halves",p:["An odd semester and an even semester.","After each one comes an exam window."]},
 {k:"reveal",h:"Odd semester (your Sem 1)",hint:"Tap each one",items:[
  ["1 Oct 2026","Classes begin. Our college started earlier, on 16 September."],
  ["28 Jan 2027","Last day of classes."],
  ["29 Jan – 14 Mar 2027","Exams, valuation, internship and results."]]},
 {k:"reveal",h:"Even semester (your Sem 2)",hint:"Tap each one",items:[
  ["15 Mar 2027","College reopens and Sem 2 classes begin."],
  ["12 Jul 2027","Last day of classes."],
  ["13 Jul – 26 Aug 2027","Exams, valuation, internship and results."]]},
 {k:"check",q:"When do Sem 1 university exams happen?",o:["Between 29 Jan and 14 Mar 2027","In December 2026"],a:0,
  yes:"Right. The exact dates come later in the KSLU timetable.",no:"Not quite. They fall in the window from 29 January to 14 March 2027."},
 {k:"big",e:"⏳",h:"Plan backwards",p:["Classes end on 28 January.","Finish your syllabus and revise before that."]},
 {k:"exam",h:"Remember this",line:"Odd semester: 1 Oct to 28 Jan, exams 29 Jan to 14 Mar. Even semester: 15 Mar to 12 Jul, exams 13 Jul to 26 Aug.",tip:"Open Law Calendar to see how many days are left."},
 {k:"end",h:"In one line",line:"Classes till 28 January, then exams; Sem 2 from 15 March."}
]},

"upd-cases":{title:"13 new offer and acceptance cases",minutes:3,cards:[
 {k:"big",e:"📚",h:"Your list had 20 cases",p:["The app already had 6 of them.","One was listed twice.","The other 13 are now in the Case Book."]},
 {k:"big",e:"🧭",h:"The path of a contract",p:["Offer, then knowledge, then acceptance, then communication.","An offer can also end by revocation or lapse."]},
 {k:"sort",h:"Is it really an offer?",hint:"Tap each case",items:[
  ["💬","Harvey v Facey","Telling the lowest price is only information, not an offer."],
  ["🔨","Harris v Nickerson","An advertisement of an auction is only an invitation to offer."],
  ["🛒","Pharmaceutical Society v Boots","Goods on a shelf are an invitation; the customer makes the offer at the till."]]},
 {k:"sort",h:"How acceptance works",hint:"Tap each case",items:[
  ["↩️","Hyde v Wrench","A counter-offer kills the first offer. You cannot go back to it."],
  ["🤝","Brogden v Metropolitan Railway","Acting on the terms can be acceptance, even without signing."],
  ["🙊","Powell v Lee","News from someone without authority is not acceptance."],
  ["🐴","Felthouse v Bindley","Silence is not acceptance."]]},
 {k:"sort",h:"Post and revocation",hint:"Tap each case",items:[
  ["📮","Adams v Lindsell","Acceptance by post is complete when it is posted."],
  ["✉️","Byrne v Van Tienhoven","Taking back an offer works only when the other side receives it."],
  ["📞","Bhagwandas Kedia","On the phone, acceptance is complete where it is heard."]]},
 {k:"sort",h:"When an offer ends",hint:"Tap each case",items:[
  ["⌛","Ramsgate Hotel v Montefiore","An offer lapses if not accepted in a reasonable time."],
  ["🏠","Dickinson v Dodds","An offer can be withdrawn before acceptance, even if promised open."],
  ["🔑","Errington v Errington","Once the other side starts performing, a unilateral offer cannot be withdrawn."]]},
 {k:"sort",h:"Auctions and intention",hint:"Tap each case",items:[
  ["✋","Payne v Cave","A bid can be withdrawn before the hammer falls."],
  ["🐎","Warlow v Harrison","'Without reserve' means the auctioneer must sell to the highest real bidder."],
  ["📄","Rose and Frank v Crompton","Businesses can say clearly that an agreement is not legally binding."]]},
 {k:"check",q:"Ravi offers his bike for ₹20,000. Suma replies, 'I will pay ₹18,000.' Ravi says no. Can Suma now accept ₹20,000?",o:["No, her counter-offer ended the offer","Yes, the first offer is still open"],a:0,
  yes:"Right. That is Hyde v Wrench. Her counter-offer rejected the first offer.",no:"Not quite. Her counter-offer rejected the first offer (Hyde v Wrench)."},
 {k:"big",e:"🇮🇳",h:"Careful in India",p:["Dickinson v Dodds is an English case.","Section 6(1) of our Contract Act speaks of notice of revocation by the proposer.","So write the Indian section next to the case."]},
 {k:"exam",h:"Exam pattern",line:"Case name, facts, issue, held, rule, then the Indian section, then apply it to the problem.",tip:"Sections 2(a), 2(b), 3 to 9 of the Contract Act cover offer, acceptance and revocation."},
 {k:"end",h:"In one line",line:"Open the Case Book and read each new case: facts, held and the exam line."}
]},

"upd-syllabus":{title:"Sem 1 syllabus check",minutes:3,cards:[
 {k:"big",e:"✅",h:"Checked against the KSLU syllabus",p:["The app was compared with the KSLU 3-year LL.B. syllabus you shared.","All Sem 1 topics are in the app."]},
 {k:"reveal",h:"Your Sem 1 papers",hint:"Tap each one",items:[
  ["1. Constitutional Law I","Preamble, citizenship, Articles 12 to 32, Directive Principles and Fundamental Duties."],
  ["2. Contract I","Offer to discharge, damages, quasi-contracts, and the Specific Relief Act."],
  ["3. Law of Torts","General principles, defences, negligence, nuisance, consumer law and Motor Vehicles Act."],
  ["4. Family Law I","Hindu law: marriage, joint family, succession, guardianship and adoption."],
  ["5. Criminal Law I","Bharatiya Nyaya Sanhita, 2023: general principles to offences against property."],
  ["6. English","Only for students who write exams in Kannada."]]},
 {k:"big",e:"🔁",h:"BNS replaced IPC",p:["From 2024–25, the Criminal Law I paper is the Bharatiya Nyaya Sanhita, 2023.","Do not learn old IPC section numbers as BNS numbers."]},
 {k:"big",e:"🛒",h:"Watch point: Torts Unit V",p:["The syllabus still says Consumer Protection Act, 1986.","The law in force now is the Consumer Protection Act, 2019. Learn the 2019 Act."]},
 {k:"big",e:"📜",h:"Watch point: Contract Unit V",p:["Specific Relief Act, Sections 9 to 16, 21, 24 and 36 to 42.","The 2018 amendment changed Sections 10, 14 and 20. The app's lessons mention this."]},
 {k:"check",q:"You write your exams in English. Do you have to write the English paper?",o:["No, it is for Kannada-medium students","Yes, everyone writes it"],a:0,
  yes:"Right. The sixth paper is only for those who write in Kannada.",no:"Not quite. The English paper is only for Kannada-medium students."},
 {k:"reveal",h:"Prescribed books",hint:"Tap each one",items:[
  ["Constitution","V. N. Shukla; M. P. Jain."],
  ["Contract","Avtar Singh, Law of Contract and Specific Relief."],
  ["Torts","Ratanlal and Dhirajlal, The Law of Torts."],
  ["Hindu Law","Paras Diwan, Modern Hindu Law."],
  ["BNS","Kenny's Outlines; Ratanlal and Dhirajlal on BNS."]]},
 {k:"exam",h:"Remember this",line:"Sem 1 has five papers, plus English for Kannada-medium students. Study BNS, not IPC, and the Consumer Protection Act, 2019.",tip:"Open Student → Syllabus for every unit."},
 {k:"end",h:"In one line",line:"The app covers the full Sem 1 syllabus; watch the two updated Acts."}
]},

"upd-circular":{title:"New Labour Codes and Drafting syllabus",minutes:3,cards:[
 {k:"big",e:"📨",h:"KSLU circular, 12 March 2026",p:["Number 2555(A).","It changes three papers you will study later."]},
 {k:"big",e:"🏭",h:"Why the change?",p:["From 21 November 2025, 29 central labour laws were joined into four new Labour Codes.","So the labour papers were rewritten."]},
 {k:"reveal",h:"New names",hint:"Tap each one",items:[
  ["Labour Law I","Now Labour and Industrial Law I. For you: Sem 2."],
  ["Labour Law II","Now Labour and Industrial Law II. For you: Sem 3."]]},
 {k:"reveal",h:"Labour and Industrial Law I (Sem 2)",hint:"Tap each unit",items:[
  ["Unit I","Industrial relations and the move to the new Codes."],
  ["Unit II","Settling disputes: conciliation, arbitration, labour courts, strikes, lock-outs, lay-off and retrenchment."],
  ["Unit III","Trade unions and collective bargaining."],
  ["Unit IV","Standing orders: the service rules of a workplace."],
  ["Unit V","Wages: equal pay, minimum wages, payment of wages and bonus."]]},
 {k:"reveal",h:"Labour and Industrial Law II (Sem 3)",hint:"Tap each unit",items:[
  ["Units I to III","Social Security Code: compensation for injury, ESI, maternity benefit, provident fund and gratuity."],
  ["Unit IV","Safety and working conditions code, plus gig and platform workers."],
  ["Unit V","Contract labour, migrant workers and construction workers."]]},
 {k:"check",q:"In which semester will you study Labour and Industrial Law I?",o:["Sem 2","Sem 1"],a:0,
  yes:"Right. It is a Sem 2 paper for the 3-year LL.B.",no:"Not quite. It is a Sem 2 paper, from March 2027 for you."},
 {k:"big",e:"✍️",h:"Drafting paper (Sem 5)",p:["Drafting, Pleading and Conveyance now also teaches legislative drafting and plain-language drafting.","This follows a Bar Council of India circular of 13 December 2025."]},
 {k:"sort",h:"How it is marked",hint:"Tap each card",items:[
  ["📝","Drafting and pleadings","15 exercises, 45 marks. At least 5 are legislative drafting."],
  ["🏠","Conveyancing","15 exercises, 45 marks. At least 5 use plain language."],
  ["🎤","Viva","10 marks, by the Principal and the course teacher."]]},
 {k:"exam",h:"Remember this",line:"Labour papers now follow the four Labour Codes in force from 21 November 2025; the Sem 5 drafting paper adds legislative and plain-language drafting.",tip:"Exercises are handwritten on one side of bond paper, bound and certified."},
 {k:"end",h:"In one line",line:"Nothing changes in Sem 1; Sem 2, 3 and 5 papers are updated."}
]},

"upd-rules":{title:"KSLU rules for the 3-year LL.B.",minutes:3,cards:[
 {k:"big",e:"🎓",h:"The KSLU rule book",p:["KSLU Regulations for the 3-year LL.B., in force from 2009–10.","Amended in 2015."]},
 {k:"reveal",h:"The course",hint:"Tap each one",items:[
  ["3 years","Six semesters, two in each year."],
  ["18 weeks","Each semester is 18 weeks long."],
  ["30 hours a week","At least 30 class hours a week, with tutorials, moot court and seminars."],
  ["Each paper","4 class hours and 1 hour of tutorial or moot court every week."]]},
 {k:"reveal",h:"Internship",hint:"Tap each one",items:[
  ["12 weeks","At least 12 weeks in the whole course."],
  ["Not more than 4 weeks","No internship of more than 4 weeks at a stretch in a year."],
  ["Once with advocates","At least once with trial and appellate advocates."],
  ["Diary","Keep an internship diary. It is marked in the final semester's clinical paper."]]},
 {k:"big",e:"🗣️",h:"Medium",p:["Classes are in English.","You may write exams in English or Kannada."]},
 {k:"big",e:"🙋",h:"Attendance",p:["You need minimum attendance in each paper to sit its exam.","Our copy of the rule is hard to read, so follow the college's 75%.","Below that, the Principal may allow you only if you have at least 65%."]},
 {k:"check",q:"You fail one paper in Sem 1. Can you go on to Sem 2?",o:["Yes, you are still promoted","No, you must repeat Sem 1"],a:0,
  yes:"Right. You move up and clear the paper in a later attempt.",no:"Not quite. KSLU promotes you even if you fail a paper."},
 {k:"reveal",h:"Time limit",hint:"Tap each one",items:[
  ["6 years","Finish the whole course within six years of admission."],
  ["2 more attempts","The 2015 amendment gives two more consecutive attempts after that."]]},
 {k:"sort",h:"Your class (result)",hint:"Tap each card",items:[
  ["🥇","70% and above","First Class with Distinction."],
  ["🥈","60% to below 70%","First Class."],
  ["🥉","50% to below 60%","Second Class."],
  ["✔️","40% to below 50%","Pass Class."]]},
 {k:"exam",h:"Remember this",line:"Six semesters of 18 weeks, 12 weeks of internship, attendance to sit exams, promotion even with a failed paper, and 6 years plus 2 attempts to finish.",tip:"Start your internship diary from your first internship."},
 {k:"end",h:"In one line",line:"Attend, intern 12 weeks, and finish within 6 years."}
]}

});
})(typeof window==="object"?window:globalThis);
