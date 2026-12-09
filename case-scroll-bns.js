/* Case Stories v87 — Criminal Law (BNS Path), 12 cases told as stories.
   Facts follow bns-path-data.js. Sections: BNS, 2023 with old IPC numbers. Not legal advice.
   Key: "case-bns-<slug>". These cases are not in the Case Book yet, so caseId is a local slug. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
function C(slug,title,year,court,cards){S["case-bns-"+slug]={title:title,caseId:"bns-"+slug,subject:"Criminal Law (BNS)",year:year,court:court,cards:cards};}

C("mayer","State of Maharashtra v Mayer Hans George",1965,"Supreme Court of India",[
 {k:"casehead",name:"State of Maharashtra v Mayer Hans George",year:"1965 (AIR 1965 SC 722)",court:"Supreme Court of India",subject:"BNS — Jurisdiction; mistake of law",p:"The passenger who never left the plane."},
 {k:"story",e:"✈️",tag:"Scene 1 · A flight from Zurich to Manila",h:"Gold under his jacket",lines:[
  "A German passenger is flying from Zurich to Manila.",
  "He is carrying a lot of gold, hidden on his body.",
  "The plane stops at Bombay (now Mumbai) on the way."]},
 {k:"story",e:"🛃",tag:"Scene 2 · Bombay airport",h:"The search",lines:[
  "He stays inside the plane. He has no plan to enter India.",
  "Customs officers come on board and search him.",
  "They find the gold.",
  "A recent Indian rule required such gold to be declared. He had not declared it."]},
 {k:"think",q:"He says: 'I was only passing through, and I didn't know your rule.' Should he be let off?",a:"No. The Supreme Court held him liable. He was within India's territory, so Indian law applied, and not knowing the law is no excuse."},
 {k:"big",e:"⚖️",h:"The decision",p:["He was guilty.","Ignorance of law is no excuse — even for a foreigner passing through."]},
 {k:"word",w:"Ignorantia juris non excusat",say:"ig-no-RAN-shee-a JOO-ris non ex-KYOO-zat",parts:[["ignorantia","not knowing"],["juris","the law"],["non excusat","does not excuse"]],means:"Not knowing the law is no excuse.",hook:"If 'I didn't know the law' worked, everyone would say it."},
 {k:"compare",h:"Two lessons from one case",cols:["Point","What the case shows"],rows:[
  ["Jurisdiction","Inside India, even on a plane in transit, Indian law applies"],
  ["Mistake of law","Not a defence"]]},
 {k:"check",q:"Was the passenger protected because he was a foreigner?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Every person in India is bound by Indian law."},
 {k:"exam",h:"Use it in your exam",line:"In State of Maharashtra v Mayer Hans George, a foreign passenger in transit at Bombay was found carrying undeclared gold; the Supreme Court held him liable, as Indian law applied within Indian territory and ignorance of law is no excuse.",tip:"Use it for jurisdiction (s.1(3)) and for mistake of law."},
 {k:"end",h:"Remember",line:"In India, even in transit, Indian law applies — and not knowing it is no excuse."}
]),

C("chirangi","Chirangi v State",1952,"Nagpur High Court",[
 {k:"casehead",name:"Chirangi v State",year:"1952 (1952 Cri LJ 1212)",court:"Nagpur High Court",subject:"BNS — Mistake of fact",p:"The father who saw a tiger."},
 {k:"story",e:"🌳",tag:"Scene 1 · A forest village",h:"In the forest",lines:[
  "Chirangi goes into the forest with his son.",
  "Suddenly, he is seized by a delusion.",
  "In front of him he 'sees' a tiger, not his son."]},
 {k:"story",e:"💔",tag:"Scene 2",h:"The axe",lines:[
  "Believing the tiger will attack, he strikes it with his axe.",
  "It is his own son. The son dies.",
  "Chirangi is charged with murder."]},
 {k:"think",q:"He killed his own son. But in his mind he was killing a tiger. Guilty of murder?",a:"No. He honestly believed, in good faith, that he was killing a dangerous animal — a mistake of fact. He had no intention to kill a human being."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not guilty of murder.","Protected by mistake of fact (IPC s.79; now BNS s.17)."]},
 {k:"word",w:"Mistake of fact",say:"",parts:[["mistake","wrong belief"],["of fact","about what is happening"]],means:"A wrong belief about a fact, held in good faith. It can be a defence.",hook:"He was wrong about WHAT was in front of him — not about the law."},
 {k:"trap",wrong:"He knew killing is wrong, so it can't be a mistake.",right:"He didn't make a mistake about the law; he made a mistake about the FACT — he thought it was a tiger."},
 {k:"check",q:"Which defence protected Chirangi?",o:["Mistake of fact","Private defence"],a:0,
  yes:"Correct.",no:"Not quite. There was no real attacker. He wrongly believed a fact."},
 {k:"exam",h:"Use it in your exam",line:"In Chirangi v State, the accused, under a delusion, believed his son was a tiger and killed him with an axe; he was protected by mistake of fact in good faith (IPC s.79; BNS s.17), as he had no intention to kill a human being.",tip:"Pair with Mayer Hans George: fact excuses, law does not."},
 {k:"end",h:"Remember",line:"Thought it was a tiger = mistake of fact = protected."}
]),

C("khora","State of Orissa v Khora Ghasi",1978,"Orissa High Court",[
 {k:"casehead",name:"State of Orissa v Khora Ghasi",year:"1978 (1978 Cri LJ 1305)",court:"Orissa High Court",subject:"BNS — Accident and mistake of fact",p:"The arrow meant for a bear."},
 {k:"story",e:"🌽",tag:"Scene 1 · A maize field at night",h:"Guarding the crop",lines:[
  "Khora Ghasi is guarding his maize crop.",
  "Wild animals often come and eat it.",
  "In the dark, he sees a shape moving in the field."]},
 {k:"story",e:"🏹",tag:"Scene 2",h:"The arrow",lines:[
  "He honestly believes it is a bear eating his maize.",
  "He shoots an arrow at it.",
  "It is not a bear. It is a man. The man later dies."]},
 {k:"think",q:"He killed a man. But he meant to shoot a bear to save his crop. Guilty?",a:"No. Shooting at a wild animal to protect his crop was lawful, done without any criminal intention, in an honest belief. He was protected."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not guilty.","A lawful act, honestly believed, without criminal intention."]},
 {k:"reveal",h:"Which section?",hint:"Tap",items:[
  ["Both ideas fit","Books discuss this case under accident (BNS s.18; IPC s.80) and under mistake of fact in good faith (s.17; IPC s.79). Explain the honest belief and the lawful act."]]},
 {k:"compare",h:"Khora Ghasi vs Sita Ram",cols:["Khora Ghasi","Sita Ram"],rows:[
  ["Knew a person was there?","No — believed it was a bear","Yes — knew labourers were near"],
  ["Care taken?","Yes","No"],
  ["Protected?","Yes","No"]]},
 {k:"check",q:"Why was Khora Ghasi protected?",o:["Honest belief, lawful act, no criminal intention","He was under 12"],a:0,
  yes:"Correct.",no:"Not quite. Age had nothing to do with it."},
 {k:"exam",h:"Use it in your exam",line:"In State of Orissa v Khora Ghasi, the accused shot an arrow at what he honestly believed was a bear eating his crop, killing a man; he was protected, as he did a lawful act in good faith without criminal intention.",tip:"Contrast with Sita Ram, where there was no proper care."},
 {k:"end",h:"Remember",line:"Arrow at a 'bear' in good faith = protected."}
]),

C("sitaram","Sita Ram v State of Rajasthan",1998,"Rajasthan High Court",[
 {k:"casehead",name:"Sita Ram v State of Rajasthan",year:"1998 (1998 Cri LJ 287)",court:"Rajasthan High Court",subject:"BNS — No accident without care",p:"The spade and the labourer."},
 {k:"story",e:"⛏️",tag:"Scene 1 · A work site",h:"Digging earth",lines:[
  "Sita Ram is digging earth with a spade.",
  "Labourers are working right beside him, collecting the earth he digs.",
  "He knows they are there."]},
 {k:"story",e:"🚑",tag:"Scene 2",h:"The blow",lines:[
  "He keeps swinging the spade.",
  "A labourer bends down and comes under it.",
  "The spade strikes him. He is badly hurt and dies."]},
 {k:"think",q:"Sita Ram had no intention to kill. Can he say 'It was an accident'?",a:"No. Accident needs proper care and caution. He knew people were close but did not take care. So no accident defence — he was liable for causing death by negligence."},
 {k:"big",e:"⚖️",h:"The decision",p:["No accident defence.","Liable for causing death by negligence."]},
 {k:"word",w:"Proper care and caution",say:"",parts:[["proper care","enough carefulness"],["caution","watching for danger"]],means:"The care a sensible person would take in that situation. Without it, accident is no defence.",hook:"Accident protects the CAREFUL, not the careless."},
 {k:"trap",wrong:"Any harm done without intention is an accident.",right:"Only if the act was lawful, done in a lawful way, with proper care. Carelessness can still be a crime (death by negligence)."},
 {k:"check",q:"Why did the accident defence fail?",o:["He did not take proper care","He intended to kill"],a:0,
  yes:"Correct.",no:"Not quite. He had no intention to kill. The problem was lack of care."},
 {k:"exam",h:"Use it in your exam",line:"In Sita Ram v State of Rajasthan, the accused, digging with a spade while knowing labourers were nearby, fatally struck one; the defence of accident failed for want of proper care and caution, and he was liable for causing death by negligence.",tip:"Use it to show the 'proper care' condition of s.18."},
 {k:"end",h:"Remember",line:"Knew people were near + no care = no accident defence."}
]),

C("dudley","R v Dudley and Stephens",1884,"Queen's Bench Division, England",[
 {k:"casehead",name:"R v Dudley and Stephens",year:"1884 ((1884) 14 QBD 273)",court:"Queen's Bench Division, England",subject:"BNS — Necessity has limits",p:"Lost at sea: can hunger justify killing?"},
 {k:"story",e:"🌊",tag:"Scene 1 · The open sea, 1884",h:"Shipwrecked",lines:[
  "A yacht sinks far out at sea.",
  "Two men, Dudley and Stephens, and a young cabin boy escape in a small boat.",
  "Days pass. No food. No fresh water.",
  "The boy becomes very weak and ill."]},
 {k:"story",e:"🛶",tag:"Scene 2",h:"A terrible choice",lines:[
  "The two men decide the boy will die anyway.",
  "They kill him and eat his flesh to survive.",
  "Four days later, a passing ship rescues them.",
  "They are charged with murder."]},
 {k:"think",q:"They say: 'It was necessary. Otherwise all of us would have died.' Is necessity a defence?",a:"No. The court said no one may kill an innocent person to save his own life. Necessity never justifies taking an innocent life."},
 {k:"big",e:"⚖️",h:"The decision",p:["Guilty of murder.","They were sentenced to death; the sentence was later reduced to six months' imprisonment."]},
 {k:"word",w:"Necessity",say:"ne-SES-i-tee",parts:[["necessary","must be done"]],means:"Doing a smaller harm to prevent a bigger harm, in good faith (BNS s.19; IPC s.81).",hook:"Smaller harm to stop bigger harm — but NEVER killing an innocent."},
 {k:"compare",h:"Necessity: yes or no?",cols:["Allowed","Not allowed"],rows:[
  ["Example","Captain steers towards the boat with fewer people","Killing the weak boy to eat"],
  ["Why","Good-faith choice of the smaller harm","Deliberately taking an innocent life"]]},
 {k:"check",q:"Was necessity accepted as a defence to murder?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. The court rejected it."},
 {k:"exam",h:"Use it in your exam",line:"In R v Dudley and Stephens, shipwrecked men killed and ate a weak cabin boy to survive; they were convicted of murder, as necessity is no defence to the intentional killing of an innocent person.",tip:"Use it to show the limit of necessity under s.19."},
 {k:"end",h:"Remember",line:"Necessity never justifies killing an innocent."}
]),

C("mnaghten","R v M'Naghten",1843,"House of Lords, England",[
 {k:"casehead",name:"R v M'Naghten",year:"1843",court:"House of Lords, England",subject:"BNS — Legal insanity",p:"The case that gave the world its insanity test."},
 {k:"story",e:"🎩",tag:"Scene 1 · London, 1843",h:"An insane belief",lines:[
  "Daniel M'Naghten believes the Prime Minister, Robert Peel, is harming him.",
  "This belief comes from a disease of the mind.",
  "He decides to shoot the Prime Minister."]},
 {k:"story",e:"🔫",tag:"Scene 2",h:"The wrong man",lines:[
  "He shoots a man he thinks is the Prime Minister.",
  "It is actually Edward Drummond, the Prime Minister's secretary. He dies.",
  "M'Naghten is found not guilty because of insanity.",
  "People are angry. The House of Lords asks judges to explain the law."]},
 {k:"think",q:"What test should decide if a person is 'legally insane'?",a:"The judges said: a person is not liable if, because of a disease of the mind, he did not know the nature of his act, or did not know it was wrong. These became the M'Naghten Rules."},
 {k:"big",e:"⚖️",h:"The M'Naghten Rules",p:["Every person is presumed sane until proved otherwise.","Defence only if, from a disease of the mind, he did not know the nature of the act or that it was wrong."]},
 {k:"word",w:"M'Naghten Rules",say:"mik-NAW-ten",parts:[["M'Naghten","the accused's name"],["Rules","the test the judges gave"]],means:"The test for legal insanity. India's BNS s.22 (IPC s.84) is based on it.",hook:"Did he KNOW what he was doing, or that it was WRONG?"},
 {k:"compare",h:"Two questions",cols:["Question","If NO →"],rows:[
  ["Did he know the nature of the act?","Defence possible"],
  ["Did he know it was wrong or against law?","Defence possible"]]},
 {k:"check",q:"Which Indian section is based on the M'Naghten Rules?",o:["BNS s.22 (IPC s.84)","BNS s.18 (IPC s.80)"],a:0,
  yes:"Correct.",no:"Not quite. Section 18 is accident. Section 22 is unsound mind."},
 {k:"exam",h:"Use it in your exam",line:"In R v M'Naghten, the accused, under an insane delusion, shot the Prime Minister's secretary. The judges laid down the M'Naghten Rules: a person is presumed sane, and is not liable only if, from a disease of the mind, he did not know the nature of the act or that it was wrong. BNS s.22 is based on these rules.",tip:"Pair with Kanbi Kurji for an Indian example."},
 {k:"end",h:"Remember",line:"Didn't know WHAT he did, or that it was WRONG = legal insanity."}
]),

C("kanbi","Kanbi Kurji v State","","Gujarat High Court",[
 {k:"casehead",name:"Kanbi Kurji v State",year:"",court:"Gujarat High Court",subject:"BNS — Unsound mind",p:"The man who believed he was Arjun."},
 {k:"story",e:"🏹",tag:"Scene 1 · Gujarat",h:"A strange belief",lines:[
  "Kanbi Kurji comes to believe he is Arjun, the warrior of the Mahabharata.",
  "Without any reason, he kills his wife and his son."]},
 {k:"story",e:"🗣️",tag:"Scene 2",h:"His words",lines:[
  "He goes to the village head.",
  "He says calmly that he has killed 'Karna' and others.",
  "He shows no sign of hiding what he did."]},
 {k:"think",q:"He killed two people. Was his mind guilty?",a:"No. Because of unsoundness of mind, he did not know that his act was wrong or against law. He was protected under the insanity defence."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not liable.","He could not know his act was wrong (IPC s.84; now BNS s.22)."]},
 {k:"reveal",h:"Signs the court noticed",hint:"Tap",items:[
  ["No motive, no hiding","He killed without reason, then openly told the village head, calling his victims 'Karna' and others — showing he lived in a false world."]]},
 {k:"trap",wrong:"He remembered the killing, so he must have known it was wrong.",right:"Remembering the act is not the test. The test is whether he knew it was WRONG or against law."},
 {k:"check",q:"Kanbi Kurji was protected because…",o:["He did not know his act was wrong","He was drunk by choice"],a:0,
  yes:"Correct.",no:"Not quite. Voluntary intoxication is never a defence."},
 {k:"exam",h:"Use it in your exam",line:"In Kanbi Kurji v State, the accused, believing himself to be Arjun, killed his wife and son without reason and told the village head he had killed 'Karna'; he was protected under unsoundness of mind, as he did not know his act was wrong.",tip:"An Indian example of the M'Naghten test."},
 {k:"end",h:"Remember",line:"Believed he was Arjun → didn't know it was wrong → protected."}
]),

C("ulla","Ulla Mahapatra v The King",1950,"Orissa High Court",[
 {k:"casehead",name:"Ulla Mahapatra v The King",year:"1950",court:"Orissa High Court",subject:"BNS — Child of 7 to 12",p:"An 11-year-old who knew exactly what he was doing."},
 {k:"story",e:"🔪",tag:"Scene 1 · Orissa",h:"A threat",lines:[
  "A boy of about 11 picks up a knife.",
  "He goes up to a man and threatens: 'I will cut you into pieces.'"]},
 {k:"story",e:"🩸",tag:"Scene 2",h:"He does it",lines:[
  "He then actually attacks the man with the knife, as he said.",
  "The man dies.",
  "The question: does the protection for children (IPC s.83) save him?"]},
 {k:"think",q:"He is 11. Is he automatically protected?",a:"No. A child of 7 to 12 is protected only if he lacked the maturity to understand the nature and result of his act. His threat, then action, showed he understood."},
 {k:"big",e:"⚖️",h:"The decision",p:["Liable.","His words and actions showed enough maturity."]},
 {k:"compare",h:"Age rules",cols:["Age","Rule"],rows:[
  ["Under 7","Never an offence (BNS s.20; IPC s.82)"],
  ["7 to 12","Offence only if mature enough (s.21; IPC s.83)"],
  ["Above 12","No special age protection"]]},
 {k:"word",w:"Sufficient maturity of understanding",say:"",parts:[["maturity","mental growth"],["understanding","knowing what you do"]],means:"Enough mental growth to understand what the act is and what will happen.",hook:"Planning + threatening + doing = mature enough."},
 {k:"check",q:"Was the 11-year-old protected?",o:["No — he understood what he did","Yes — he was under 12"],a:0,
  yes:"Correct.",no:"Not quite. Between 7 and 12, it depends on maturity."},
 {k:"exam",h:"Use it in your exam",line:"In Ulla Mahapatra v The King, a boy of about 11 threatened to cut the victim into pieces and then did so; he was held liable, as his conduct showed sufficient maturity of understanding — a child of 7 to 12 is protected only if immature (BNS s.21).",tip:"Use it in every answer on children and crime."},
 {k:"end",h:"Remember",line:"7–12: if he understood, he is liable."}
]),

C("tunda","Tunda v Rex",1950,"Allahabad High Court",[
 {k:"casehead",name:"Tunda v Rex",year:"1950 (AIR 1950 All 95)",court:"Allahabad High Court",subject:"BNS — Consent",p:"A friendly wrestling match that ended in tragedy."},
 {k:"story",e:"🤼",tag:"Scene 1 · A friendly bout",h:"Two friends",lines:[
  "Two friends both love wrestling.",
  "They agree to a friendly bout.",
  "There is no anger, no foul play — just sport."]},
 {k:"story",e:"💔",tag:"Scene 2",h:"An accident",lines:[
  "During the bout, one wrestler falls badly.",
  "He is injured, and later dies.",
  "The other friend is charged."]},
 {k:"think",q:"His friend died because of the bout. Is the other wrestler guilty?",a:"No. By agreeing to wrestle, each accepted the risk of accidental injury. There was no intention to cause death or grievous hurt, and no foul play."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not guilty.","Implied consent to the risk of the sport (IPC s.87; now BNS s.25)."]},
 {k:"word",w:"Implied consent",say:"",parts:[["implied","shown by conduct"],["consent","agreement"]],means:"Agreement shown by what you do — like stepping into a wrestling ring.",hook:"Stepping into the ring says 'I accept the risks'."},
 {k:"trap",wrong:"Consent covers anything that happens in a fight.",right:"Only the normal risks. Not death or grievous hurt that is intended, and not foul play."},
 {k:"check",q:"Why was the wrestler not guilty?",o:["Both consented to the risks of the sport","His friend was under 12"],a:0,
  yes:"Correct.",no:"Not quite. They were adults who consented."},
 {k:"exam",h:"Use it in your exam",line:"In Tunda v Rex, one of two friends in a friendly wrestling bout died by accident without foul play; the other was not guilty, as each had consented to the risk of accidental injury (IPC s.87; BNS s.25).",tip:"The main case for consent in sport."},
 {k:"end",h:"Remember",line:"Friendly sport + accident + no foul play = consent protects."}
]),

C("yogendra","Yogendra Morarji v State of Gujarat",1980,"Supreme Court of India",[
 {k:"casehead",name:"Yogendra Morarji v State of Gujarat",year:"1980 (AIR 1980 SC 660)",court:"Supreme Court of India",subject:"BNS — Excess of private defence",p:"Three shots — one too many."},
 {k:"story",e:"🚙",tag:"Scene 1 · A road in Gujarat",h:"Blocked on the road",lines:[
  "Yogendra is driving his jeep.",
  "Some men stop the jeep. They want money from him by threats."]},
 {k:"story",e:"🔫",tag:"Scene 2",h:"Three shots",lines:[
  "He takes out his revolver.",
  "He fires three shots, one after another.",
  "The third shot kills one of the men."]},
 {k:"think",q:"He was being threatened. Was he within his right of private defence?",a:"No. The Supreme Court said he went beyond it. He could have driven away, or fired once and waited. Three quick shots were more force than needed."},
 {k:"big",e:"⚖️",h:"The decision",p:["He exceeded the right of private defence.","He was held liable."]},
 {k:"word",w:"Proportionate force",say:"pro-POR-shun-ut",parts:[["proportion","balance"]],means:"Force that matches the danger — no more than needed.",hook:"Balance the scales: danger on one side, force on the other."},
 {k:"reveal",h:"What could he have done?",hint:"Tap",items:[
  ["Options","Drive away; fire once and wait; seek help. The court looked at what was reasonably necessary at that moment."]]},
 {k:"check",q:"Why was Yogendra liable?",o:["He used more force than necessary","He had no right at all"],a:0,
  yes:"Correct.",no:"Not quite. He had a right, but went beyond it."},
 {k:"exam",h:"Use it in your exam",line:"In Yogendra Morarji v State of Gujarat, the accused fired three successive shots at men who stopped his jeep to extort money, killing one; the Supreme Court held he exceeded the right of private defence, as he used more force than necessary.",tip:"Contrast with James Martin."},
 {k:"end",h:"Remember",line:"Too much force = right of private defence exceeded."}
]),

C("jamesmartin","James Martin v State of Kerala",2004,"Supreme Court of India",[
 {k:"casehead",name:"James Martin v State of Kerala",year:"2004 ((2004) 2 SCC 203)",court:"Supreme Court of India",subject:"BNS — Private defence within limits",p:"A violent mob inside the family factory."},
 {k:"story",e:"🏭",tag:"Scene 1 · Kerala, during a bandh",h:"A shutdown day",lines:[
  "It is a bandh (shutdown) day.",
  "Activists climb over the wall into the accused's family factory.",
  "They attack the workers and cause violence."]},
 {k:"story",e:"🔫",tag:"Scene 2",h:"The firing",lines:[
  "James Martin fires his gun to stop the violent attack.",
  "A person dies.",
  "He is charged with murder."]},
 {k:"think",q:"Someone died. Can he claim private defence?",a:"Yes. The Supreme Court held his acts were within reasonable limits of private defence, given the violent attack on people and property. A person facing such danger cannot be expected to weigh his force on 'golden scales'."},
 {k:"big",e:"⚖️",h:"The decision",p:["Protected — within private defence.","Courts judge the situation as it looked at that moment."]},
 {k:"word",w:"Golden scales",say:"",parts:[["golden scales","a very exact balance"]],means:"An idea used by courts: a person in sudden danger cannot measure his response with perfect exactness.",hook:"In a crisis, nobody weighs force on jeweller's scales."},
 {k:"compare",h:"Yogendra vs James Martin",cols:["Yogendra Morarji","James Martin"],rows:[
  ["Danger","Men blocking a jeep","Violent mob attacking workers"],
  ["Other options?","Drive away, fire once","Attack in progress"],
  ["Result","Exceeded","Protected"]]},
 {k:"check",q:"Was James Martin protected?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. The Court held his acts were within reasonable limits."},
 {k:"exam",h:"Use it in your exam",line:"In James Martin v State of Kerala, the accused fired at violent bandh activists who had entered his family's factory and attacked workers; the Supreme Court held his acts were within the reasonable limits of private defence.",tip:"Use it to balance Yogendra Morarji."},
 {k:"end",h:"Remember",line:"Real, violent danger + reasonable response = protected."}
]),

C("bhimdeo","State v Bhimdeo",1936,"",[
 {k:"casehead",name:"State v Bhimdeo",year:"1936",court:"",subject:"BNS — When private defence ends",p:"He kept beating after the danger was over."},
 {k:"story",e:"🏠",tag:"Scene 1 · At night, at home",h:"An intruder",lines:[
  "A man enters the accused's house.",
  "His intention: to outrage the modesty of the accused's wife.",
  "The accused rushes to protect her."]},
 {k:"story",e:"🥀",tag:"Scene 2",h:"Too far",lines:[
  "He beats the intruder. So far, he is defending his wife.",
  "The intruder falls to the ground, helpless.",
  "The accused keeps beating him, until he dies."]},
 {k:"think",q:"He was protecting his wife. Is everything he did private defence?",a:"No. The right lasted while the danger lasted. Once the intruder fell, the danger was over. The beating after that was punishment, not defence. He was liable."},
 {k:"big",e:"⚖️",h:"The decision",p:["Liable.","Once the danger ends, the right of private defence ends."]},
 {k:"compare",h:"Before and after he fell",cols:["Before","After"],rows:[
  ["Danger?","Yes","No — he was helpless"],
  ["Beating was…","Private defence","Punishment"],
  ["Protected?","Yes","No"]],tip:"Watch the moment the danger ends."},
 {k:"check",q:"In Bhimdeo, was beating the man after he fell private defence?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Once he fell, the danger ended."},
 {k:"exam",h:"Use it in your exam",line:"In State v Bhimdeo, the accused beat an intruder who had entered to outrage his wife's modesty, and continued after the intruder fell, until he died; he was liable, as the right of private defence ends when the danger ends.",tip:"Use with BNS ss.40, 43 (duration of the right)."},
 {k:"end",h:"Remember",line:"Danger over → right over → further blows are a crime."}
]);
})(window);
