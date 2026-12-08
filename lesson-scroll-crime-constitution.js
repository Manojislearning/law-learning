/* Lesson Scroll v85 — BNS Path (Criminal Law–I, Unit I) and Constitution Path (Article 14).
   Beginner stories in simple English, built only from the checked notes in bns-path-data.js and
   constitution-path-data.js. Same card kinds as lesson-scroll-data.js. Study help, not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ───── BNS: Crime and the BNS ───── */
b1l1:{title:"What is a crime?",minutes:2,cards:[
 {k:"big",e:"🚔",h:"What is a crime?",p:["A wrong so serious that the State steps in and can punish.","Swipe up."]},
 {k:"reveal",h:"Two famous definitions",hint:"Tap each name",items:[
  ["Kenny","Crime is harmful human conduct that the State wants to prevent."],
  ["Glanville Williams","A legal wrong that can be followed by criminal proceedings and punishment."]]},
 {k:"big",e:"🧠",h:"Act + mind",p:["The act alone does not make a person guilty. The mind must also be guilty.","Latin: actus non facit reum nisi mens sit rea."]},
 {k:"reveal",h:"Four elements of a crime",hint:"Tap each one",items:[
  ["Human being","Only a human (or a company through humans) can commit a crime."],
  ["Mens rea","A guilty mind: intention or knowledge."],
  ["Actus reus","A guilty act, or an illegal omission."],
  ["Injury","Harm to a person, society or the State."]]},
 {k:"story",e:"🪜",h:"Four stages",lines:[
  "1. Intention: Ravi decides to steal a bike.",
  "2. Preparation: he buys a master key.",
  "3. Attempt: he tries the key on the lock.",
  "4. Completion: he rides away with the bike."]},
 {k:"big",e:"💭",h:"Which stage is punished?",p:["Intention alone is never punished.","Preparation is punished only for a few offences. Attempt and completion are punished."]},
 {k:"check",q:"Ravi only thinks of stealing and does nothing. Is it a crime?",o:["No","Yes"],a:0,
  yes:"Right. Intention alone is never punished.",no:"Not quite. A thought alone is never punished."},
 {k:"exam",h:"Write this in your exam",line:"A crime has four elements: a human being, mens rea, actus reus and injury. The maxim actus non facit reum nisi mens sit rea means the act alone does not make one guilty unless the mind is also guilty.",tip:"Add the four stages with one simple example."},
 {k:"end",h:"In one line",line:"Crime = human + guilty mind + guilty act + injury."}
]},

b1l2:{title:"BNS and jurisdiction",minutes:2,cards:[
 {k:"big",e:"📘",h:"The BNS",p:["Bharatiya Nyaya Sanhita, 2023.","It replaced the Indian Penal Code, 1860."]},
 {k:"big",e:"📅",h:"From when?",p:["The BNS came into force on 1 July 2024.","Crimes before that date go under the IPC."]},
 {k:"reveal",h:"What is new in BNS",hint:"Tap each one",items:[
  ["Community service","A new punishment for small offences."],
  ["New offences","Organised crime, terrorist act, snatching."],
  ["Dropped","Sedition as such is dropped."]]},
 {k:"big",e:"🗺️",h:"Jurisdiction",p:["Jurisdiction = where the law reaches.","Which crimes can Indian courts punish under the BNS?"]},
 {k:"story",e:"✈️",h:"Inside India: s.1(3)",lines:[
  "A tourist from another country steals a phone in Bengaluru.",
  "He is not an Indian citizen.",
  "Still, BNS applies. Every person who commits an offence inside India is liable."]},
 {k:"check",q:"A foreigner commits theft in Mysuru. Does the BNS apply?",o:["Yes","No"],a:0,
  yes:"Correct. Section 1(3): every person, citizen or not.",no:"Not quite. Inside India, the BNS applies to every person."},
 {k:"sort",h:"Outside India too: s.1(4), s.1(5)",hint:"Tap each card",items:[
  ["🧳","Citizens abroad","Offences by Indian citizens outside India."],
  ["🚢","Ships and aircraft","Offences on Indian ships and aircraft."],
  ["💻","Computers","Attacks on computers located in India."]]},
 {k:"exam",h:"Write this in your exam",line:"The BNS, 2023 replaced the IPC and came into force on 1 July 2024. Under s.1(3), every person is liable for offences within India; s.1(4) and (5) extend it to citizens abroad, Indian ships and aircraft, and offences targeting computers in India.",tip:"Mention one new offence and community service."},
 {k:"end",h:"In one line",line:"BNS from 1 July 2024; anyone in India, and some acts outside."}
]},

b1l3:{title:"Punishments",minutes:2,cards:[
 {k:"big",e:"⚖️",h:"Punishments under BNS",p:["Section 4 lists six punishments.","Let us see them one by one."]},
 {k:"reveal",h:"The six punishments",hint:"Tap each one",items:[
  ["Death","The most serious, for the rarest cases."],
  ["Imprisonment for life","Jail for the rest of natural life, unless reduced by law."],
  ["Imprisonment","Rigorous or simple."],
  ["Forfeiture of property","The State takes the property."],
  ["Fine","Money paid to the State."],
  ["Community service","New in BNS. Work for the community."]]},
 {k:"sort",h:"Two kinds of imprisonment",hint:"Tap each card",items:[
  ["⛏️","Rigorous","With hard labour."],
  ["🪑","Simple","No hard labour."]]},
 {k:"check",q:"Imprisonment with hard labour is called…",o:["Rigorous","Simple"],a:0,
  yes:"Right.",no:"Not quite. Simple imprisonment has no hard labour. With hard labour = rigorous."},
 {k:"story",e:"🧹",h:"Community service",lines:[
  "A young man commits a small offence for the first time.",
  "Instead of jail, the court can order community work.",
  "The aim: reform the person, not fill jails."]},
 {k:"big",e:"🚪",h:"Solitary confinement (s.11)",p:["Jail up to 6 months → up to 1 month alone.","Up to 1 year → up to 2 months. More than 1 year → up to 3 months.","Never more than 3 months in total."]},
 {k:"exam",h:"Write this in your exam",line:"Section 4 of the BNS lists the punishments: death, imprisonment for life, rigorous or simple imprisonment, forfeiture of property, fine and community service (new).",tip:"Add the solitary confinement limits from s.11."},
 {k:"end",h:"In one line",line:"Six punishments; community service is new; solitary never above 3 months."}
]},

/* ───── BNS: General Exceptions ───── */
b2l1:{title:"Mistake, accident, necessity",minutes:2,cards:[
 {k:"big",e:"🛡️",h:"General exceptions",p:["Situations where an act is not an offence at all.","The accused must prove the exception."]},
 {k:"big",e:"🔎",h:"Mistake of fact: yes",p:["A mistake about facts, made in good faith, is a defence (s.14, s.17).","A mistake about law is not."]},
 {k:"story",e:"👮",h:"Mistake of fact",lines:[
  "A police officer is told to arrest Ravi.",
  "In good faith, he arrests a man who looks exactly like Ravi.",
  "After due enquiry, he believed in good faith that the law allowed it.",
  "No offence: mistake of fact in good faith."]},
 {k:"check",q:"Suresh says, 'I did not know this act was a crime.' Is that a defence?",o:["No","Yes"],a:0,
  yes:"Correct. Ignorance of law is no excuse.",no:"Not quite. A mistake of law is not a defence."},
 {k:"story",e:"🪓",h:"Accident (s.18)",lines:[
  "A man chops wood with care.",
  "The axe head flies off and hurts a person nearby.",
  "No criminal intention, a lawful act, done in a lawful way, with proper care.",
  "No offence."]},
 {k:"story",e:"🚢",h:"Necessity (s.19)",lines:[
  "A ship's captain must choose: hit a boat with 20 people, or one with 2.",
  "He turns, in good faith, to avoid the bigger harm.",
  "No criminal intention, done to prevent bigger harm.",
  "No offence."]},
 {k:"exam",h:"Write this in your exam",line:"Mistake of fact in good faith is a defence (ss.14, 17), but mistake of law is not. Accident (s.18) requires a lawful act done in a lawful manner with proper care and no criminal intention. Necessity (s.19) protects acts done in good faith to prevent greater harm.",tip:"Add one example for each."},
 {k:"end",h:"In one line",line:"Fact mistake = defence; law mistake = no. Careful accident, real necessity = no offence."}
]},

b2l2:{title:"Child, insanity, intoxication",minutes:2,cards:[
 {k:"big",e:"🧒",h:"Who cannot be guilty?",p:["Some people cannot form a guilty mind.","The law protects them."]},
 {k:"sort",h:"Children",hint:"Tap each card",items:[
  ["👶","Under 7 (s.20)","Never an offence. Doli incapax: incapable of crime."],
  ["🧒","7 to 12 (s.21)","No offence only if he could not understand the nature and result of the act."]]},
 {k:"check",q:"A 6-year-old takes a toy from a shop. Offence?",o:["No","Depends on maturity"],a:0,
  yes:"Correct. Under 7: never an offence.",no:"Not quite. Maturity matters only for 7 to 12. Under 7 is never an offence."},
 {k:"check",q:"A 10-year-old understood fully what he did. Can it be an offence?",o:["Yes","No"],a:0,
  yes:"Right. From 7 to 12, it depends on understanding.",no:"Not quite. A child of 7 to 12 who understands the act is not protected."},
 {k:"big",e:"🧠",h:"Unsound mind (s.22)",p:["No offence if, because of unsound mind, he could not know the nature of the act, or that it was wrong or against law.","This is legal insanity (M'Naghten rules)."]},
 {k:"sort",h:"Intoxication (s.23)",hint:"Tap each card",items:[
  ["🍹","Without his knowledge","Drink was spiked, or forced on him. Defence available."],
  ["🍺","By choice","He chose to drink. No defence."]]},
 {k:"exam",h:"Write this in your exam",line:"A child under 7 is doli incapax (s.20). A child of 7 to 12 is protected only if immature (s.21). Unsoundness of mind (s.22) follows the M'Naghten rules. Intoxication is a defence only if involuntary (s.23).",tip:"Draw a small age chart."},
 {k:"end",h:"In one line",line:"Under 7 never; 7–12 if immature; legal insanity; forced intoxication only."}
]},

b2l3:{title:"Consent, threats, trifles",minutes:2,cards:[
 {k:"big",e:"🤼",h:"Consent (s.25)",p:["A person above 18 may consent to harm short of death or grievous hurt.","Example: a wrestling bout."]},
 {k:"story",e:"🥊",h:"An MMA example",lines:[
  "Two adult fighters agree to a fair bout.",
  "One gets a bruised eye in the fight.",
  "Both consented to this risk.",
  "No offence. Maxim: volenti non fit injuria."]},
 {k:"reveal",h:"When consent is NOT valid (s.28)",hint:"Tap each one",items:[
  ["Fear","Given under fear of injury."],
  ["Misconception","Given under a wrong belief about facts."],
  ["Unsound or drunk","Given by someone who cannot understand."],
  ["Child","Given by a child under 12."]]},
 {k:"check",q:"A 10-year-old 'agrees' to a dangerous game. Is the consent valid?",o:["No","Yes"],a:0,
  yes:"Correct. Consent of a child under 12 is not valid.",no:"Not quite. Under s.28, a child under 12 cannot give valid consent."},
 {k:"big",e:"🔫",h:"Threats (s.32)",p:["No offence if forced by a threat of instant death.","But never for murder, or offences against the State punishable with death."]},
 {k:"big",e:"🪶",h:"Trifles (s.33)",p:["Harm so slight that a normal person would not complain is not an offence.","Maxim: de minimis non curat lex — the law does not care for very small things."]},
 {k:"exam",h:"Write this in your exam",line:"Consent of a person above 18 protects harm short of death or grievous hurt (s.25), but consent under fear, misconception, unsoundness, intoxication or by a child under 12 is invalid (s.28). Threat of instant death (s.32) and trifles (s.33) are also exceptions.",tip:"Add the maxims volenti and de minimis."},
 {k:"end",h:"In one line",line:"Adult consent (not death), instant-death threat (not murder), tiny harms — no offence."}
]},

b2l4:{title:"Private defence",minutes:2,cards:[
 {k:"big",e:"🛡️",h:"Private defence",p:["Everyone may defend his own or another's body and property (ss.34–44).","The right is to prevent harm, not to punish."]},
 {k:"story",e:"🌙",h:"A night story",lines:[
  "A thief breaks into Lakshmi's house at night with a knife.",
  "There is no time to call the police.",
  "She hits him with a stick to stop him.",
  "This is private defence."]},
 {k:"big",e:"🚫",h:"Two limits (s.37)",p:["No private defence when there is time to get help from the police.","Never cause more harm than necessary."]},
 {k:"check",q:"The thief drops the knife and runs away. Lakshmi chases and beats him. Private defence?",o:["No","Yes"],a:0,
  yes:"Correct. The danger ended. Beating now is punishment, not defence.",no:"Not quite. The right lasts only while the fear of danger lasts."},
 {k:"reveal",h:"Up to causing death (s.38)",hint:"Tap it",items:[
  ["Only for serious attacks","Fear of death or grievous hurt, rape, kidnapping, acid attack and similar listed attacks."]]},
 {k:"big",e:"⏱️",h:"When does it start and end?",p:["It starts with a reasonable fear of danger.","It lasts only as long as that fear lasts (s.40, s.43)."]},
 {k:"exam",h:"Write this in your exam",line:"Sections 34–44 of the BNS give every person a right of private defence of body and property. It is not available where there is time to seek help from public authorities, and the harm must not exceed what is necessary (s.37).",tip:"List the s.38 situations where death may be caused."},
 {k:"end",h:"In one line",line:"Defend, don't punish; no more force than needed; only while the danger lasts."}
]},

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
