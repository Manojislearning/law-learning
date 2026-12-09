/* Updates & Rules v88 — Student → Updates & Rules (#updates).
   LAW_UPDATES.list: one card per update, newest first, with a short summary and the scroll that explains it.
   The scrolls use the Lesson Scroll card kinds (big, story, reveal, sort, check, exam, end) and are added to
   LESSON_SCROLLS under "upd-" ids, so they open full-screen like lesson scrolls but do not appear in Games.
   Sources: KSLU calendar 2026–27, KSLU 3-year LL.B. Regulations (2009) and
   Second Amendment (2015), KSLU circular 2555(A) of 12.03.2026.
   Plain text only. Study help, not legal advice: check the original notice when it matters. */
(function(root){
"use strict";
root.LAW_UPDATES={
 checked:"2026-12-09",
 list:[
  {id:"upd-calendar",when:"9 Dec 2026",tag:"KSLU",title:"KSLU calendar 2026–27",
   summary:"Odd semester classes end on 28 Jan 2027. Exams, valuation and results fall between 29 Jan and 14 Mar 2027. Sem 2 starts on 15 Mar 2027.",
   source:"KSLU academic calendar 2026–27"},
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
