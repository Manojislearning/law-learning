/* Case Stories v99 — Criminal Law (BNS Path), Units II–III: 6 cases told as short stories.
   Facts follow bns-path-data.js. Sections: BNS, 2023 with old IPC numbers. Not legal advice.
   Key: "case-bns-<slug>". These cases are not in the Case Book yet, so caseId is a local slug. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
function C(slug,title,year,court,cards){S["case-bns-"+slug]={title:title,caseId:"bns-"+slug,subject:"Criminal Law (BNS)",year:year,court:court,cards:cards};}

C("sanju","Sanju v State of Madhya Pradesh",2002,"Supreme Court of India",[
 {k:"casehead",name:"Sanju v State of Madhya Pradesh",year:"2002 ((2002) 5 SCC 371)",court:"Supreme Court of India",subject:"BNS — Abetment (instigation), s.108 (old IPC 306)",p:"Are angry words in a quarrel 'instigation'?"},
 {k:"story",e:"🗯️",tag:"Scene 1 · A family quarrel",h:"'Go and die'",lines:[
  "Two relatives have a heated quarrel.",
  "In anger, the accused tells the other man to 'go and die'."]},
 {k:"story",e:"📝",tag:"Scene 2 · Two days later",h:"A tragic end",lines:[
  "Two days later, the man takes his own life.",
  "He leaves a note naming the accused.",
  "The accused is charged with abetment of suicide."]},
 {k:"think",q:"Were words said in a quarrel, with no plan behind them, 'instigation'?",a:"No. Instigation needs intention to push the person to the act. Words said in anger, in the heat of a quarrel, were not enough — especially with a two-day gap. The charge was quashed."},
 {k:"big",e:"⚖️",h:"The decision",p:["Words in a sudden quarrel, without intention, are not instigation.","The charge of abetment of suicide was quashed."]},
 {k:"compare",h:"Instigation or not?",cols:["Instigation","Not instigation"],rows:[
  ["Mind","Intends to push the person to act","Angry words, no such intention"],
  ["Link","Close in time and cause","Long gap, other reasons possible"]]},
 {k:"check",q:"What does instigation need?",o:["Intention to push the person to act","Any harsh word"],a:0,
  yes:"Correct.",no:"Not quite. Harsh words alone are not enough."},
 {k:"exam",h:"Use it in your exam",line:"In Sanju v State of Madhya Pradesh (2002), the accused said 'go and die' during a quarrel and the deceased died by suicide two days later. The Supreme Court held that words uttered in anger without intention, with no proximate link, do not amount to instigation, and quashed the charge of abetment of suicide (now s.108 BNS).",tip:"Use it to explain 'instigation' under s.45."},
 {k:"end",h:"Remember",line:"Abetment needs intention — not just angry words."}
]);

C("abhayanand","Abhayanand Mishra v State of Bihar",1961,"Supreme Court of India",[
 {k:"casehead",name:"Abhayanand Mishra v State of Bihar",year:"1961 (AIR 1961 SC 1698)",court:"Supreme Court of India",subject:"BNS — Attempt, s.62 (old IPC 511)",p:"Where does preparation end and attempt begin?"},
 {k:"story",e:"🎓",tag:"Scene 1 · Patna",h:"A false application",lines:[
  "Abhayanand wants to sit the M.A. exam of Patna University as a private candidate.",
  "He claims he is a graduate and a headmaster.",
  "He sends false certificates with his application."]},
 {k:"story",e:"🪪",tag:"Scene 2",h:"The admit card",lines:[
  "The university believes him and issues an admit card.",
  "Before the exam, it learns the truth and cancels it.",
  "He never writes the exam."]},
 {k:"think",q:"He never sat the exam. Was he only preparing, or already attempting to cheat?",a:"Attempting. His preparation was over when he made the false certificates; sending the application to deceive the university was an act towards cheating. He was guilty of attempt to cheat."},
 {k:"big",e:"⚖️",h:"The decision",p:["Attempt begins when preparation is over and an act is done towards the offence.","That act need not be the last act before the crime."]},
 {k:"compare",h:"His steps",cols:["Step","Stage"],rows:[
  ["Making false certificates","Preparation"],
  ["Sending the application","Attempt"],
  ["Sitting the exam with a false identity","Would be the cheating itself"]]},
 {k:"check",q:"Must the act be the last act before the crime to be an attempt?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Any act towards the offence after preparation is enough."},
 {k:"exam",h:"Use it in your exam",line:"In Abhayanand Mishra v State of Bihar (1961), the accused applied to sit a university exam with false certificates and received an admit card that was later withdrawn. The Supreme Court held him guilty of attempt to cheat: an attempt begins when preparation is complete and the accused does an act towards the commission of the offence, even if it is not the last act.",tip:"Use it with the four stages of crime."},
 {k:"end",h:"Remember",line:"Preparation done + an act towards the crime = attempt."}
]);

C("arnesh","Arnesh Kumar v State of Bihar",2014,"Supreme Court of India",[
 {k:"casehead",name:"Arnesh Kumar v State of Bihar",year:"2014 ((2014) 8 SCC 273)",court:"Supreme Court of India",subject:"BNS — Cruelty, s.85 (old IPC 498A); arrest",p:"Should every complaint lead to an arrest?"},
 {k:"story",e:"💔",tag:"Scene 1 · Bihar",h:"A complaint of dowry",lines:[
  "A wife complains that her husband's family demanded money, a car and other goods.",
  "She says she was driven out of the house when they were not given."]},
 {k:"story",e:"🚓",tag:"Scene 2",h:"Fear of arrest",lines:[
  "At that time, police often arrested the husband and his family as soon as such a complaint was filed.",
  "The husband asks for anticipatory bail. The High Court refuses.",
  "He goes to the Supreme Court."]},
 {k:"think",q:"Should the police arrest automatically, just because the law allows it?",a:"No. The Court said arrest is a serious step. For offences punishable up to 7 years, police must check whether arrest is truly necessary and record reasons; magistrates must check those reasons before allowing detention."},
 {k:"big",e:"⚖️",h:"The decision",p:["No automatic arrest in cruelty cases or other offences up to 7 years.","Police must record reasons; magistrates must check them.","Officers who disobey face action."]},
 {k:"reveal",h:"Why it matters",hint:"Tap",items:[
  ["Balance","Genuine victims still get protection; but innocent relatives are not jailed without reason."],
  ["Today","These rules continue under the BNSS, 2023."]]},
 {k:"check",q:"After Arnesh Kumar, is arrest automatic in a cruelty case?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Reasons must be recorded and checked."},
 {k:"exam",h:"Use it in your exam",line:"In Arnesh Kumar v State of Bihar (2014), the Supreme Court held that in cases of cruelty (old IPC 498A, now s.85 BNS) and other offences punishable with up to seven years, the police must not arrest automatically. They must record reasons showing the arrest is necessary, and magistrates must examine those reasons before authorising detention.",tip:"Use it in answers on s.85 and its misuse."},
 {k:"end",h:"Remember",line:"Protect the victim — but no arrest without reasons."}
]);

C("govinda","Reg v Govinda",1876,"Bombay High Court",[
 {k:"casehead",name:"Reg v Govinda",year:"1876 ((1876) ILR 1 Bom 342)",court:"Bombay High Court",subject:"BNS — Culpable homicide vs murder, ss.100–101 (old IPC 299–300)",p:"The case that explained the difference."},
 {k:"story",e:"🏠",tag:"Scene 1 · Bombay Presidency",h:"A violent husband",lines:[
  "An 18-year-old husband quarrels with his young wife.",
  "He knocks her down and puts his knee on her chest.",
  "He strikes her two or three times on the face with his fist."]},
 {k:"story",e:"⚰️",tag:"Scene 2",h:"She dies",lines:[
  "The blows cause bleeding inside her skull.",
  "She dies.",
  "The trial court convicts him of murder."]},
 {k:"think",q:"Were a few fist blows 'sufficient in the ordinary course of nature' to kill?",a:"No. Justice Melvill held the blows were likely to cause death, but not sufficient in the ordinary course of nature. So it was culpable homicide not amounting to murder, not murder."},
 {k:"big",e:"⚖️",h:"The decision",p:["Culpable homicide not amounting to murder.","The difference lies in the degree of probability of death: likely vs sufficient."]},
 {k:"compare",h:"Melvill J's comparison",cols:["Culpable homicide","Murder"],rows:[
  ["Injury","Likely to cause death","Sufficient in the ordinary course to cause death"],
  ["Probability","Probable","Most probable"]]},
 {k:"check",q:"What was Govinda convicted of in the end?",o:["Culpable homicide not amounting to murder","Murder"],a:0,
  yes:"Correct.",no:"Not quite. The murder conviction was changed."},
 {k:"exam",h:"Use it in your exam",line:"In Reg v Govinda (1876), the accused struck his wife with his fists, causing her death. Melvill J held that the injuries were likely to cause death but not sufficient in the ordinary course of nature, so the offence was culpable homicide not amounting to murder. He explained the difference as one of degree of probability: 'likely' for culpable homicide and 'sufficient' for murder.",tip:"Always cite it in a culpable homicide vs murder answer."},
 {k:"end",h:"Remember",line:"Likely to kill → culpable homicide. Sufficient to kill → murder."}
]);

C("nanavati","K.M. Nanavati v State of Maharashtra",1962,"Supreme Court of India",[
 {k:"casehead",name:"K.M. Nanavati v State of Maharashtra",year:"1962 (AIR 1962 SC 605)",court:"Supreme Court of India",subject:"BNS — Grave and sudden provocation, s.101 Exception 1 (old IPC 300)",p:"The most famous provocation case in India."},
 {k:"story",e:"⚓",tag:"Scene 1 · Bombay, April 1959",h:"A confession at home",lines:[
  "Commander Nanavati, a naval officer, returns from duty.",
  "His wife tells him she is in a relationship with his friend, Prem Ahuja."]},
 {k:"story",e:"🔫",tag:"Scene 2 · The same afternoon",h:"Three hours later",lines:[
  "He drops his wife and children at a cinema.",
  "He goes to his ship, collects a revolver and bullets.",
  "He goes to Ahuja's flat. Three shots are fired. Ahuja dies.",
  "Nanavati surrenders to the police."]},
 {k:"think",q:"Was this 'grave and sudden' provocation, so that it is not murder?",a:"No. Hours had passed. He calmly took his family to the cinema, got a gun and went looking for Ahuja. He had time to cool down, so the provocation exception failed. He was convicted of murder."},
 {k:"big",e:"⚖️",h:"The decision",p:["Murder — not culpable homicide.","Provocation must be grave AND sudden, and the act done before the passion cools."]},
 {k:"reveal",h:"The test",hint:"Tap",items:[
  ["Reasonable person","Would a reasonable person of the same society, in the same situation, lose self-control?"],
  ["Cooling time","Was there time for the passion to cool? If yes, no exception."]]},
 {k:"check",q:"What defeated Nanavati's plea of provocation?",o:["Time to cool down","Lack of a weapon"],a:0,
  yes:"Correct.",no:"Not quite. He had a weapon — and time to cool."},
 {k:"exam",h:"Use it in your exam",line:"In K.M. Nanavati v State of Maharashtra (1962), the accused shot his wife's lover hours after learning of the affair, having fetched a revolver from his ship. The Supreme Court held that the provocation was not sudden, since he had time to cool down, and upheld his conviction for murder. The test is whether a reasonable person of the same society would lose self-control, and whether the act was done before the passion cooled.",tip:"Cite it under Exception 1 to s.101."},
 {k:"end",h:"Remember",line:"Time to cool down = no 'sudden' provocation."}
]);

C("varadarajan","S. Varadarajan v State of Madras",1965,"Supreme Court of India",[
 {k:"casehead",name:"S. Varadarajan v State of Madras",year:"1965 (AIR 1965 SC 942)",court:"Supreme Court of India",subject:"BNS — Kidnapping, s.137 (old IPC 361, 363)",p:"Is letting a minor come along the same as 'taking' her?"},
 {k:"story",e:"🏡",tag:"Scene 1 · Madras",h:"She leaves home",lines:[
  "Savitri is a few months short of 18.",
  "She is friendly with Varadarajan, a neighbour.",
  "One day she leaves her father's house on her own and calls him to meet her."]},
 {k:"story",e:"📜",tag:"Scene 2",h:"A registered marriage",lines:[
  "They go together and register their marriage.",
  "Her father files a case: kidnapping from lawful guardianship."]},
 {k:"think",q:"He went with her, but did he 'take' or 'entice' her away from her father?",a:"No. She was mature, knew what she was doing, and left on her own. He played no active part in making her leave. Merely letting her come along is not 'taking'. He was acquitted."},
 {k:"big",e:"⚖️",h:"The decision",p:["No kidnapping — there was no 'taking' or 'enticing'.","If the minor leaves on her own, the accused must play an active role to be guilty."]},
 {k:"compare",h:"Taking vs allowing",cols:["Taking or enticing","Only allowing to come along"],rows:[
  ["Accused's role","Active — persuades, lures, takes","Passive — she decided herself"],
  ["Kidnapping?","Yes","No"]]},
 {k:"check",q:"Was Varadarajan guilty of kidnapping?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. He did not take or entice her."},
 {k:"exam",h:"Use it in your exam",line:"In S. Varadarajan v State of Madras (1965), a girl nearly 18 voluntarily left her father's house, joined the accused and registered a marriage with him. The Supreme Court held that there was no 'taking' or 'enticing' from lawful guardianship, since she left on her own and he played no active role, and acquitted him of kidnapping.",tip:"Note: under the BNS, a 'child' is under 18 for boys and girls alike."},
 {k:"end",h:"Remember",line:"Kidnapping needs an active 'taking' — not just going along."}
]);
})(window);
