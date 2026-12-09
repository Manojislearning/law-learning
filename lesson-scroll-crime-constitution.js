/* Lesson Scroll v85 — Constitution Path (Article 14), short version. (BNS moved to lesson-scroll-bns.js in v87.)
   Beginner stories in simple English, built only from the checked notes in bns-path-data.js and
   constitution-path-data.js. Same card kinds as lesson-scroll-data.js. Study help, not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ───── Constitution: Article 14 ───── */
c1l1:{title:"Meaning of Article 14",minutes:2,cards:[
 {k:"big",e:"🟰",h:"Article 14",p:["The right to equality.","One of the most used Articles in Indian courts."]},
 {k:"big",e:"📜",h:"What it says",p:["The State shall not deny to any person equality before the law, or the equal protection of the laws, within India."]},
 {k:"sort",h:"Two phrases, two sources",hint:"Tap each card",items:[
  ["🇬🇧","Equality before the law","From English law. No one is above the law. No special privilege for anyone."],
  ["🇺🇸","Equal protection of the laws","From the American Constitution (14th Amendment). People in the same situation are treated alike."]]},
 {k:"story",e:"🚦",h:"Simple picture",lines:[
  "A minister and an auto driver both jump a red light.",
  "Both must face the same law.",
  "That is equality before the law."]},
 {k:"big",e:"🌍",h:"Who is protected?",p:["Every person in India.","Citizens, foreigners, and even companies."]},
 {k:"check",q:"A foreign tourist in Bengaluru is treated unfairly by a State law. Can he use Article 14?",o:["Yes","No"],a:0,
  yes:"Correct. Article 14 protects 'any person', not only citizens.",no:"Not quite. Article 14 says 'any person', so foreigners too."},
 {k:"exam",h:"Write this in your exam",line:"Article 14 guarantees to every person equality before the law (from English law) and the equal protection of the laws (from the 14th Amendment of the US Constitution) within India.",tip:"Explain each phrase in one line."},
 {k:"end",h:"In one line",line:"No one above the law; equals treated equally; for every person in India."}
]},

c1l2:{title:"Reasonable classification",minutes:2,cards:[
 {k:"big",e:"🗂️",h:"Can the law treat people differently?",p:["Yes, sometimes.","Article 14 forbids class legislation but allows reasonable classification."]},
 {k:"story",e:"💰",h:"An everyday example",lines:[
  "People with higher income pay a higher income tax rate.",
  "This is different treatment.",
  "But the difference is real and fits the goal of the tax law.",
  "So it is reasonable classification."]},
 {k:"reveal",h:"The two tests",hint:"Tap each one",items:[
  ["1. Intelligible differentia","A clear, real difference between those in the group and those left out."],
  ["2. Rational nexus","That difference must connect to the object of the law."]]},
 {k:"check",q:"A law gives a benefit only to people whose names start with 'A'. Is there a rational nexus?",o:["No","Yes"],a:0,
  yes:"Correct. The first letter of a name has no link to any sensible object.",no:"Not quite. The first letter of a name has no link to the law's object."},
 {k:"big",e:"🏫",h:"Another valid example",p:["Reservation for backward classes is reasonable classification."]},
 {k:"sort",h:"Some exceptions to Article 14",hint:"Tap each card",items:[
  ["🏛️","Article 361","Immunity of the President and Governors."],
  ["🛂","Diplomats","Foreign diplomats have immunity."],
  ["🚨","Article 359","Rights can be suspended in a national emergency."]]},
 {k:"exam",h:"Write this in your exam",line:"Article 14 forbids class legislation but permits reasonable classification, which must satisfy two tests: intelligible differentia and a rational nexus with the object of the law.",tip:"Give one valid and one invalid example."},
 {k:"end",h:"In one line",line:"Real difference + link to the law's goal = allowed."}
]},

c2l1:{title:"Classic cases",minutes:2,cards:[
 {k:"big",e:"📚",h:"Four classic cases",p:["These cases built Article 14.","One idea each."]},
 {k:"story",e:"🏛️",h:"Anwar Ali Sarkar (1952)",lines:[
  "A law let the Government send any case it liked to a Special Court.",
  "There was no clear basis for choosing which cases.",
  "Struck down. Choosing without a basis breaks equality."]},
 {k:"big",e:"🗂️",h:"Ram Krishna Dalmia (1958)",p:["Classification is allowed. Class legislation is not.","It set out the twin tests clearly."]},
 {k:"story",e:"🎯",h:"E.P. Royappa (1973)",lines:[
  "A new idea came in.",
  "Arbitrariness is the opposite of equality.",
  "So any arbitrary act of the State breaks Article 14."]},
 {k:"big",e:"🛂",h:"Maneka Gandhi (1978)",p:["Any law or State action must be fair, just and reasonable."]},
 {k:"check",q:"Which case said arbitrariness is the opposite of equality?",o:["E.P. Royappa","Anwar Ali Sarkar"],a:0,
  yes:"Right. Royappa started the arbitrariness doctrine.",no:"Not quite. Anwar Ali Sarkar was about the Special Court. Royappa gave the arbitrariness idea."},
 {k:"sort",h:"Quick revision",hint:"Tap each card",items:[
  ["1952","Anwar Ali Sarkar","No basis for choosing = invalid."],
  ["1958","Ram Krishna Dalmia","Classification yes, class legislation no."],
  ["1973","E.P. Royappa","Arbitrary = unequal."],
  ["1978","Maneka Gandhi","Fair, just and reasonable."]]},
 {k:"exam",h:"Write this in your exam",line:"Article 14 moved from the classification test (Anwar Ali Sarkar; Ram Krishna Dalmia) to the arbitrariness doctrine (E.P. Royappa), and Maneka Gandhi required every law and action to be fair, just and reasonable.",tip:"Show it as a timeline."},
 {k:"end",h:"In one line",line:"From reasonable classification to no arbitrariness."}
]},

c2l2:{title:"Modern cases",minutes:2,cards:[
 {k:"big",e:"🆕",h:"Article 14 today",p:["Courts use equality and non-arbitrariness to strike down unfair rules."]},
 {k:"story",e:"✈️",h:"Air India v Nargesh Meerza (1981)",lines:[
  "A rule ended an air hostess's job on her first pregnancy.",
  "The Court struck it down as unreasonable.",
  "(The bar on marriage in the first four years was upheld.)"]},
 {k:"big",e:"⚖️",h:"Shayara Bano (2017)",p:["Instant triple talaq was held arbitrary and invalid."]},
 {k:"sort",h:"2018: two crimes removed",hint:"Tap each card",items:[
  ["🏳️‍🌈","Navtej Singh Johar","Consensual same-sex acts between adults are no longer a crime."],
  ["💍","Joseph Shine","Adultery (IPC s.497) is no longer a crime."]]},
 {k:"big",e:"📊",h:"Indra Sawhney (1992)",p:["OBC reservation is valid.","Total reservation should usually not cross 50%."]},
 {k:"check",q:"Which case held instant triple talaq invalid?",o:["Shayara Bano","Joseph Shine"],a:0,
  yes:"Correct.",no:"Not quite. Joseph Shine was about adultery. Shayara Bano was triple talaq."},
 {k:"exam",h:"Write this in your exam",line:"Modern cases apply Article 14 to strike down arbitrary rules: Nargesh Meerza (pregnancy rule), Shayara Bano (instant triple talaq), Navtej Singh Johar and Joseph Shine (2018). Indra Sawhney fixed the 50% ceiling on reservation as a general rule.",tip:"One line of facts per case is enough."},
 {k:"end",h:"In one line",line:"Unfair, arbitrary rules fall under Article 14."}
]}
});
})(window);
