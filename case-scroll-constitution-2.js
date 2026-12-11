/* Case Stories v96 — Constitution Path, Units I–II: 5 key cases told as short stories.
   Facts follow constitution-path-data.js and the Case Book. Not legal advice.
   Keys: "case-<Case Book id>" where the case is in the Case Book; otherwise "case-con-<slug>". */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
var SUBJ="Constitution";
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:SUBJ,year:year,court:court,cards:cards};}

C("kesavananda","Kesavananda Bharati v State of Kerala",1973,"Supreme Court of India (13 judges)",[
 {k:"casehead",name:"Kesavananda Bharati v State of Kerala",year:"1973 ((1973) 4 SCC 225)",court:"Supreme Court of India (13 judges)",subject:"Constitution — Basic structure",p:"The case that drew a line even Parliament cannot cross."},
 {k:"story",e:"🛕",tag:"Scene 1 · Edneer Mutt, Kasaragod, Kerala",h:"A swami and his land",lines:[
  "Swami Kesavananda Bharati heads a mutt near the Karnataka border.",
  "Kerala's land reform laws take away much of the mutt's land.",
  "Parliament has passed amendments that protect such laws from court challenge.",
  "He goes to the Supreme Court."]},
 {k:"story",e:"🏛️",tag:"Scene 2 · New Delhi, 1972–73",h:"The biggest bench ever",lines:[
  "Thirteen judges hear the case for about five months.",
  "The real question grows bigger than the mutt's land:",
  "Can Parliament change ANY part of the Constitution, in any way it likes?"]},
 {k:"think",q:"If Parliament can change everything, could it abolish elections or the courts by amendment?",a:"That was the fear. By 7:6 the Court said Parliament can amend any part, including fundamental rights, but cannot destroy the basic structure. It overruled Golak Nath and upheld the 24th Amendment."},
 {k:"big",e:"⚖️",h:"The decision (7:6)",p:["Parliament can amend any part of the Constitution.","But it cannot damage or destroy the basic structure.","The Preamble is part of the Constitution."]},
 {k:"reveal",h:"Examples of basic structure",hint:"Tap",items:[
  ["Named in the judgments","Supremacy of the Constitution, republican and democratic government, secularism, federalism, separation of powers."],
  ["Added later","Judicial review (Minerva Mills), free and fair elections, rule of law."]]},
 {k:"check",q:"What did Kesavananda hold?",o:["Amend anything except the basic structure","Fundamental rights can never be amended"],a:0,
  yes:"Correct.",no:"Not quite. That was Golak Nath, which Kesavananda overruled."},
 {k:"exam",h:"Use it in your exam",line:"In Kesavananda Bharati v State of Kerala (1973), a 13-judge bench held 7:6 that Parliament may amend any part of the Constitution under Article 368, including fundamental rights, but cannot alter its basic structure. It overruled Golak Nath and held that the Preamble is part of the Constitution.",tip:"Use it in every answer on amendment, the Preamble or judicial review."},
 {k:"end",h:"Remember",line:"Amend anything — but not the foundation."}
]);

C("con-ajayhasia","Ajay Hasia v Khalid Mujib Sehravardi",1981,"Supreme Court of India (5 judges)",[
 {k:"casehead",name:"Ajay Hasia v Khalid Mujib Sehravardi",year:"1981 (AIR 1981 SC 487)",court:"Supreme Court of India (5 judges)",subject:"Constitution — Article 12, instrumentality of the State",p:"Is a college run by a society 'the State'?"},
 {k:"story",e:"🎓",tag:"Scene 1 · Srinagar",h:"The admission interview",lines:[
  "The Regional Engineering College, Srinagar is run by a registered society.",
  "For admission, it gives one-third of the marks to an oral interview.",
  "Each interview lasts only two or three minutes.",
  "Students with good written marks are left out."]},
 {k:"story",e:"📝",tag:"Scene 2",h:"Can they even sue?",lines:[
  "The students file a writ under Article 32, saying Article 14 is broken.",
  "The college says: 'We are a society, not the State. Article 14 does not apply to us.'"]},
 {k:"think",q:"The Government funds and controls the society. Should it escape Article 14 just because it is called a 'society'?",a:"No. The Court looked at the reality, not the label. The society was an instrumentality of the Government, so it was 'other authority' under Article 12 and had to follow Article 14."},
 {k:"big",e:"⚖️",h:"The decision",p:["The society is 'State' under Article 12.","Giving so much weight to a short interview is arbitrary — the Court suggested limiting it to about 15%."]},
 {k:"reveal",h:"The six tests (any mix can be enough)",hint:"Tap",items:[
  ["Money","Government holds the share capital; Government meets almost all expenses."],
  ["Power","Monopoly status given or protected by the State."],
  ["Control","Deep and pervasive State control."],
  ["Function","Public functions close to Government functions; or a Government department moved into a corporation."]]},
 {k:"check",q:"What decided the case — the label or the reality?",o:["The reality of Government control","The label 'society'"],a:0,
  yes:"Correct.",no:"Not quite. Form does not matter; control does."},
 {k:"exam",h:"Use it in your exam",line:"In Ajay Hasia v Khalid Mujib Sehravardi (1981), a society running an engineering college was held to be an instrumentality of the State and so 'other authority' under Article 12. The Court listed tests such as Government share capital, financial support, monopoly status, deep and pervasive control, and public functions. Excessive weight to an oral interview was held arbitrary under Article 14.",tip:"Follow with Pradeep Kumar Biswas (2002)."},
 {k:"end",h:"Remember",line:"If the Government really controls it, it is the State — whatever it is called."}
]);

C("con-bhikaji","Bhikaji Narain Dhakras v State of Madhya Pradesh",1955,"Supreme Court of India (5 judges)",[
 {k:"casehead",name:"Bhikaji Narain Dhakras v State of Madhya Pradesh",year:"1955 (AIR 1955 SC 781)",court:"Supreme Court of India (5 judges)",subject:"Constitution — Doctrine of eclipse",p:"A law that slept, then woke up."},
 {k:"story",e:"🚌",tag:"Scene 1 · Central Provinces and Berar, 1947",h:"The Government takes the buses",lines:[
  "A 1947 law lets the provincial Government run the whole bus transport business.",
  "Private bus operators can be pushed out completely.",
  "At that time there is no Constitution and no fundamental rights."]},
 {k:"story",e:"📘",tag:"Scene 2 · 1950 and 1951",h:"Rights arrive — then change",lines:[
  "On 26 January 1950, Article 19(1)(g) gives every citizen the right to carry on any business.",
  "The 1947 law now clashes with that right.",
  "In 1951, the First Amendment changes Article 19(6): the State may now run a business to the exclusion of citizens."]},
 {k:"think",q:"Was the 1947 law dead in 1950, or only asleep?",a:"Only asleep. It was eclipsed — covered by the shadow of Article 19(1)(g). When the First Amendment removed the shadow, the law became enforceable again, without being passed afresh."},
 {k:"big",e:"⚖️",h:"The decision",p:["A pre-Constitution law that clashes with a right is not wiped out.","It is eclipsed — and revives when the clash is removed."]},
 {k:"compare",h:"The law's life",cols:["Period","Status"],rows:[
  ["1947–1950","Valid"],
  ["1950–1951","Eclipsed (clashes with 19(1)(g))"],
  ["After 1951","Revived (19(6) amended)"]]},
 {k:"check",q:"What revived the 1947 law?",o:["The First Amendment changing Article 19(6)","A new Act of the State"],a:0,
  yes:"Correct.",no:"Not quite. No new Act was needed — the shadow was removed."},
 {k:"exam",h:"Use it in your exam",line:"In Bhikaji Narain Dhakras v State of Madhya Pradesh (1955), a 1947 law letting the State take over bus transport clashed with Article 19(1)(g) after 1950. When the First Amendment (1951) changed Article 19(6), the law revived. The Court explained the doctrine of eclipse: such a law is not dead but overshadowed, and becomes enforceable when the shadow is removed.",tip:"Contrast with Deep Chand (1959) for post-Constitution laws."},
 {k:"end",h:"Remember",line:"Eclipsed, not dead — remove the shadow and the law shines again."}
]);

C("con-golaknath","I.C. Golak Nath v State of Punjab",1967,"Supreme Court of India (11 judges)",[
 {k:"casehead",name:"I.C. Golak Nath v State of Punjab",year:"1967 (AIR 1967 SC 1643)",court:"Supreme Court of India (11 judges)",subject:"Constitution — Amending fundamental rights",p:"Can Parliament take away fundamental rights by amendment?"},
 {k:"story",e:"🌾",tag:"Scene 1 · Jalandhar, Punjab",h:"Too much land",lines:[
  "The Golak Nath family owns a large farm.",
  "A Punjab land ceiling law declares much of it 'surplus' and takes it.",
  "The law is placed in the Ninth Schedule by the 17th Amendment, to protect it from challenge."]},
 {k:"story",e:"🏛️",tag:"Scene 2",h:"Attack the amendment itself",lines:[
  "The family argues: the amendment itself breaks our fundamental rights.",
  "Earlier cases (Shankari Prasad, Sajjan Singh) said amendments are not 'law' under Article 13.",
  "Eleven judges hear it again."]},
 {k:"think",q:"Is a constitutional amendment a 'law' that Article 13(2) can strike down?",a:"By 6:5, yes. Parliament could not amend fundamental rights to take them away or cut them down. But to avoid chaos, the Court applied the ruling only to the future, so earlier amendments stood."},
 {k:"big",e:"⚖️",h:"The decision (6:5)",p:["An amendment is 'law' under Article 13(2).","Parliament cannot take away or abridge fundamental rights.","Applied only to the future."]},
 {k:"word",w:"Prospective overruling",say:"pro-SPEK-tiv",parts:[["prospective","looking forward"],["overruling","setting aside an old rule"]],means:"A court changes the law only for the future, so past actions done under the old rule stay valid.",hook:"PROSPECTIVE = from now on. The past is left alone."},
 {k:"check",q:"How did Parliament respond?",o:["The 24th Amendment, 1971","It accepted the ruling"],a:0,
  yes:"Correct — it added 13(4) and 368(3).",no:"Not quite. Parliament passed the 24th Amendment."},
 {k:"exam",h:"Use it in your exam",line:"In I.C. Golak Nath v State of Punjab (1967), an 11-judge bench held 6:5 that a constitutional amendment is 'law' under Article 13(2), so Parliament cannot take away or abridge fundamental rights. It applied prospective overruling so earlier amendments stayed valid. Parliament responded with the 24th Amendment (1971), and Kesavananda Bharati (1973) overruled Golak Nath.",tip:"Place it in the middle of the timeline."},
 {k:"end",h:"Remember",line:"Golak Nath said no — Kesavananda later said yes, but not the basic structure."}
]);

C("con-minerva","Minerva Mills v Union of India",1980,"Supreme Court of India (5 judges)",[
 {k:"casehead",name:"Minerva Mills v Union of India",year:"1980 (AIR 1980 SC 1789)",court:"Supreme Court of India (5 judges)",subject:"Constitution — Limits of the amending power",p:"A Bengaluru mill and the limits of the 42nd Amendment."},
 {k:"story",e:"🧵",tag:"Scene 1 · Bengaluru",h:"A mill taken over",lines:[
  "Minerva Mills is a textile mill in Bengaluru.",
  "The Government takes over its management, and later nationalises it.",
  "The owners want to challenge this in court."]},
 {k:"story",e:"🚧",tag:"Scene 2 · The 42nd Amendment, 1976",h:"The door to the court is shut",lines:[
  "The 42nd Amendment says no amendment can be questioned in any court.",
  "It also says there is no limit on Parliament's power to amend.",
  "And it puts every Directive Principle above Articles 14 and 19."]},
 {k:"think",q:"If Parliament can amend without limit and no court can check it, what is left of Kesavananda?",a:"Nothing. So the Court struck down both clauses. A limited amending power is itself part of the basic structure, and so is judicial review."},
 {k:"big",e:"⚖️",h:"The decision",p:["The clauses giving unlimited amending power and barring courts were struck down.","Judicial review is part of the basic structure."]},
 {k:"reveal",h:"Rights and Directive Principles",hint:"Tap",items:[
  ["The balance","Fundamental rights and Directive Principles must work together. Putting all Directive Principles above Articles 14 and 19 destroys that balance — a basic feature."]]},
 {k:"check",q:"What did Minerva Mills protect?",o:["Judicial review and limited amending power","Unlimited amending power"],a:0,
  yes:"Correct.",no:"Not quite. Unlimited power was exactly what it struck down."},
 {k:"exam",h:"Use it in your exam",line:"In Minerva Mills v Union of India (1980), the Supreme Court struck down the parts of the 42nd Amendment that gave Parliament unlimited power to amend and barred courts from reviewing amendments. It held that limited amending power, judicial review and the balance between fundamental rights and Directive Principles are part of the basic structure.",tip:"Pair it with Kesavananda Bharati."},
 {k:"end",h:"Remember",line:"Parliament's power to amend is limited — and that limit is itself basic."}
]);
})(window);
