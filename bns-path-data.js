/* BNS Path v82 — short Duolingo-style lessons for Criminal Law–I (BNS, 2023), KSLU Semester I, Unit I.
   Written in our own simple words from class notes on Unit I; check the Bare Act before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
 {match:["Mayer Hans George"],name:"State of Maharashtra v Mayer Hans George",cite:"AIR 1965 SC 722, Supreme Court of India",facts:"A German passenger was flying from Zurich to Manila with gold hidden on his body. The plane stopped at Bombay. He stayed on board, but customs officers searched him and found the gold. He said he did not know about the Indian rule."},
 {match:["Chirangi"],name:"Chirangi v State",cite:"1952 Cri LJ 1212",facts:"In a moment of delusion, a man thought his own son was a tiger and attacked him with an axe. The son died."},
 {match:["Khora Ghasi"],name:"State of Orissa v Khora Ghasi",cite:"1978 Cri LJ 1305, Orissa High Court",facts:"A farmer shot an arrow at what he honestly believed was a bear eating his maize crop. The arrow hit a man, who later died."},
 {match:["Sita Ram"],name:"Sita Ram v State of Rajasthan",cite:"1998 Cri LJ 287, Rajasthan High Court",facts:"A man was digging earth with a spade. He knew labourers were nearby to collect the earth. One labourer came under the spade, was hurt and died."},
 {match:["Dudley and Stephens","Dudley"],name:"R v Dudley and Stephens",cite:"(1884) 14 QBD 273, England",facts:"After a shipwreck, two men and a boy drifted in a small boat for days without food or water. The two men killed the weak boy and ate his flesh to survive. They were rescued four days later."},
 {match:["M'Naghten","McNaghten"],name:"R v M'Naghten",cite:"(1843), House of Lords, England",facts:"Daniel M'Naghten, under an insane belief that the Prime Minister was harming him, shot and killed the Prime Minister's secretary, thinking he was the Prime Minister."},
 {match:["Kanbi Kurji"],name:"Kanbi Kurji v State",cite:"Gujarat High Court",facts:"A man believed he was Arjun of the Mahabharata. Without any reason he killed his wife and son, then told the village head that he had killed 'Karna' and others."},
 {match:["Ulla Mahapatra"],name:"Ulla Mahapatra v The King",cite:"(1950), Orissa High Court",facts:"A boy of about 11 picked up a knife, threatened another person that he would cut him into pieces, and then actually did it."},
 {match:["Tunda"],name:"Tunda v Rex",cite:"AIR 1950 All 95",facts:"Two friends who were fond of wrestling had a friendly bout. One was hurt by accident and died. There was no foul play."},
 {match:["Yogendra Morarji"],name:"Yogendra Morarji v State of Gujarat",cite:"AIR 1980 SC 660",facts:"Some men tried to stop the accused's jeep to get money from him by threat. He fired three shots one after another from his revolver. The third shot killed one of them."},
 {match:["James Martin"],name:"James Martin v State of Kerala",cite:"(2004) 2 SCC 203",facts:"During a bandh, activists climbed the wall into the accused's family factory, attacked workers and caused violence. The accused fired his gun and a person died."},
 {match:["Bhimdeo"],name:"State v Bhimdeo",cite:"(1936)",facts:"A man entered the accused's house intending to outrage his wife's modesty. The accused beat him, and kept beating him even after he fell to the ground, until he died."}
],
note:"Short study notes for revision, not legal advice. Section numbers are from the Bharatiya Nyaya Sanhita, 2023; IPC numbers are given for old books.",
units:[
/* ───────────── PART 1 ───────────── */
{id:"b1",title:"Crime and the BNS",sub:"Unit I · meaning of crime, stages, BNS basics, punishments",lessons:[
 {id:"b1l1",title:"What is a crime?",
  notes:["Kenny: crime is harmful human conduct that the State wants to prevent. Glanville Williams: a legal wrong that can be followed by criminal proceedings and punishment.",
   "Four elements: a human being, a guilty mind (mens rea), a guilty act or omission (actus reus), and injury.",
   "Maxim: actus non facit reum nisi mens sit rea — the act alone does not make a person guilty unless the mind is also guilty.",
   "Four stages: intention → preparation → attempt → completion. Intention alone is never punished. Preparation is punished only for a few offences."],
  qs:[
  {t:"mcq",q:"Which is NOT one of the four elements of a crime?",o:["Motive","Mens rea","Actus reus","Injury"],a:0,why:"The four elements are a human being, mens rea, actus reus and injury. Motive is not an element."},
  {t:"fill",q:"The four stages of a crime are intention, preparation, ___ and completion.",o:["attempt","abetment","motive"],a:0,why:"Attempt is the direct step towards the crime after preparation."},
  {t:"tf",q:"Mere intention to commit an offence, without any act, is punishable.",a:false,why:"The law does not punish a thought alone. There must be an act."},
  {t:"match",q:"Match the term to its meaning",pairs:[["Mens rea","Guilty mind"],["Actus reus","Guilty act or omission"],["Injury","Harm to body, mind, reputation or property"]],why:"A crime needs both a guilty act and a guilty mind, causing injury."},
  {t:"mcq",q:"\"Crime is harmful human conduct that the sovereign desires to prevent\" — whose definition?",o:["Kenny","Glanville Williams","Austin"],a:0,why:"This is Professor Kenny's definition."},
  {t:"tf",q:"Preparation to wage war against the Government is an example where preparation itself is punished.",a:true,why:"For a few serious offences, like preparing to wage war, preparation itself is an offence."}
 ]},
 {id:"b1l2",title:"BNS and jurisdiction",
  notes:["The Bharatiya Nyaya Sanhita, 2023 replaced the Indian Penal Code, 1860. It came into force on 1 July 2024.",
   "New in BNS: community service as a punishment, offences like organised crime and terrorist act, and snatching. Sedition as such is dropped.",
   "Section 1(3): every person who commits an offence inside India is liable, citizen or not.",
   "Section 1(4) and 1(5): BNS also reaches offences by Indian citizens abroad, on Indian ships and aircraft, and attacks on computers in India."],
  qs:[
  {t:"mcq",q:"From which date is the BNS in force?",o:["1 July 2024","25 December 2023","26 January 2024"],a:0,why:"The BNS was notified in December 2023 and came into force on 1 July 2024."},
  {t:"tf",q:"BNS applies only to Indian citizens.",a:false,why:"Section 1(3): every person, citizen or foreigner, who commits an offence in India is liable."},
  {t:"fill",q:"Theft done in a sudden, quick or forcible way is the new BNS offence of ___.",o:["snatching","dacoity","extortion"],a:0,why:"Snatching is a new offence in the BNS."},
  {t:"match",q:"Match the section to its idea",pairs:[["Section 1(3)","Offences inside India"],["Section 1(5)","Offences outside India by citizens, ships, aircraft"],["Section 2(28)","Public servant"]],why:"These are the jurisdiction and definition sections asked often in exams."},
  {t:"mcq",q:"In Mayer Hans George, the foreigner said he did not know the Indian rule on gold. The Supreme Court held…",o:["He was liable; ignorance of law is no excuse","He was not liable as a foreigner","He was protected by mistake of fact"],a:0,why:"Mistake or ignorance of law is no defence, even for a foreigner passing through India."},
  {t:"tf",q:"Foreign diplomats and ambassadors are exceptions to the territorial reach of the criminal law.",a:true,why:"Also the President and Governors, foreign sovereigns, enemy aliens and foreign armies."}
 ]},
 {id:"b1l3",title:"Punishments",
  notes:["Section 4 lists punishments: death, imprisonment for life, imprisonment (rigorous or simple), forfeiture of property, fine, and community service.",
   "Rigorous imprisonment means hard labour. Simple imprisonment has no hard labour.",
   "Community service is new in BNS. It is for small offences, and aims to reform rather than fill jails.",
   "Solitary confinement (s.11): up to 1 month if jail is up to 6 months, 2 months if up to 1 year, 3 months if more — never more than 3 months in total."],
  qs:[
  {t:"mcq",q:"Which punishment was added for the first time by the BNS?",o:["Community service","Solitary confinement","Forfeiture of property"],a:0,why:"Section 4(f) adds community service."},
  {t:"tf",q:"Simple imprisonment includes hard labour.",a:false,why:"Hard labour is part of rigorous imprisonment, not simple imprisonment."},
  {t:"fill",q:"Solitary confinement can never be more than ___ months in total.",o:["three","six","twelve"],a:0,why:"Section 11 sets a maximum of three months."},
  {t:"match",q:"Match the jail term to the most solitary confinement allowed",pairs:[["Up to 6 months","1 month"],["6 months to 1 year","2 months"],["More than 1 year","3 months"]],why:"This scale is in Section 11 (old IPC s.73)."},
  {t:"mcq",q:"If a person does not pay a fine, the court may…",o:["Order imprisonment in default","Double the fine automatically","Drop the case"],a:0,why:"The BNS allows imprisonment in default of payment of fine."},
  {t:"tf",q:"The death penalty is given only in the 'rarest of rare' cases.",a:true,why:"Courts give death only in the rarest of rare cases."}
 ]}
]},
/* ───────────── PART 2 ───────────── */
{id:"b2",title:"General Exceptions",sub:"Unit I · Sections 14–44: when an act is not an offence",lessons:[
 {id:"b2l1",title:"Mistake, accident, necessity",
  notes:["General exceptions turn an act into a non-offence. The accused must prove the exception.",
   "Mistake of fact in good faith is a defence (s.14 — believes he is bound by law; s.17 — believes he is justified by law). Mistake of law is not.",
   "Accident (s.18): no criminal intention, a lawful act, done in a lawful way, with proper care.",
   "Necessity (s.19): harm done in good faith, without criminal intention, to prevent a bigger harm."],
  qs:[
  {t:"tf",q:"Under general exceptions, the burden of proof is on the accused.",a:true,why:"The accused must show that his case falls within the exception."},
  {t:"match",q:"Match the section to the defence",pairs:[["Section 14","Mistake of fact: bound by law"],["Section 17","Mistake of fact: justified by law"],["Section 18","Accident"],["Section 19","Necessity"]],why:"These four are the first defences in the chapter on general exceptions."},
  {t:"mcq",q:"Chirangi thought his son was a tiger and killed him. He was protected under…",o:["Section 17 (mistake of fact)","Section 18 (accident)","Section 33 (trifles)"],a:0,why:"He honestly believed he was justified in killing a dangerous animal — mistake of fact."},
  {t:"mcq",q:"In Khora Ghasi, the arrow aimed at a bear killed a man. Result?",o:["Protected as an accident","Guilty of murder","Guilty because of mistake of law"],a:0,why:"A lawful act done with care, without criminal intention — protected as an accident."},
  {t:"mcq",q:"In Sita Ram, the spade hit a labourer the digger knew was nearby. Result?",o:["No accident defence — he was negligent","Protected as an accident","Protected by necessity"],a:0,why:"Accident needs proper care and caution. He did not take care, so he was liable for death by negligence."},
  {t:"tf",q:"In Dudley and Stephens, necessity was accepted as a defence to murder.",a:false,why:"No. No one may kill an innocent person to save his own life."}
 ]},
 {id:"b2l2",title:"Child, insanity, intoxication",
  notes:["Child under 7 (s.20): never an offence. The child is 'doli incapax' — incapable of crime.",
   "Child of 7 to 12 (s.21): not an offence only if he could not understand the nature and result of his act.",
   "Unsound mind (s.22): no offence if, because of unsoundness of mind, he could not know the nature of the act, or that it was wrong or against law. This is legal insanity, based on the M'Naghten rules.",
   "Intoxication (s.23) is a defence only if the intoxicant was given without his knowledge or against his will."],
  qs:[
  {t:"mcq",q:"An act of a child under seven years is…",o:["Never an offence","An offence if he understood it","Punished with fine only"],a:0,why:"Section 20: a child under 7 cannot commit a crime."},
  {t:"mcq",q:"In Ulla Mahapatra, an 11-year-old who threatened and then stabbed a person was…",o:["Held liable — he understood what he did","Protected as a child","Protected as insane"],a:0,why:"Section 21 protects a child of 7–12 only if he lacked maturity. This boy clearly understood."},
  {t:"tf",q:"Every kind of medical insanity is enough for the defence of unsound mind.",a:false,why:"Only legal insanity counts: he must be unable to know the nature of the act, or that it is wrong or against law."},
  {t:"fill",q:"The rule that every person is presumed sane until the contrary is proved comes from the ___ case.",o:["M'Naghten","Dudley and Stephens","Tunda"],a:0,why:"The M'Naghten rules (1843) are the basis of Section 22."},
  {t:"mcq",q:"Kanbi Kurji believed he was Arjun and killed his wife and son. Held?",o:["Not liable — he did not know his act was wrong","Liable — he knew he was killing","Liable — voluntary intoxication"],a:0,why:"Because of unsound mind, he did not know his act was wrong or against law."},
  {t:"tf",q:"A person who gets drunk by his own choice can use intoxication as a full defence.",a:false,why:"Only involuntary intoxication is a defence (s.23). For a voluntary drunk, knowledge is presumed (s.24)."}
 ]},
 {id:"b2l3",title:"Consent, threats, trifles",
  notes:["Consent (s.25): a person above 18 may consent to harm short of death or grievous hurt — like a wrestling bout. Maxim: volenti non fit injuria.",
   "Consent is not valid if given under fear of injury, under a misconception of fact, by an unsound or intoxicated person, or by a child under 12 (s.28).",
   "Threats (s.32): no offence if forced by a threat of instant death — but never for murder or offences against the State punishable with death.",
   "Trifles (s.33): harm so slight that a normal person would not complain is not an offence. Maxim: de minimis non curat lex."],
  qs:[
  {t:"mcq",q:"Section 25 consent to suffer harm can be given by a person above…",o:["18 years","12 years","21 years"],a:0,why:"Section 25 applies to consent by a person above 18 years."},
  {t:"match",q:"Match the maxim to its meaning",pairs:[["Volenti non fit injuria","A willing person is not wronged"],["De minimis non curat lex","The law does not care about trifles"],["Doli incapax","Incapable of committing crime"]],why:"These maxims sit behind Sections 25, 33 and 20."},
  {t:"tf",q:"Consent given under fear of injury is valid consent.",a:false,why:"Section 28: consent under fear or misconception is not consent."},
  {t:"fill",q:"Duress under Section 32 protects only when the threat is of instant ___.",o:["death","hurt","loss"],a:0,why:"Only a threat of instant death is enough — and never for murder."},
  {t:"mcq",q:"Two friends wrestled for fun; one died by accident, with no foul play (Tunda v Rex). Held?",o:["Not guilty — implied consent to the risk","Guilty of murder","Guilty of causing death by negligence"],a:0,why:"By agreeing to wrestle, each consented to the risk of accidental injury."},
  {t:"tf",q:"A person who joins a gang of dacoits on his own can later plead duress for their crimes.",a:false,why:"Section 32 does not help a person who placed himself in that situation by his own choice."}
 ]},
 {id:"b2l4",title:"Private defence",
  notes:["Sections 34–44: everyone may defend his own or another's body, and property, against an offence. The right is to prevent harm, not to punish.",
   "No private defence when there is time to get help from the police or other public authorities, and never more harm than necessary (s.37).",
   "Defence of body may go up to causing death only for serious attacks listed in s.38: fear of death or grievous hurt, rape, kidnapping, acid attack and so on.",
   "The right starts with a reasonable fear of danger and lasts only as long as that fear lasts (s.40, s.43)."],
  qs:[
  {t:"mcq",q:"Which sections of the BNS deal with private defence?",o:["Sections 34–44","Sections 14–24","Sections 4–13"],a:0,why:"Sections 34 to 44 (old IPC 96 to 106)."},
  {t:"tf",q:"There is a right of private defence even against an attack by a child or an insane person.",a:true,why:"Section 36: the right exists even if the attacker is not guilty of an offence."},
  {t:"fill",q:"There is no right of private defence when there is time to get help from the public ___.",o:["authorities","witnesses","neighbours"],a:0,why:"Section 37: if the police or other authorities can be reached in time, the right does not arise."},
  {t:"mcq",q:"Yogendra Morarji fired three shots in a row at men blocking his jeep. Held?",o:["He went beyond the right of private defence","He was fully protected","He was protected as an accident"],a:0,why:"He could have driven away or fired once and waited. He used more force than necessary."},
  {t:"mcq",q:"In James Martin, the accused fired at violent bandh activists who had broken into his factory. Held?",o:["Protected — within private defence","Guilty of murder","Guilty because police were nearby"],a:0,why:"The Supreme Court held his acts were within reasonable limits of private defence."},
  {t:"match",q:"Match the section to its rule",pairs:[["Section 38","Body: may go up to causing death"],["Section 41","Property: may go up to causing death"],["Section 44","Risk of harm to an innocent person"]],why:"Section 41 covers robbery, house-breaking at night and fire on a dwelling."},
  {t:"tf",q:"In Bhimdeo, beating the trespasser to death after he had fallen was held to be private defence.",a:false,why:"Once he fell, the danger ended, so the right ended. The accused was liable."}
 ]}
]}
]};
(root.LAW_PATHS=root.LAW_PATHS||[]).push({id:"bns-path",name:"BNS Path",short:"BNS",hash:"bnspath",key:"law-learning-bns-path-v1",
 lead:"Criminal Law–I, Unit I in short lessons. Finish one to open the next. KSLU Semester I.",data:DATA});
root.BNS_PATH=DATA;
})(window);
