/* Lesson Scroll v89 (v96: cache bump) — Constitution Path (Article 14), 4 lessons, long beginner versions.
   Same method as the Torts and BNS scrolls. Built from the checked notes in constitution-path-data.js
   and the Case Book. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

c1l1:{title:"Meaning of Article 14",cards:[
 {k:"big",e:"🟰",h:"Article 14: the right to equality",p:["The most used Article in Indian courts.","Four parts: the words of Article 14, two phrases, who is protected, and the exam answer."]},
 {k:"chapter",n:"Part 1",h:"The basic words",p:"Constitution words, one at a time."},
 {k:"word",w:"Constitution",say:"con-sti-TOO-shun",parts:[["constitute","to set up, to make"]],means:"The highest law of a country. It sets up the Government and lists citizens' rights.",ex:"India's Constitution came into force on 26 January 1950.",hook:"The CONSTITUTION 'constitutes' — builds — the country's system."},
 {k:"word",w:"Article",say:"AR-ti-kul",parts:[["article","a numbered part"]],means:"A numbered rule in the Constitution — like a 'section' in an Act.",hook:"Acts have SECTIONS. The Constitution has ARTICLES."},
 {k:"word",w:"Fundamental rights",say:"fun-da-MEN-tul",parts:[["fundamental","basic, most important"],["rights","what you are entitled to"]],means:"Basic rights in Part III of the Constitution (Articles 12–35). You can go to court if the State breaks them.",hook:"FUNDAMENTAL = the FOUNDATION of your freedom."},
 {k:"word",w:"The State",say:"",parts:[["State","Article 12"]],means:"The Government, Parliament, State Governments and legislatures, local bodies and other authorities. Fundamental rights are mainly rights AGAINST the State.",hook:"Not just 'Karnataka State' — any Government body."},
 {k:"big",e:"📜",h:"What Article 14 says",p:["The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India."]},
 {k:"chapter",n:"Part 2",h:"Two phrases, two ideas",p:"Article 14 joins two ideas from two countries."},
 {k:"word",w:"Equality before the law",say:"",parts:[["equality","sameness"],["before the law","in front of the law"]],means:"No one is above the law. No special privilege for anyone because of birth, rank or wealth.",ex:"From English law (the 'rule of law' idea of A.V. Dicey).",hook:"BEFORE the law, everyone stands at the same height."},
 {k:"word",w:"Equal protection of the laws",say:"",parts:[["equal protection","the same shield"],["of the laws","given by laws"]],means:"People in the same situation must be treated alike. Different situations may be treated differently.",ex:"From the American Constitution (14th Amendment).",hook:"Like cases alike; unlike cases, unlike."},
 {k:"compare",h:"The two phrases",cols:["Equality before the law","Equal protection of the laws"],rows:[
  ["Comes from","England","USA (14th Amendment)"],
  ["Type of idea","Negative: no special privilege","Positive: treat equals equally"],
  ["Simple meaning","No one above the law","Same situation, same treatment"]],tip:"BEFORE = no one stands above. PROTECTION = equals get the same shield."},
 {k:"story",e:"🚦",tag:"Bengaluru, Silk Board junction",h:"A red light",lines:[
  "A minister's car and an auto driver both jump a red light.",
  "Both must face the same traffic law and the same fine.",
  "The minister cannot say 'I am above the law.'",
  "That is equality before the law."]},
 {k:"think",q:"A law charges higher income tax to people with higher incomes. Does this break 'equal protection'?",a:"No. Equal protection means equals are treated alike — not that everyone is treated the same. People with very different incomes are not in the same situation."},
 {k:"trap",wrong:"Article 14 means everyone must be treated exactly the same.",right:"It means equals must be treated equally. Reasonable differences are allowed — that is the next lesson."},
 {k:"chapter",n:"Part 3",h:"Who is protected?"},
 {k:"big",e:"🌍",h:"'Any person'",p:["Article 14 says 'any person', not 'any citizen'.","So it protects citizens, foreigners, and even companies."]},
 {k:"compare",h:"Who can use it?",cols:["Article 14","Some other rights"],rows:[
  ["Word used","Any person","Any citizen"],
  ["Foreigners?","Yes","No"],
  ["Example","Article 14, Article 21","Article 15, Article 19"]],tip:"Look at the word: PERSON = everyone; CITIZEN = Indians only."},
 {k:"bucket",h:"Can they use Article 14?",bins:["Yes","No"],items:[
  ["A foreign tourist treated unfairly by a State law.",0,"'Any person' includes foreigners."],
  ["A company treated unfairly by a Government rule.",0,"Companies are 'persons' too."],
  ["A private shopkeeper refuses to sell to a customer he dislikes.",1,"Article 14 binds the State, not a private shopkeeper."]]},
 {k:"check",q:"'Equal protection of the laws' comes from…",o:["The American Constitution","English law"],a:0,
  yes:"Correct — the 14th Amendment.",no:"Not quite. English law gave 'equality before the law'."},
 {k:"exam",h:"Write this in your exam",line:"Article 14 provides that the State shall not deny to any person equality before the law or the equal protection of the laws within India. Equality before the law (from English law) means no one is above the law; equal protection of the laws (from the 14th Amendment of the US Constitution) means persons similarly placed must be treated alike. It protects citizens, foreigners and companies.",tip:"Draw the two-phrase table."},
 {k:"end",h:"In one line",line:"No one above the law; equals treated equally; for every person in India."}
]},

c1l2:{title:"Reasonable classification",cards:[
 {k:"big",e:"🗂️",h:"When can the law treat people differently?",p:["Last lesson: equals must be treated equally.","Today: how the court decides who are 'equals'."]},
 {k:"chapter",n:"Part 1",h:"Two words that sound alike",p:"One is allowed. One is not."},
 {k:"word",w:"Class legislation",say:"CLASS lej-is-LAY-shun",parts:[["class","a chosen group"],["legislation","law-making"]],means:"A law that picks out a group for special favour or harm WITHOUT any real reason. Not allowed.",hook:"Picking favourites = class legislation = invalid."},
 {k:"word",w:"Reasonable classification",say:"klas-i-fi-KAY-shun",parts:[["reasonable","with good reason"],["classification","putting into groups"]],means:"Grouping people in a sensible way, with a real difference, for the law's purpose. Allowed.",hook:"Grouping WITH a good reason = allowed."},
 {k:"compare",h:"Allowed vs not allowed",cols:["Reasonable classification","Class legislation"],rows:[
  ["Basis","A real, relevant difference","No real reason; favouritism"],
  ["Example","Higher tax for higher income","Benefit only for people named 'Ravi'"],
  ["Valid?","Yes","No"]],tip:"Ask: is there a GOOD REASON for the grouping?"},
 {k:"chapter",n:"Part 2",h:"The two tests",p:"Learn these two phrases by heart. They come in almost every Article 14 answer."},
 {k:"word",w:"Intelligible differentia",say:"in-TEL-i-ji-bul dif-er-EN-shee-a",parts:[["intelligible","clear, understandable"],["differentia","difference"]],means:"A clear, real difference between those inside the group and those left out.",hook:"INTELLIGIBLE = can be UNDERSTOOD. Can you clearly explain how the two groups differ?"},
 {k:"word",w:"Rational nexus",say:"RASH-un-ul NEK-sus",parts:[["rational","logical"],["nexus","link, connection"]],means:"A logical link between that difference and the object (purpose) of the law.",hook:"NEXUS = connection (like 'next to'). Does the difference CONNECT to the law's goal?"},
 {k:"story",e:"🎓",tag:"A scholarship law",h:"Try the two tests",lines:[
  "A law gives scholarships only to students from families earning below ₹2 lakh a year.",
  "Test 1 — difference: poorer families vs richer families. Clear. ✅",
  "Test 2 — link: the goal is to help poor students study. The difference fits the goal. ✅",
  "Valid classification."]},
 {k:"story",e:"🔤",h:"Now a bad law",lines:[
  "A law gives scholarships only to students whose names start with 'A'.",
  "Test 1 — difference: names with 'A' vs others. Clear, yes.",
  "Test 2 — link: does the first letter of a name have anything to do with education? No. ❌",
  "Invalid. It fails the rational nexus test."]},
 {k:"trap",wrong:"If the difference is clear, the classification is valid.",right:"Both tests must be passed. A clear difference (like the first letter of a name) still fails if it has no link to the law's purpose."},
 {k:"bucket",h:"Valid classification?",bins:["Valid","Invalid"],items:[
  ["Reserved seats in buses for senior citizens.",0,"Real difference (age), linked to the goal (their comfort and safety)."],
  ["A tax that applies only to people born on Mondays.",1,"No link between birth day and tax."],
  ["Reservation in jobs for backward classes.",0,"Real social difference, linked to equality of opportunity."],
  ["Free bus passes only for people with blue cars.",1,"Car colour has no link to the purpose."]]},
 {k:"chapter",n:"Part 3",h:"Exceptions to Article 14"},
 {k:"reveal",h:"Some people and times are treated differently",hint:"Tap each",items:[
  ["Article 361","The President and Governors are not answerable to courts for their official acts, and no criminal case against them during their term."],
  ["Diplomats","Foreign diplomats have immunity under international law."],
  ["Article 359","During a national emergency, the right to go to court for some fundamental rights can be suspended."]]},
 {k:"check",q:"The two tests of reasonable classification are…",o:["Intelligible differentia and rational nexus","Motive and intention"],a:0,
  yes:"Correct.",no:"Not quite. Motive and intention belong to tort and crime."},
 {k:"exam",h:"Write this in your exam",line:"Article 14 forbids class legislation but permits reasonable classification, which must satisfy two tests: (1) intelligible differentia distinguishing those grouped together from those left out, and (2) a rational nexus between the differentia and the object of the law (State of West Bengal v Anwar Ali Sarkar; Ram Krishna Dalmia).",tip:"Give one valid example and one invalid example."},
 {k:"end",h:"In one line",line:"Real difference + link to the law's goal = allowed."}
]},

c2l1:{title:"Classic cases",cards:[
 {k:"big",e:"📚",h:"Four cases that built Article 14",p:["Each case added one new idea.","See them as a story over 26 years: 1952 → 1978."]},
 {k:"compare",h:"The timeline",cols:["Year","Case","New idea"],rows:[
  ["1952","Anwar Ali Sarkar","Classification needs a clear basis"],
  ["1958","Ram Krishna Dalmia","Twin tests stated clearly"],
  ["1973","E.P. Royappa","Arbitrary = unequal"],
  ["1978","Maneka Gandhi","Fair, just and reasonable"]],tip:"Classification → tests → arbitrariness → fairness."},
 {k:"chapter",n:"Part 1",h:"The classification years"},
 {k:"casecard",id:"anwarali",line:"A West Bengal law let the Government send any case it liked to a Special Court with a harsher procedure. No rule said which cases."},
 {k:"word",w:"Unguided discretion",say:"dis-KRESH-un",parts:[["unguided","without directions"],["discretion","power to choose"]],means:"Power to choose with no rules or standards to guide the choice.",hook:"Power with no map = can go anywhere = arbitrary."},
 {k:"casecard",id:"con-dalmia",line:"The Government set up an inquiry into only the Dalmia group of companies. Was singling them out unequal?"},
 {k:"word",w:"Presumption of constitutionality",say:"pri-ZUMP-shun",parts:[["presumption","assuming something first"],["constitutionality","being valid under the Constitution"]],means:"Courts first assume a law is valid. The person challenging it must show it breaks the Constitution.",hook:"Law is 'innocent until proved guilty'."},
 {k:"chapter",n:"Part 2",h:"The new doctrine"},
 {k:"word",w:"Arbitrariness",say:"AR-bi-trer-ee-ness",parts:[["arbitrary","by whim, without reason"]],means:"Acting by whim or fancy, without reason or fair process.",hook:"ARBITRARY sounds like 'a bit random'. Random = unfair."},
 {k:"casecard",id:"royappa",line:"A senior IAS officer, the Chief Secretary, was moved to a post he said was lower. He called it arbitrary."},
 {k:"compare",h:"Old doctrine vs new doctrine",cols:["Classification (old)","Arbitrariness (new)"],rows:[
  ["Question","Is the grouping reasonable?","Is the action arbitrary?"],
  ["Starts with","Anwar Ali Sarkar","E.P. Royappa"],
  ["Covers","Laws that group people","Any State action, even without groups"]],tip:"Both are used today. New doctrine is wider."},
 {k:"casecard",id:"maneka",line:"Maneka Gandhi's passport was taken 'in public interest' with no reasons and no hearing."},
 {k:"word",w:"Golden triangle",say:"",parts:[["golden","most precious"],["triangle","three linked points"]],means:"Articles 14, 19 and 21 read together. A law touching life or liberty must satisfy all three.",hook:"14 (equality) + 19 (freedoms) + 21 (life) = a triangle that protects you."},
 {k:"word",w:"Natural justice",say:"",parts:[["natural","basic, common sense"],["justice","fairness"]],means:"Basic fair-play rules: hear the other side before deciding, and no one should judge his own case.",ex:"Latin: audi alteram partem — hear the other side.",hook:"Before you punish, LISTEN."},
 {k:"bucket",h:"Which case?",bins:["Anwar Ali Sarkar","E.P. Royappa"],items:[
  ["A law gives power to pick cases for a special court with no standard.",0,"No basis for classification."],
  ["'Equality and arbitrariness are sworn enemies.'",1,"The new doctrine."]]},
 {k:"check",q:"Which case said any procedure must be 'fair, just and reasonable'?",o:["Maneka Gandhi","Anwar Ali Sarkar"],a:0,
  yes:"Correct.",no:"Not quite. Anwar Ali Sarkar was about the Special Court."},
 {k:"exam",h:"Write this in your exam",line:"Article 14 moved from the classification test (Anwar Ali Sarkar, 1952; Ram Krishna Dalmia, 1958) to the arbitrariness doctrine (E.P. Royappa, 1973), and Maneka Gandhi (1978) required every law and State action affecting liberty to be fair, just and reasonable, linking Articles 14, 19 and 21.",tip:"Write it as a timeline. Examiners love it."},
 {k:"end",h:"In one line",line:"From reasonable classification to no arbitrariness to fairness."}
]},

c2l2:{title:"Modern cases",cards:[
 {k:"big",e:"🆕",h:"Article 14 in action today",p:["Courts use equality and non-arbitrariness to strike down unfair rules.","Seven cases. One idea each."]},
 {k:"word",w:"Strike down",say:"",parts:[["strike down","cancel"]],means:"The court declares a law or rule invalid; it stops having effect.",hook:"Like striking out a wrong answer."},
 {k:"word",w:"Read down",say:"",parts:[["read down","read narrowly"]],means:"The court keeps a law but narrows its meaning so it fits the Constitution.",ex:"Section 377 was read down — kept only for non-consensual acts.",hook:"Strike down = cancel. Read down = shrink."},
 {k:"compare",h:"Strike down vs read down",cols:["Strike down","Read down"],rows:[
  ["Effect","Law cancelled","Law narrowed"],
  ["Example","Section 497 (adultery)","Section 377"]]},
 {k:"chapter",n:"Part 1",h:"Equality for women"},
 {k:"casecard",id:"con-nargesh",line:"Air India's rules ended an air hostess's service on her first pregnancy. Male staff had no such rule."},
 {k:"casecard",id:"con-josephshine",line:"The adultery law punished only the man, and treated the wife as if she belonged to her husband."},
 {k:"casecard",id:"shayara",line:"Shayara Bano's husband divorced her by saying 'talaq' three times at once."},
 {k:"word",w:"Manifest arbitrariness",say:"MAN-i-fest",parts:[["manifest","clear, obvious"],["arbitrariness","without reason"]],means:"Something so clearly unreasonable or irrational that it breaks Article 14 — used to test even laws.",hook:"MANIFEST = plain to see. Obviously unfair = invalid."},
 {k:"chapter",n:"Part 2",h:"Dignity and choice"},
 {k:"casecard",id:"navtej",line:"Section 377 made consensual same-sex relations between adults a crime. It was challenged."},
 {k:"casecard",id:"con-sabarimala",line:"Women aged 10 to 50 were not allowed into the Sabarimala temple. The ban was challenged."},
 {k:"chapter",n:"Part 3",h:"Reservation and classification"},
 {k:"casecard",id:"con-indra",line:"The Government reserved 27% of central jobs for OBCs after the Mandal Commission. Was it valid?"},
 {k:"word",w:"Creamy layer",say:"",parts:[["creamy","the top, the richest part"],["layer","level"]],means:"The better-off members of a backward class, who are left out of reservation benefits.",hook:"Like cream rising to the top of milk — the well-off top part."},
 {k:"casecard",id:"con-veeraswamy",line:"Employees who retired before a new pension scheme, and had taken their old benefits, wanted the new pension too."},
 {k:"bucket",h:"Which case?",bins:["Shayara Bano","Joseph Shine"],items:[
  ["Instant triple talaq set aside.",0,"Shayara Bano, 2017."],
  ["Adultery is no longer a crime.",1,"Joseph Shine, 2018."]]},
 {k:"bucket",h:"Which case?",bins:["Indra Sawhney","Navtej Singh Johar"],items:[
  ["Reservation should usually not cross 50%.",0,"Indra Sawhney, 1992."],
  ["Consensual same-sex acts between adults are not a crime.",1,"Navtej Singh Johar, 2018."]]},
 {k:"check",q:"Which case held instant triple talaq invalid?",o:["Shayara Bano","Joseph Shine"],a:0,
  yes:"Correct.",no:"Not quite. Joseph Shine was adultery."},
 {k:"exam",h:"Write this in your exam",line:"Modern cases apply Article 14 to strike down unfair rules: Nargesh Meerza (pregnancy rule), Shayara Bano (instant triple talaq — manifest arbitrariness), Navtej Singh Johar and Joseph Shine (2018), and Sabarimala (2018). Indra Sawhney upheld OBC reservation with a general 50% ceiling and the creamy layer exclusion; Veeraswamy upheld treating earlier retirees as a separate class.",tip:"One line of facts + one line of holding per case."},
 {k:"end",h:"In one line",line:"Unfair, arbitrary rules fall under Article 14."}
]}
});
})(window);
