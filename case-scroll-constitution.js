/* Case Stories v89 — Constitution Path (Article 14), 11 cases told as stories.
   Facts follow constitution-path-data.js and the Case Book. Not legal advice.
   Keys: "case-<Case Book id>" where the case is in the Case Book; otherwise "case-con-<slug>". */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
var SUBJ="Constitution"; /* v96: one Constitution group in the hub (was "Constitution (Article 14)") */
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:SUBJ,year:year,court:court,cards:cards};}

C("anwarali","State of West Bengal v Anwar Ali Sarkar",1952,"Supreme Court of India",[
 {k:"casehead",name:"State of West Bengal v Anwar Ali Sarkar",year:"1952 (AIR 1952 SC 75)",court:"Supreme Court of India",subject:"Article 14 — Classification needs a basis",p:"A power to pick any case, with no rule for picking."},
 {k:"story",e:"📜",tag:"Scene 1 · West Bengal, 1950",h:"A special law",lines:[
  "West Bengal passes a law to set up Special Courts.",
  "These courts use a shorter, harsher procedure than ordinary courts.",
  "The State Government can send ANY case it chooses to them.",
  "The law gives no rule for choosing which cases."]},
 {k:"story",e:"⚖️",tag:"Scene 2",h:"Anwar Ali Sarkar's trial",lines:[
  "Anwar Ali Sarkar's case is sent to a Special Court.",
  "He is convicted under the harsher procedure.",
  "Others accused of similar crimes are tried in ordinary courts.",
  "He challenges the law under Article 14."]},
 {k:"think",q:"Was it fair that the Government could pick any case, with no standard?",a:"No. The Supreme Court struck down the provision. Two people accused of the same crime could get different procedures at the Government's whim. There was no reasonable basis for classification."},
 {k:"big",e:"⚖️",h:"The decision",p:["The provision was struck down.","Unguided power to choose breaks Article 14."]},
 {k:"word",w:"Intelligible differentia",say:"in-TEL-i-ji-bul dif-er-EN-shee-a",parts:[["intelligible","clear"],["differentia","difference"]],means:"A clear difference between groups. Here there was none — the law just said 'any case the Government chooses'.",hook:"No clear difference = no valid grouping."},
 {k:"compare",h:"Two accused, same crime",cols:["Accused A","Accused B"],rows:[
  ["Crime","Same","Same"],
  ["Court","Special Court (harsher)","Ordinary court"],
  ["Why the difference?","Government's choice","No reason given"]],tip:"Same situation, different treatment, no reason = Article 14 broken."},
 {k:"check",q:"Why was the law struck down?",o:["No basis for choosing which cases","Special Courts are always invalid"],a:0,
  yes:"Correct.",no:"Not quite. Special Courts can be valid — if there is a reasonable basis for which cases go there."},
 {k:"exam",h:"Use it in your exam",line:"In State of West Bengal v Anwar Ali Sarkar, a law allowing the State Government to refer any case it chose to a Special Court with a harsher procedure was struck down under Article 14, as it gave unguided discretion without a reasonable basis of classification.",tip:"The starting case of the classification test."},
 {k:"end",h:"Remember",line:"Power to pick any case, with no rule = Article 14 broken."}
]);

C("con-dalmia","Ram Krishna Dalmia v Justice S.R. Tendolkar",1958,"Supreme Court of India",[
 {k:"casehead",name:"Ram Krishna Dalmia v Justice S.R. Tendolkar",year:"1958 (AIR 1958 SC 538)",court:"Supreme Court of India",subject:"Article 14 — Twin tests; a class of one",p:"Can a law single out just one group of companies?"},
 {k:"story",e:"🏢",tag:"Scene 1 · 1950s",h:"An inquiry",lines:[
  "The Government has a law allowing it to set up Commissions of Inquiry.",
  "It sets up a Commission to look into the affairs of the Dalmia group of companies.",
  "Only the Dalmia group — no one else."]},
 {k:"story",e:"🗣️",tag:"Scene 2",h:"'Why only us?'",lines:[
  "The Dalmias go to the Supreme Court.",
  "They say: 'Singling us out breaks Article 14.'"]},
 {k:"think",q:"Can a law or order validly apply to just one person or one group?",a:"Yes, if there are special reasons that make that person or group different. The Court upheld the inquiry and clearly set out the twin tests of reasonable classification."},
 {k:"big",e:"⚖️",h:"The decision",p:["The inquiry was upheld.","Classification is allowed; class legislation is not."]},
 {k:"reveal",h:"What the Court laid down",hint:"Tap each",items:[
  ["Twin tests","Intelligible differentia + rational nexus with the object."],
  ["A class of one","Even one person can be a class, if there are special circumstances."],
  ["Presumption","A law is presumed valid; the challenger must prove otherwise."]]},
 {k:"compare",h:"Anwar Ali vs Dalmia",cols:["Anwar Ali Sarkar","Dalmia"],rows:[
  ["Basis for choosing?","None","Special circumstances"],
  ["Result","Struck down","Upheld"]]},
 {k:"check",q:"Can a single company be a valid 'class' under Article 14?",o:["Yes, if there are special reasons","Never"],a:0,
  yes:"Correct.",no:"Not quite. Dalmia says even one can be a class, with special circumstances."},
 {k:"exam",h:"Use it in your exam",line:"In Ram Krishna Dalmia v Justice S.R. Tendolkar, the Supreme Court upheld a Commission of Inquiry into the Dalmia group and laid down that Article 14 forbids class legislation but permits reasonable classification satisfying intelligible differentia and rational nexus; even a single entity may form a class.",tip:"Quote the twin tests from this case."},
 {k:"end",h:"Remember",line:"Classification yes, class legislation no — even a class of one."}
]);

C("royappa","E.P. Royappa v State of Tamil Nadu",1973,"Supreme Court of India",[
 {k:"casehead",name:"E.P. Royappa v State of Tamil Nadu",year:"1973 ((1974) 4 SCC 3)",court:"Supreme Court of India",subject:"Article 14 — The new doctrine",p:"He lost his case — but won a new meaning for equality."},
 {k:"story",e:"🏛️",tag:"Scene 1 · Chennai (then Madras)",h:"The top officer",lines:[
  "E.P. Royappa is the Chief Secretary of Tamil Nadu — the top IAS officer of the State.",
  "He is moved to a newly created post.",
  "He feels the new post is lower in status."]},
 {k:"story",e:"🗣️",tag:"Scene 2",h:"His complaint",lines:[
  "He says the transfer was arbitrary and done with bad intention.",
  "He claims it breaks Articles 14 and 16 (equality in public jobs)."]},
 {k:"think",q:"Did Royappa win?",a:"No — he could not prove his claims on the facts. But the Court said something that changed Article 14 forever: equality and arbitrariness are enemies. An arbitrary act breaks Article 14."},
 {k:"big",e:"⚖️",h:"The decision",p:["His petition failed on facts.","But the 'new doctrine' was born: arbitrariness is the opposite of equality."]},
 {k:"word",w:"Arbitrariness",say:"AR-bi-trer-ee-ness",parts:[["arbitrary","by whim, without reason"]],means:"Acting by whim, without reason or fair process.",hook:"Equality and arbitrariness are 'sworn enemies' (Justice Bhagwati)."},
 {k:"compare",h:"What changed",cols:["Before Royappa","After Royappa"],rows:[
  ["Main question","Is the classification reasonable?","Is the action arbitrary?"],
  ["Needed a group?","Yes","No — any State action"]]},
 {k:"trap",wrong:"Royappa won his case.",right:"He lost on facts. The case is famous for the PRINCIPLE, not the result."},
 {k:"check",q:"What new idea came from Royappa?",o:["Arbitrariness is the opposite of equality","Classification must be reasonable"],a:0,
  yes:"Correct.",no:"Not quite. Reasonable classification is the older idea (Anwar Ali, Dalmia)."},
 {k:"exam",h:"Use it in your exam",line:"In E.P. Royappa v State of Tamil Nadu, though the petition failed on facts, the Supreme Court held that equality and arbitrariness are sworn enemies, so an arbitrary act of the State violates Article 14 — the 'new doctrine' of equality.",tip:"Always mention he lost on facts."},
 {k:"end",h:"Remember",line:"Royappa: arbitrary = unequal."}
]);

C("maneka","Maneka Gandhi v Union of India",1978,"Supreme Court of India",[
 {k:"casehead",name:"Maneka Gandhi v Union of India",year:"1978 (AIR 1978 SC 597)",court:"Supreme Court of India",subject:"Articles 14, 19, 21 — Fair, just and reasonable",p:"A passport taken away with no reasons and no hearing."},
 {k:"story",e:"🛂",tag:"Scene 1 · Delhi, 1977",h:"A letter from the Government",lines:[
  "Maneka Gandhi, a journalist, holds an Indian passport.",
  "The Government orders her to surrender it.",
  "The reason given: 'in the interest of the general public'. Nothing more."]},
 {k:"story",e:"❓",tag:"Scene 2",h:"No reasons, no hearing",lines:[
  "She asks for the reasons. The Government refuses to give them.",
  "She was not heard before the order.",
  "She goes to the Supreme Court."]},
 {k:"think",q:"The law allowed the passport to be impounded. Is that enough?",a:"No. The Court said it is not enough that some law allows it. The procedure itself must be fair, just and reasonable — not arbitrary. Hearing the person is part of fairness."},
 {k:"big",e:"⚖️",h:"The decision",p:["Procedure must be fair, just and reasonable.","Articles 14, 19 and 21 are linked; natural justice applies."]},
 {k:"word",w:"Golden triangle",say:"",parts:[["Article 14","equality"],["Article 19","freedoms"],["Article 21","life and liberty"]],means:"Articles 14, 19 and 21 read together. A law affecting liberty must pass all three.",hook:"Three corners, one shield."},
 {k:"word",w:"Audi alteram partem",say:"OW-dee AL-ter-am PAR-tem",parts:[["audi","hear"],["alteram","the other"],["partem","side"]],means:"Hear the other side before deciding — a rule of natural justice.",hook:"AUDIo = hear. Hear BOTH sides."},
 {k:"reveal",h:"Also decided",hint:"Tap",items:[
  ["Right to travel abroad","It is part of 'personal liberty' under Article 21."]]},
 {k:"check",q:"Which three Articles form the 'golden triangle'?",o:["14, 19 and 21","12, 13 and 14"],a:0,
  yes:"Correct.",no:"Not quite. The golden triangle is 14, 19 and 21."},
 {k:"exam",h:"Use it in your exam",line:"In Maneka Gandhi v Union of India, the Government impounded the petitioner's passport without reasons or hearing; the Supreme Court held that procedure affecting personal liberty must be fair, just and reasonable, that Articles 14, 19 and 21 are interlinked, and that natural justice applies.",tip:"Link it to Royappa: fairness is the opposite of arbitrariness."},
 {k:"end",h:"Remember",line:"Any procedure must be fair, just and reasonable."}
]);

C("con-nargesh","Air India v Nargesh Meerza",1981,"Supreme Court of India",[
 {k:"casehead",name:"Air India v Nargesh Meerza",year:"1981 (AIR 1981 SC 1829)",court:"Supreme Court of India",subject:"Article 14 — Unreasonable service rules",p:"Rules that ended an air hostess's job — but not a man's."},
 {k:"story",e:"✈️",tag:"Scene 1 · Air India",h:"The rules",lines:[
  "Air India's rules said an air hostess's service would end:",
  "at age 35; if she married within four years of joining; or on her first pregnancy.",
  "Male cabin staff had no such rules."]},
 {k:"story",e:"🗣️",tag:"Scene 2",h:"The challenge",lines:[
  "Air hostesses challenge the rules as unequal and unreasonable.",
  "The case reaches the Supreme Court."]},
 {k:"think",q:"Which rule do you think the Court struck down?",a:"The rule ending service on first pregnancy — it was held unreasonable and arbitrary. The bar on marriage in the first four years was upheld."},
 {k:"big",e:"⚖️",h:"The decision",p:["Pregnancy rule: struck down as unreasonable.","Marriage bar in the first four years: upheld."]},
 {k:"compare",h:"Two rules, two results",cols:["Pregnancy rule","Marriage bar (4 years)"],rows:[
  ["What it did","Ended job on first pregnancy","Ended job if married within 4 years"],
  ["Court's view","Unreasonable, arbitrary","Reasonable"],
  ["Result","Struck down","Upheld"]]},
 {k:"trap",wrong:"The Court struck down all of Air India's rules.",right:"Only some. The first-pregnancy rule was struck down; the four-year marriage bar was upheld."},
 {k:"check",q:"Which rule was struck down?",o:["Ending service on first pregnancy","The marriage bar in the first four years"],a:0,
  yes:"Correct.",no:"Not quite. The marriage bar was upheld."},
 {k:"exam",h:"Use it in your exam",line:"In Air India v Nargesh Meerza, the Supreme Court struck down the Air India regulation terminating an air hostess's service on her first pregnancy as unreasonable and arbitrary under Article 14, while upholding the bar on marriage within the first four years.",tip:"Say clearly which rule fell and which stayed."},
 {k:"end",h:"Remember",line:"Ending a job on first pregnancy = arbitrary = struck down."}
]);

C("navtej","Navtej Singh Johar v Union of India",2018,"Supreme Court of India",[
 {k:"casehead",name:"Navtej Singh Johar v Union of India",year:"2018 ((2018) 10 SCC 1)",court:"Supreme Court of India (5 judges)",subject:"Articles 14, 15, 21 — Section 377",p:"Equality and dignity for LGBTQ+ persons."},
 {k:"story",e:"📜",tag:"Scene 1 · A law from 1860",h:"Section 377",lines:[
  "Section 377 of the IPC made 'unnatural' sexual acts a crime.",
  "It was used against consensual relations between adults of the same sex.",
  "In 2013, the Supreme Court had refused to change it (Suresh Kumar Koushal)."]},
 {k:"story",e:"💃",tag:"Scene 2",h:"A new challenge",lines:[
  "Dancer Navtej Singh Johar and others challenge Section 377.",
  "They say it breaks equality, dignity, privacy and freedom of expression."]},
 {k:"think",q:"Should consensual acts between adults in private be a crime?",a:"No. The Supreme Court read down Section 377: consensual sexual acts between adults in private are no longer a crime. Non-consensual acts remain punishable."},
 {k:"big",e:"⚖️",h:"The decision",p:["Section 377 read down.","Suresh Kumar Koushal (2013) overruled."]},
 {k:"word",w:"Read down",say:"",parts:[["read down","read narrowly"]],means:"The court keeps a law but narrows its meaning so it fits the Constitution.",hook:"Not cancelled — SHRUNK. The non-consensual part stays."},
 {k:"reveal",h:"Rights used",hint:"Tap each",items:[
  ["Article 14","The law treated a group unequally, without reasonable basis."],
  ["Article 15","No discrimination on the ground of sex, which includes sexual orientation."],
  ["Article 21","Dignity, privacy and personal choice."]]},
 {k:"check",q:"What happened to Section 377?",o:["Read down — consensual adult acts decriminalised","Fully struck down"],a:0,
  yes:"Correct.",no:"Not quite. It was read down; non-consensual acts remain an offence."},
 {k:"exam",h:"Use it in your exam",line:"In Navtej Singh Johar v Union of India, a five-judge bench read down Section 377 IPC so that consensual sexual acts between adults in private are no longer a crime, overruling Suresh Kumar Koushal; the law violated Articles 14, 15, 19 and 21.",tip:"Use 'read down', not 'struck down'."},
 {k:"end",h:"Remember",line:"Consensual adult same-sex acts: no longer a crime."}
]);

C("con-josephshine","Joseph Shine v Union of India",2018,"Supreme Court of India",[
 {k:"casehead",name:"Joseph Shine v Union of India",year:"2018 ((2019) 3 SCC 39)",court:"Supreme Court of India (5 judges)",subject:"Articles 14, 15, 21 — Adultery law",p:"A law that treated a wife as her husband's property."},
 {k:"story",e:"📜",tag:"Scene 1 · IPC Section 497",h:"The adultery law",lines:[
  "Section 497 punished a man for adultery with a married woman.",
  "But only if her husband did NOT consent.",
  "The wife could not be punished — and could not complain against her own husband either."]},
 {k:"think",q:"What does 'only if her husband did not consent' tell you about how the law saw the wife?",a:"It treated her like her husband's property — as if only his permission mattered, not her own choice. The Court found this against equality and dignity."},
 {k:"big",e:"⚖️",h:"The decision",p:["Section 497 struck down.","Adultery is no longer a crime."]},
 {k:"reveal",h:"Why it fell",hint:"Tap each",items:[
  ["Article 14","Manifestly arbitrary — the husband's consent decided whether it was a crime."],
  ["Article 15","Discrimination based on sex."],
  ["Article 21","Took away a woman's dignity and choice."]]},
 {k:"trap",wrong:"Adultery now has no legal effect at all.",right:"It is no longer a CRIME, but it is still a ground for divorce."},
 {k:"compare",h:"Navtej vs Joseph Shine (both 2018)",cols:["Navtej Singh Johar","Joseph Shine"],rows:[
  ["Section","IPC 377","IPC 497"],
  ["Result","Read down","Struck down"]]},
 {k:"check",q:"After Joseph Shine, is adultery still a ground for divorce?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. It is not a crime, but it remains a divorce ground."},
 {k:"exam",h:"Use it in your exam",line:"In Joseph Shine v Union of India, a five-judge bench struck down Section 497 IPC (adultery) as manifestly arbitrary and discriminatory, since it treated the wife as the husband's property, violating Articles 14, 15 and 21; adultery remains a civil ground for divorce.",tip:"Pair with Navtej (same year)."},
 {k:"end",h:"Remember",line:"Adultery: not a crime, still a divorce ground."}
]);

C("shayara","Shayara Bano v Union of India",2017,"Supreme Court of India",[
 {k:"casehead",name:"Shayara Bano v Union of India",year:"2017 ((2017) 9 SCC 1)",court:"Supreme Court of India (5 judges)",subject:"Article 14 — Instant triple talaq",p:"Three words, said at once, ending a marriage."},
 {k:"story",e:"🏠",tag:"Scene 1 · Uttarakhand",h:"A sudden divorce",lines:[
  "Shayara Bano has been married for many years.",
  "Her husband divorces her by saying 'talaq' three times at once.",
  "This is instant triple talaq (talaq-e-biddat)."]},
 {k:"story",e:"⚖️",tag:"Scene 2",h:"The challenge",lines:[
  "She challenges the practice in the Supreme Court.",
  "Five judges hear the case."]},
 {k:"think",q:"Can a marriage be ended instantly, with no chance to reconcile?",a:"By a 3:2 majority, the Supreme Court set aside instant triple talaq. Two judges held it manifestly arbitrary under Article 14; a third held it was against the teachings of Islam."},
 {k:"big",e:"⚖️",h:"The decision",p:["Instant triple talaq set aside (3:2).","Later, the 2019 Act made it an offence."]},
 {k:"word",w:"Talaq-e-biddat",say:"ta-LAAK eh bid-DAT",parts:[["talaq","divorce"],["biddat","an innovation, a later practice"]],means:"Instant triple talaq — 'talaq' said three times at once, ending the marriage immediately.",hook:"BIDDAT = a later 'innovation', not the original form."},
 {k:"word",w:"Manifest arbitrariness",say:"",parts:[["manifest","clear, obvious"],["arbitrariness","without reason"]],means:"So clearly unreasonable that it breaks Article 14 — no room to save the marriage, decided on whim.",hook:"Obviously unfair = invalid."},
 {k:"check",q:"By what majority was instant triple talaq set aside?",o:["3:2","5:0"],a:0,
  yes:"Correct.",no:"Not quite. It was 3:2."},
 {k:"exam",h:"Use it in your exam",line:"In Shayara Bano v Union of India, a five-judge bench by 3:2 set aside instant triple talaq (talaq-e-biddat); two judges held it manifestly arbitrary and violative of Article 14. It was later made an offence by the Muslim Women (Protection of Rights on Marriage) Act, 2019.",tip:"Use it for the 'manifest arbitrariness' test."},
 {k:"end",h:"Remember",line:"Instant triple talaq: set aside, 3:2 — manifestly arbitrary."}
]);

C("con-indra","Indra Sawhney v Union of India",1992,"Supreme Court of India",[
 {k:"casehead",name:"Indra Sawhney v Union of India (Mandal case)",year:"1992 (AIR 1993 SC 477)",court:"Supreme Court of India (9 judges)",subject:"Article 14, 16 — Reservation",p:"The case that set the 50% line."},
 {k:"story",e:"📋",tag:"Scene 1 · 1990",h:"The Mandal report",lines:[
  "The Mandal Commission had identified Other Backward Classes (OBCs).",
  "The Government reserves 27% of central government jobs for OBCs.",
  "There are protests across the country."]},
 {k:"story",e:"🏛️",tag:"Scene 2",h:"Nine judges",lines:[
  "The reservation is challenged in the Supreme Court.",
  "A bench of nine judges hears it."]},
 {k:"think",q:"Is reserving jobs for backward classes against equality?",a:"No. Reservation for backward classes is a form of reasonable classification to achieve real equality. The Court upheld the 27% OBC reservation, with conditions."},
 {k:"big",e:"⚖️",h:"The decision",p:["27% OBC reservation upheld.","The creamy layer must be left out; total reservation should usually not cross 50%."]},
 {k:"word",w:"Creamy layer",say:"",parts:[["creamy","top, richest"],["layer","level"]],means:"The better-off members of a backward class, excluded from reservation.",hook:"Cream rises to the top — the well-off top part is left out."},
 {k:"reveal",h:"Key rules from the case",hint:"Tap each",items:[
  ["50% ceiling","Total reservation should not ordinarily exceed 50%, except in extraordinary situations."],
  ["Creamy layer","Well-off OBCs are excluded."],
  ["Backwardness","Caste can be a factor in identifying backward classes."]]},
 {k:"check",q:"What limit did Indra Sawhney set on total reservation?",o:["Usually not above 50%","No limit"],a:0,
  yes:"Correct.",no:"Not quite. The general rule is 50%."},
 {k:"exam",h:"Use it in your exam",line:"In Indra Sawhney v Union of India, a nine-judge bench upheld 27% reservation for OBCs in central government jobs, holding that the creamy layer must be excluded and that total reservation should not ordinarily exceed 50%.",tip:"Also called the Mandal case."},
 {k:"end",h:"Remember",line:"OBC reservation valid; creamy layer out; usually not above 50%."}
]);

C("con-veeraswamy","Tamil Nadu Electricity Board v R. Veeraswamy",1999,"Supreme Court of India",[
 {k:"casehead",name:"Tamil Nadu Electricity Board v R. Veeraswamy",year:"1999 ((1999) 3 SCC 414)",court:"Supreme Court of India",subject:"Article 14 — Cut-off dates",p:"Retired before the new pension — can they still claim it?"},
 {k:"story",e:"💼",tag:"Scene 1 · Tamil Nadu Electricity Board",h:"A new pension scheme",lines:[
  "The Board starts a new pension scheme for its employees.",
  "Some employees had already retired before it began.",
  "They had taken their benefits under the old scheme."]},
 {k:"story",e:"🗣️",tag:"Scene 2",h:"'We want it too'",lines:[
  "The earlier retirees ask for the new pension as well.",
  "They say leaving them out breaks Article 14."]},
 {k:"think",q:"Are those who retired earlier, under a different scheme, in the same situation as those who retired later?",a:"No. They retired under a different scheme and had already taken its benefits. They form a separate class, so treating them differently is reasonable classification."},
 {k:"big",e:"⚖️",h:"The decision",p:["No violation of Article 14.","Earlier retirees under a different scheme are a different class."]},
 {k:"word",w:"Cut-off date",say:"",parts:[["cut-off","dividing line"],["date","a fixed day"]],means:"A date chosen to decide who gets a new benefit. Valid if it is not arbitrary.",hook:"Every new scheme starts somewhere; a reasonable line is allowed."},
 {k:"check",q:"Why was there no breach of Article 14?",o:["The earlier retirees were a different class","Pension is not a right at all"],a:0,
  yes:"Correct.",no:"Not quite. The point was reasonable classification."},
 {k:"exam",h:"Use it in your exam",line:"In Tamil Nadu Electricity Board v R. Veeraswamy, employees who retired before a pension scheme and had taken benefits under the earlier scheme were held to form a separate class; denying them the new pension did not violate Article 14.",tip:"Use it as an example of valid classification."},
 {k:"end",h:"Remember",line:"Different scheme, different class — no Article 14 breach."}
]);

C("con-sabarimala","Indian Young Lawyers Association v State of Kerala (Sabarimala)",2018,"Supreme Court of India",[
 {k:"casehead",name:"Indian Young Lawyers Association v State of Kerala (Sabarimala)",year:"2018 ((2019) 11 SCC 1)",court:"Supreme Court of India (5 judges)",subject:"Articles 14, 15, 25 — Temple entry",p:"Can women of a certain age be kept out of a temple?"},
 {k:"story",e:"🛕",tag:"Scene 1 · Sabarimala, Kerala",h:"The rule",lines:[
  "Women aged 10 to 50 were not allowed to enter the Sabarimala temple.",
  "The rule was based on a custom about the deity."]},
 {k:"story",e:"⚖️",tag:"Scene 2",h:"The challenge",lines:[
  "A lawyers' association challenges the ban.",
  "Five judges hear the case."]},
 {k:"think",q:"Can a rule based on a woman's age and biology keep her out of a public temple?",a:"By 4:1, the Supreme Court struck down the ban as discriminatory and against women's right to worship. One judge disagreed, saying courts should not interfere in religious practice."},
 {k:"big",e:"⚖️",h:"The decision",p:["The ban was struck down (4:1).","Its review was referred to a larger bench in 2019."]},
 {k:"reveal",h:"The rights used",hint:"Tap each",items:[
  ["Article 14 and 15","Exclusion based on sex and age was discriminatory."],
  ["Article 25","Women's equal right to practise and profess religion."]]},
 {k:"trap",wrong:"The Sabarimala question is fully closed.",right:"The 2018 decision stands, but related questions were referred to a larger bench in 2019."},
 {k:"check",q:"By what majority was the Sabarimala ban struck down?",o:["4:1","3:2"],a:0,
  yes:"Correct.",no:"Not quite. 3:2 was Shayara Bano. Sabarimala was 4:1."},
 {k:"exam",h:"Use it in your exam",line:"In Indian Young Lawyers Association v State of Kerala (Sabarimala), the Supreme Court by 4:1 struck down the exclusion of women aged 10 to 50 from the temple as violative of Articles 14, 15 and 25; the review was referred to a larger bench in 2019.",tip:"Mention the review reference."},
 {k:"end",h:"Remember",line:"Sabarimala: ban struck down 4:1; review pending before a larger bench."}
]);
})(window);
