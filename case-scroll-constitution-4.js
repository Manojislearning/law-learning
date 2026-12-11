/* Case Stories v98 — Constitution Path, Unit V: 3 key cases told as short stories.
   Facts follow constitution-path-data.js. Not legal advice.
   Keys: "case-con-<slug>" (path stories, not yet in the Case Book). */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
var SUBJ="Constitution";
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:SUBJ,year:year,court:court,cards:cards};}

C("con-tmapai","T.M.A. Pai Foundation v State of Karnataka",2002,"Supreme Court of India (11 judges)",[
 {k:"casehead",name:"T.M.A. Pai Foundation v State of Karnataka",year:"2002 ((2002) 8 SCC 481)",court:"Supreme Court of India (11 judges)",subject:"Constitution — Articles 19(1)(g) and 30, private and minority colleges",p:"How much can the Government control private colleges?"},
 {k:"story",e:"🏫",tag:"Scene 1 · Manipal and across India, 1990s",h:"Who decides admissions and fees?",lines:[
  "Private colleges, including the T.M.A. Pai Foundation of Manipal, run medical and engineering courses.",
  "Under an earlier scheme, the Government fixes their admission quotas and fees.",
  "The colleges say: we built these institutions — let us run them."]},
 {k:"story",e:"⚖️",tag:"Scene 2 · New Delhi",h:"Eleven judges",lines:[
  "Many cases from many States are joined together.",
  "Minority colleges rely on Article 30; others rely on 19(1)(g).",
  "An eleven-judge bench is set up to settle the law."]},
 {k:"think",q:"Should the Government run the admissions of a college it does not fund?",a:"No. Running an educational institution is an 'occupation' under 19(1)(g), and minorities also have Article 30. The State may regulate standards and fairness, but not take over admissions, fees and staff of unaided institutions."},
 {k:"big",e:"⚖️",h:"The decision",p:["Running a college is protected by 19(1)(g); minorities also by Article 30.","Minority status is decided State by State.","Rules for standards are allowed; takeover of management is not."]},
 {k:"compare",h:"Aided vs unaided",cols:["Unaided college","Aided college"],rows:[
  ["Admissions","Its own, if fair and on merit","More State regulation allowed"],
  ["Fees","Its own, but no profiteering","Regulated"]]},
 {k:"check",q:"For deciding who is a minority, T.M.A. Pai took the…",o:["State as the unit","Whole of India as the unit"],a:0,
  yes:"Correct.",no:"Not quite. It is State by State."},
 {k:"exam",h:"Use it in your exam",line:"In T.M.A. Pai Foundation v State of Karnataka (2002), an eleven-judge bench held that establishing and running educational institutions is protected by Article 19(1)(g), and for minorities also by Article 30. Linguistic and religious minorities are determined State-wise. The State may regulate standards, but unaided institutions control their own admissions and fees, subject to merit and no profiteering.",tip:"Follow with P.A. Inamdar (2005)."},
 {k:"end",h:"Remember",line:"Regulate standards, yes; take over management, no — and 'minority' is decided by State."}
]);

C("con-admjabalpur","ADM Jabalpur v Shivkant Shukla",1976,"Supreme Court of India (5 judges)",[
 {k:"casehead",name:"ADM Jabalpur v Shivkant Shukla",year:"1976 ((1976) 2 SCC 521)",court:"Supreme Court of India (5 judges)",subject:"Constitution — Habeas corpus in the Emergency",p:"The 'habeas corpus case' — the darkest hour, and one brave dissent."},
 {k:"story",e:"🌑",tag:"Scene 1 · June 1975",h:"The Emergency",lines:[
  "A national emergency is declared.",
  "A Presidential order under Article 359 suspends the right to go to court to enforce Article 21.",
  "Thousands are detained without trial, without being told why."]},
 {k:"story",e:"📨",tag:"Scene 2 · High Courts",h:"Habeas corpus petitions",lines:[
  "Detained persons, like Shivkant Shukla, file habeas corpus petitions.",
  "Many High Courts say: we can still check if the detention is legal.",
  "The Government appeals to the Supreme Court."]},
 {k:"think",q:"If the right to go to court for Article 21 is suspended, does a detained person have ANY remedy?",a:"The majority (4:1) said no — not even if the detention was illegal or in bad faith. Justice H.R. Khanna dissented: life and liberty existed before the Constitution and cannot be taken away without law, even in an emergency."},
 {k:"big",e:"⚖️",h:"The decision (4:1)",p:["Habeas corpus petitions could not be heard during the Emergency.","Justice H.R. Khanna dissented."]},
 {k:"reveal",h:"How it was undone",hint:"Tap each",items:[
  ["44th Amendment, 1978","Articles 20 and 21 can no longer be suspended in an emergency."],
  ["Puttaswamy (2017)","Nine judges overruled ADM Jabalpur and praised Justice Khanna's dissent."]]},
 {k:"check",q:"Who dissented in ADM Jabalpur?",o:["Justice H.R. Khanna","Justice P.N. Bhagwati"],a:0,
  yes:"Correct.",no:"Not quite. Justice Bhagwati was with the majority."},
 {k:"exam",h:"Use it in your exam",line:"In ADM Jabalpur v Shivkant Shukla (1976), a five-judge bench held 4:1 that during the Emergency, with the right to enforce Article 21 suspended under Article 359, detained persons could not file habeas corpus petitions. Justice H.R. Khanna dissented. The 44th Amendment (1978) made Articles 20 and 21 non-suspendable, and Puttaswamy (2017) overruled ADM Jabalpur.",tip:"Use it in answers on habeas corpus, Article 21 and emergencies."},
 {k:"end",h:"Remember",line:"A wrong turn in 1976 — corrected by the 44th Amendment and Puttaswamy."}
]);

C("con-vidyadevi","Vidya Devi v State of Himachal Pradesh",2020,"Supreme Court of India (2 judges)",[
 {k:"casehead",name:"Vidya Devi v State of Himachal Pradesh",year:"2020 ((2020) 2 SCC 569)",court:"Supreme Court of India (2 judges)",subject:"Constitution — Article 300A, right to property",p:"Land taken for a road — with no law and no payment."},
 {k:"story",e:"🛣️",tag:"Scene 1 · Himachal Pradesh, 1967–68",h:"A road through her land",lines:[
  "The State builds a road through Vidya Devi's land.",
  "No acquisition proceedings. No compensation.",
  "She is a widow who cannot read or write, and does not know what to do."]},
 {k:"story",e:"⏳",tag:"Scene 2 · Decades later",h:"'Too late'",lines:[
  "Neighbours whose land was also taken go to court and get compensation.",
  "In 2010 she files her own case.",
  "The High Court refuses: she waited too long."]},
 {k:"think",q:"Can the State keep land it took without any law, just because the owner came to court late?",a:"No. The Supreme Court said taking land without following law breaks Article 300A. Property is also a human right. A welfare State cannot use delay to keep land it took illegally. Compensation with interest was ordered."},
 {k:"big",e:"⚖️",h:"The decision",p:["Taking land without authority of law violates Article 300A.","The right to property is a constitutional and a human right.","Compensation and costs ordered (using Article 142)."]},
 {k:"compare",h:"Two kinds of taking",cols:["Lawful acquisition","What happened here"],rows:[
  ["Law followed","Yes — notice, hearing, award","No proceedings at all"],
  ["Compensation","Paid","Nothing for decades"]]},
 {k:"check",q:"Which Article did the State break in Vidya Devi?",o:["Article 300A","Article 19(1)(f)"],a:0,
  yes:"Correct.",no:"Not quite. 19(1)(f) was removed in 1978."},
 {k:"exam",h:"Use it in your exam",line:"In Vidya Devi v State of Himachal Pradesh (2020), the State had taken a widow's land for a road in 1967–68 without acquisition proceedings or compensation. The Supreme Court held that depriving a person of property without authority of law violates Article 300A, that the right to property is also a human right, and that the State cannot rely on delay. It ordered compensation with interest.",tip:"Pair it with K.T. Plantation (2011)."},
 {k:"end",h:"Remember",line:"No law, no taking — property is a human right too."}
]);
})(window);
