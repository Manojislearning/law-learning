/* BNS Path v82 — short Duolingo-style lessons for Criminal Law–I (BNS, 2023), KSLU Semester I, Unit I.
   v99 adds Unit II (abetment, conspiracy, attempt; offences against women and children, ss.45–99) and
   Unit III (offences affecting the human body, ss.100–146).
   v100 adds Unit IV (State, public tranquillity, public justice, forgery) and Unit V (property offences,
   intimidation and defamation).
   Written in our own simple words from class notes on Unit I; check the Bare Act before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
 {match:["Kedar Nath"],name:"Kedar Nath Singh v State of Bihar",cite:"AIR 1962 SC 955",facts:"In 1953 a party worker in Bihar made a speech attacking the ruling party and officials and calling for revolution. He was charged with sedition (old IPC 124A) and challenged the section itself."},
 {match:["Mohd. Ibrahim","Mohammed Ibrahim"],name:"Mohd. Ibrahim v State of Bihar",cite:"(2009) 8 SCC 751",facts:"A man executed sale deeds in his own name, selling land that actually belonged to someone else. The real owner complained of forgery and cheating."},
 {match:["Pyare Lal"],name:"Pyare Lal Bhargava v State of Rajasthan",cite:"AIR 1963 SC 1094",facts:"A Government officer took a file home from the office, let another person replace some papers in it, and returned it to the office the next day."},
 {match:["Pratibha Rani"],name:"Pratibha Rani v Suraj Kumar",cite:"(1985) 2 SCC 370",facts:"A wife said her jewellery and other stridhan, given at her marriage, were kept by her husband and in-laws. When she was turned out, they refused to return them."},
 {match:["Subramanian Swamy"],name:"Subramanian Swamy v Union of India",cite:"(2016) 7 SCC 221",facts:"Several politicians facing criminal defamation cases challenged the defamation sections (old IPC 499 and 500) as an unreasonable restriction on free speech."},
 {match:["Sanju"],name:"Sanju v State of Madhya Pradesh",cite:"(2002) 5 SCC 371",facts:"During a quarrel, the accused told a relative to 'go and die'. Two days later the man took his own life and left a note naming the accused. He was charged with abetment of suicide."},
 {match:["Abhayanand"],name:"Abhayanand Mishra v State of Bihar",cite:"AIR 1961 SC 1698",facts:"A man applied to Patna University to sit the M.A. exam as a private candidate, falsely claiming he was a graduate and a teacher, with false certificates. The university issued an admit card, then found out and withdrew it."},
 {match:["Arnesh Kumar"],name:"Arnesh Kumar v State of Bihar",cite:"(2014) 8 SCC 273",facts:"A wife alleged that her husband's family demanded dowry and drove her out. Fearing automatic arrest under the cruelty section (old 498A IPC), the husband sought anticipatory bail, which was refused, and he appealed."},
 {match:["Govinda"],name:"Reg v Govinda",cite:"(1876) ILR 1 Bom 342",facts:"A young man knocked his wife down, put his knee on her chest and struck her two or three times on the face with his fist. The blows caused bleeding inside the skull, and she died."},
 {match:["Nanavati"],name:"K.M. Nanavati v State of Maharashtra",cite:"AIR 1962 SC 605",facts:"A naval officer learned from his wife that she was in a relationship with his friend. He dropped his family at a cinema, collected a revolver from his ship, went to the friend's flat and shot him dead."},
 {match:["Varadarajan"],name:"S. Varadarajan v State of Madras",cite:"AIR 1965 SC 942",facts:"A girl a few months short of 18 left her father's house on her own, met the accused, went with him and registered a marriage. Her father charged him with kidnapping her from lawful guardianship."},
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
]},
{id:"b3",title:"Abetment, conspiracy, attempt",sub:"Unit II · Sections 45–62: crimes before the crime",lessons:[
 {id:"b3l1",title:"Abetment",
  notes:["Section 45 (old IPC 107): a person abets a thing by (1) instigating someone to do it, (2) engaging in a conspiracy for it, if an act is done, or (3) intentionally aiding it.",
   "Section 46: the abettor is guilty even if the act abetted is never done. Section 49: if it is done, the abettor gets the same punishment as the offence, where no other rule is given.",
   "Instigation means actively goading or urging someone. Words said in anger in a quarrel, without intent, are not instigation (Sanju, 2002).",
   "Abetment of suicide (s.108, old 306) needs clear instigation or aid, with intention."],
  qs:[
  {t:"match",q:"Match the way of abetting",pairs:[["Instigation","Urging or goading someone to do it"],["Conspiracy","Agreeing with others, and an act is done"],["Intentional aid","Helping it happen on purpose"]],why:"Section 45 gives these three ways."},
  {t:"tf",q:"Abetment is an offence even if the main offence is never committed.",a:true,why:"Section 46: the act of abetting is itself enough."},
  {t:"tf",q:"In Sanju v State of Madhya Pradesh, saying 'go and die' in a quarrel was held to be instigation.",a:false,why:"Words in anger, with no intention and a two-day gap, were not instigation. The charge was quashed."},
  {t:"fill",q:"Abetment is in Section ___ of the BNS.",o:["45","61","62"],a:0,why:"45 abetment; 61 criminal conspiracy; 62 attempt."},
  {t:"mcq",q:"A gives B a gun, knowing B is going to shoot C. B shoots C. A is…",o:["An abettor by intentional aid","Not liable — he did not shoot","Liable only if paid"],a:0,why:"Supplying the means on purpose is intentional aid."}
 ]},
 {id:"b3l2",title:"Criminal conspiracy",
  notes:["Section 61(1) (old 120A): when two or more persons agree to do an illegal act, or a legal act by illegal means, it is a criminal conspiracy.",
   "If the agreement is to commit an offence, the agreement alone is enough. For other illegal acts, some act must also be done in pursuance of it.",
   "Section 61(2) (old 120B): conspiracy to commit a serious offence is punished like abetment of that offence; others up to 6 months, or fine, or both.",
   "Conspiracy is usually proved by circumstances — secret meetings, calls, money. Each conspirator is liable for acts done by the others to carry out the plan."],
  qs:[
  {t:"fill",q:"A conspiracy needs at least ___ persons.",o:["two","three","five"],a:0,why:"One person cannot agree with himself."},
  {t:"tf",q:"For a conspiracy to commit an offence, the agreement alone is enough.",a:true,why:"No further act is needed. For other illegal acts, an act in pursuance is needed."},
  {t:"mcq",q:"How is conspiracy usually proved?",o:["By circumstantial evidence","Only by a written agreement","Only by confession"],a:0,why:"Conspiracies are secret, so courts rely on surrounding facts."},
  {t:"match",q:"Match the BNS section to its old IPC section",pairs:[["Section 61","120A and 120B"],["Section 45","107"],["Section 62","511"]],why:"Exams often ask for both numbers."},
  {t:"tf",q:"In a conspiracy, a member is liable only for what he personally did.",a:false,why:"Each conspirator is liable for acts done by any of them to carry out the common plan."}
 ]},
 {id:"b3l3",title:"Attempt",
  notes:["A crime has four stages: intention, preparation, attempt and commission. Intention and preparation are usually not punished; attempt and commission are.",
   "Preparation is punished only in a few cases, like preparing to wage war against India or to commit dacoity.",
   "Section 62 (old 511): attempting an offence punishable with imprisonment is punished with up to half the longest term, or fine, or both.",
   "Abhayanand Mishra (1961): attempt starts when preparation is over and the person does an act towards the offence. An impossible attempt, like picking an empty pocket, is still an attempt."],
  qs:[
  {t:"match",q:"Put each step in the right stage",pairs:[["Deciding to kill","Intention"],["Buying poison","Preparation"],["Putting poison in the tea","Attempt"]],why:"Usually only attempt and completion are punished."},
  {t:"tf",q:"In Abhayanand Mishra v State of Bihar, applying with false certificates and getting an admit card was held to be an attempt to cheat.",a:true,why:"Preparation was over when he sent the application; that was an act towards cheating."},
  {t:"fill",q:"Attempt is punished with up to ___ the longest term for the offence.",o:["half","one-third","double"],a:0,why:"Section 62, unless a special section (like s.109 attempt to murder) applies."},
  {t:"mcq",q:"A puts his hand in B's pocket to steal, but it is empty. A is…",o:["Guilty of attempt to commit theft","Not guilty — nothing to steal","Guilty of theft"],a:0,why:"Impossibility does not save him; the illustration to the section says so."},
  {t:"tf",q:"Preparation to commit dacoity is punishable.",a:true,why:"Dacoity and waging war are exceptions where preparation itself is an offence."}
 ]}
]},
{id:"b4",title:"Crimes against women and children",sub:"Unit II · Sections 63–99",lessons:[
 {id:"b4l1",title:"Rape and consent",
  notes:["Section 63 (old 375) defines rape by a man in seven circumstances, e.g. against her will, without her consent, consent got by fear or by pretending to be her husband, or when she is under 18.",
   "Consent means a clear, voluntary agreement shown by words or acts. Not resisting physically is not consent.",
   "Exception: sexual acts by a man with his own wife, not under 18, are not rape. Section 64: at least 10 years, up to life. Section 70: gang rape.",
   "Section 69 (new): sex by deceitful means or a false promise to marry is an offence (up to 10 years). Section 72: no one may disclose the victim's identity."],
  qs:[
  {t:"tf",q:"Not resisting physically means the woman consented.",a:false,why:"Section 63 says lack of physical resistance is not, by itself, consent."},
  {t:"fill",q:"Under Section 63, consent of a girl below ___ years does not count.",o:["18","16","21"],a:0,why:"The age of consent is 18."},
  {t:"mcq",q:"Which offence is new in the BNS?",o:["Sex by false promise to marry (s.69)","Rape (s.63)","Outraging modesty (s.74)"],a:0,why:"Earlier, courts dealt with such cases under rape; now there is a separate section."},
  {t:"match",q:"Match the section",pairs:[["Section 63","Definition of rape"],["Section 64","Punishment: at least 10 years"],["Section 72","No disclosure of the victim's identity"]],why:"Learn definition, punishment and identity protection together."},
  {t:"tf",q:"Newspapers may print the name of a rape victim if the story is true.",a:false,why:"Section 72 makes disclosing her identity an offence, with narrow exceptions."}
 ]},
 {id:"b4l2",title:"Modesty, harassment, stalking",
  notes:["Section 74 (old 354): assault or criminal force on a woman intending to outrage her modesty — 1 to 5 years.",
   "Section 75: sexual harassment (unwelcome physical contact, demands, showing pornography, sexual remarks). Section 76: assault with intent to disrobe. Section 77: voyeurism — watching or capturing images of a woman in a private act.",
   "Section 78 (old 354D): stalking — following or repeatedly contacting a woman despite her clear disinterest, or monitoring her online. First conviction up to 3 years.",
   "Section 79 (old 509): a word, gesture or act intended to insult a woman's modesty."],
  qs:[
  {t:"match",q:"Match the act to the section",pairs:[["Following and messaging her despite 'no'","Section 78 (stalking)"],["Secretly filming her in a changing room","Section 77 (voyeurism)"],["An obscene gesture to insult her","Section 79"]],why:"Each has its own section in the BNS."},
  {t:"fill",q:"Assault to outrage a woman's modesty is in Section ___.",o:["74","79","85"],a:0,why:"Section 74, old IPC 354."},
  {t:"tf",q:"Monitoring a woman's internet or email use can be stalking.",a:true,why:"Section 78 covers online monitoring too."},
  {t:"mcq",q:"Stalking, first conviction, is punishable with up to…",o:["3 years","7 years","Life"],a:0,why:"Up to 3 years and fine; a second conviction up to 5 years."},
  {t:"tf",q:"For Section 79, a word or gesture is enough; no touching is needed.",a:true,why:"It covers words, sounds, gestures or showing objects meant to insult modesty."}
 ]},
 {id:"b4l3",title:"Dowry death, cruelty, bigamy",
  notes:["Section 80 (old 304B): dowry death — a woman dies by burns, injury or unusual circumstances within 7 years of marriage, and soon before death was treated cruelly for dowry. At least 7 years, up to life.",
   "The court then presumes the husband or relative caused it (Bharatiya Sakshya Adhiniyam, s.118).",
   "Section 85 (old 498A): cruelty by husband or relatives — up to 3 years. Section 86 defines cruelty: conduct likely to drive her to suicide or grave injury, or harassment for dowry.",
   "Arnesh Kumar (2014): no automatic arrest in such cases; police must justify it. Section 82: bigamy, up to 7 years."],
  qs:[
  {t:"fill",q:"Dowry death applies if death occurs within ___ years of marriage.",o:["7","5","10"],a:0,why:"Section 80 needs death within seven years and cruelty for dowry soon before death."},
  {t:"mcq",q:"Cruelty by husband or relatives is in Section…",o:["85 (old 498A)","80 (old 304B)","82 (old 494)"],a:0,why:"85 cruelty; 80 dowry death; 82 bigamy."},
  {t:"tf",q:"In Arnesh Kumar v State of Bihar, the Court said police must arrest the husband at once in every cruelty case.",a:false,why:"It said the opposite: arrest is not automatic; police must record reasons and magistrates must check them."},
  {t:"match",q:"Match the old IPC section to the new BNS section",pairs:[["304B","80"],["498A","85"],["494","82"]],why:"Exams often ask for both numbers."},
  {t:"tf",q:"Adultery is an offence under the BNS.",a:false,why:"It was struck down in Joseph Shine (2018) and left out of the BNS."}
 ]},
 {id:"b4l4",title:"Offences against children and the unborn",
  notes:["Sections 88–92: causing miscarriage. With the woman's consent, up to 3 years (7 if quick with child); without consent, up to life. Lawful termination under the Medical Termination of Pregnancy Act is not an offence.",
   "Section 93: abandoning a child under 12 — up to 7 years. Section 94: secretly disposing of a dead child's body to conceal its birth.",
   "Section 95 (new): hiring or using a child to commit an offence. Section 96: procuring a child under 18 for illicit sex.",
   "Sections 98–99: selling or buying a child for prostitution. Special law: the POCSO Act, 2012."],
  qs:[
  {t:"tf",q:"A doctor ending a pregnancy lawfully under the MTP Act commits an offence under Section 88.",a:false,why:"Section 88 covers miscarriage not caused in good faith to save life; lawful termination under the MTP Act is allowed."},
  {t:"fill",q:"Abandoning a child under ___ years is an offence under Section 93.",o:["12","16","18"],a:0,why:"By a parent or person in charge, intending to abandon the child."},
  {t:"mcq",q:"Which offence is new in the BNS?",o:["Hiring a child to commit an offence (s.95)","Concealment of birth (s.94)","Causing miscarriage (s.88)"],a:0,why:"Section 95 punishes using children in crime."},
  {t:"match",q:"Match the law",pairs:[["POCSO Act, 2012","Sexual offences against children"],["MTP Act, 1971","Lawful termination of pregnancy"],["Section 98","Selling a child for prostitution"]],why:"Special laws work alongside the BNS."},
  {t:"tf",q:"Causing miscarriage without the woman's consent is more serious than with consent.",a:true,why:"Without consent it can go up to life imprisonment."}
 ]}
]},
{id:"b5",title:"Offences against the body",sub:"Unit III · Sections 100–146",lessons:[
 {id:"b5l1",title:"Culpable homicide and murder",
  notes:["Section 100 (old 299): culpable homicide — causing death with intention to cause death, or to cause injury likely to cause death, or with knowledge that the act is likely to cause death.",
   "Section 101 (old 300): culpable homicide is murder when the act is done with intention to cause death, or injury the person knows will likely kill this victim, or injury sufficient in the ordinary course of nature to cause death, or an imminently dangerous act.",
   "All murder is culpable homicide, but not all culpable homicide is murder. The difference is the degree of intention and probability of death (Reg v Govinda, 1876)."],
  qs:[
  {t:"tf",q:"All murders are culpable homicides, but not all culpable homicides are murders.",a:true,why:"Murder is the more serious form of culpable homicide."},
  {t:"match",q:"Match the BNS section to the IPC section",pairs:[["Section 100","299 (culpable homicide)"],["Section 101","300 (murder)"],["Section 103","302 (punishment for murder)"]],why:"The new numbers start from 100."},
  {t:"mcq",q:"In Reg v Govinda, the husband's blows to his wife's face were held to be…",o:["Culpable homicide not amounting to murder","Murder","No offence"],a:0,why:"The injury was likely to cause death but not sufficient in the ordinary course of nature."},
  {t:"fill",q:"An injury 'sufficient in the ordinary course of ___ to cause death' makes it murder.",o:["nature","law","time"],a:0,why:"This is clause 'thirdly' of the murder section."},
  {t:"tf",q:"Culpable homicide needs either intention or knowledge.",a:true,why:"Without intention or knowledge, a death may be negligence (s.106), not culpable homicide."}
 ]},
 {id:"b5l2",title:"Exceptions to murder and punishment",
  notes:["Five exceptions make it culpable homicide, not murder: grave and sudden provocation; exceeding private defence; a public servant exceeding powers in good faith; sudden fight without premeditation; death of a person above 18 who consented.",
   "Provocation must be grave and sudden, and the killing must happen before the accused has time to cool down (Nanavati, 1962).",
   "Section 103: murder — death or life imprisonment, and fine. 103(2) (new): murder by a group of five or more on grounds like caste, religion or language (mob lynching).",
   "Section 105: culpable homicide not amounting to murder. Death penalty only in the 'rarest of rare' cases (Bachan Singh, 1980)."],
  qs:[
  {t:"mcq",q:"In K.M. Nanavati v State of Maharashtra, why did provocation fail?",o:["He had time to cool down","He did not own a gun","The victim had consented"],a:0,why:"Hours passed between the confession and the shooting, so the provocation was not 'sudden'."},
  {t:"match",q:"Match the exception",pairs:[["Grave and sudden provocation","Loss of self-control"],["Sudden fight","No premeditation, heat of passion"],["Consent","Victim above 18 agreed"]],why:"These turn murder into culpable homicide not amounting to murder."},
  {t:"fill",q:"Murder by a group of ___ or more on grounds like caste or religion is covered by s.103(2).",o:["five","three","ten"],a:0,why:"This new clause targets mob lynching."},
  {t:"tf",q:"The punishment for murder is death or imprisonment for life, and fine.",a:true,why:"Section 103(1), old IPC 302."},
  {t:"tf",q:"The death penalty is the normal punishment for murder.",a:false,why:"Life imprisonment is the rule; death only in the 'rarest of rare' cases."}
 ]},
 {id:"b5l3",title:"Negligence, suicide abetment, attempt to murder",
  notes:["Section 106(1) (old 304A): causing death by a rash or negligent act not amounting to culpable homicide — up to 5 years; for a registered doctor during a medical procedure, up to 2 years.",
   "106(2): rash or negligent driving causing death and escaping without reporting — up to 10 years. It was put on hold when the BNS began, after truck drivers protested; check its current status.",
   "Section 108: abetment of suicide — up to 10 years. Attempt to commit suicide is no longer a general offence in the BNS.",
   "Section 109 (old 307): attempt to murder — up to 10 years; if hurt is caused, up to life."],
  qs:[
  {t:"fill",q:"Causing death by negligence is in Section ___ of the BNS.",o:["106","101","109"],a:0,why:"106 (old 304A). 101 is murder; 109 is attempt to murder."},
  {t:"tf",q:"Under Section 106(1), a registered doctor causing death by negligence during a procedure gets a lower maximum (2 years).",a:true,why:"The general maximum is 5 years; doctors in medical procedures up to 2 years."},
  {t:"mcq",q:"What is the key difference between s.106 and culpable homicide?",o:["No intention or knowledge of causing death","The weapon used","The age of the victim"],a:0,why:"Negligence lacks the mental element of culpable homicide."},
  {t:"match",q:"Match the BNS section to the old IPC section",pairs:[["Section 106","304A"],["Section 108","306"],["Section 109","307"]],why:"Exams often ask for both numbers."},
  {t:"tf",q:"Attempt to murder is punished even if no hurt is caused.",a:true,why:"Up to 10 years; more if hurt is caused."}
 ]},
 {id:"b5l4",title:"Hurt, grievous hurt, restraint",
  notes:["Section 114 (old 319): hurt — causing bodily pain, disease or infirmity. Section 115(2): voluntarily causing hurt — up to 1 year, or fine up to ₹10,000, or both.",
   "Section 116 (old 320): grievous hurt — eight kinds, e.g. emasculation, loss of sight or hearing, loss of a limb or joint, permanent disfigurement of head or face, fracture, or hurt causing severe pain or inability to do normal work for 15 days.",
   "Section 124: acid attack — at least 10 years, up to life; fine paid to the victim.",
   "Section 126: wrongful restraint (stopping someone going where they have a right to go). Section 127: wrongful confinement (enclosing them on all sides)."],
  qs:[
  {t:"fill",q:"Under the BNS, hurt that stops a person from normal work for ___ days is grievous.",o:["15","20","30"],a:0,why:"The IPC said 20 days; the BNS reduced it to 15."},
  {t:"match",q:"Match the term to its meaning",pairs:[["Hurt","Bodily pain, disease or infirmity"],["Wrongful restraint","Blocking one direction"],["Wrongful confinement","Blocking all directions"]],why:"Confinement is a stronger form of restraint."},
  {t:"mcq",q:"Which of these is grievous hurt?",o:["A fractured arm","A slap that hurts for a minute","A bruise on the leg"],a:0,why:"Fracture or dislocation of a bone or tooth is listed in Section 116."},
  {t:"tf",q:"In an acid attack case, the fine is paid to the victim.",a:true,why:"Section 124: the fine must be just and reasonable to meet medical expenses and is paid to the victim."},
  {t:"tf",q:"Locking a person in a room is wrongful restraint, not wrongful confinement.",a:false,why:"Enclosing on all sides is wrongful confinement."}
 ]},
 {id:"b5l5",title:"Kidnapping and abduction",
  notes:["Section 137 (old 359–361): kidnapping from India, or from lawful guardianship — taking or enticing a child (under 18, boy or girl) or a person of unsound mind from the guardian without consent. Up to 7 years.",
   "Section 138 (old 362): abduction — making any person go from a place by force or deceit. It is punished only with a purpose, like murder or ransom.",
   "Varadarajan (1965): if a minor leaves home on her own and the accused plays no active part, there is no 'taking', so no kidnapping.",
   "Section 140(2): kidnapping for ransom — death or life. Section 139: kidnapping or maiming a child for begging."],
  qs:[
  {t:"match",q:"Match kidnapping vs abduction",pairs:[["Kidnapping","Child or person of unsound mind"],["Abduction","Any person, by force or deceit"]],why:"Kidnapping protects guardianship; abduction punishes the means used."},
  {t:"fill",q:"Under the BNS, kidnapping from lawful guardianship protects a child under ___ years.",o:["18","16","14"],a:0,why:"The IPC said 16 for boys and 18 for girls; the BNS uses 18 for all children."},
  {t:"tf",q:"In S. Varadarajan v State of Madras, the accused was held guilty of kidnapping.",a:false,why:"The girl left home on her own; he did not 'take' or 'entice' her, so he was acquitted."},
  {t:"mcq",q:"Consent of the child in kidnapping is…",o:["Irrelevant; only the guardian's consent matters","A full defence","Needed for the offence"],a:0,why:"The offence is against the guardian's right, so the minor's consent does not help."},
  {t:"tf",q:"Kidnapping for ransom can be punished with death.",a:true,why:"Section 140(2), old IPC 364A."}
 ]}
]},
{id:"b6",title:"The State, public peace and justice",sub:"Unit IV · Sections 147–269 and 335–343",lessons:[
 {id:"b6l1",title:"Offences against the State",
  notes:["Section 147 (old 121): waging, attempting or abetting war against the Government of India — death or life imprisonment. Section 148: conspiracy for it. Section 149: collecting arms to wage war.",
   "Sedition (old 124A) is gone. Kedar Nath Singh (1962) had limited it to words that tend to cause violence or public disorder; in 2022 the Supreme Court put it on hold.",
   "Section 152 (new): exciting secession, armed rebellion or subversive activities, or endangering the sovereignty, unity and integrity of India — life, or up to 7 years.",
   "Criticising Government measures to change them by lawful means is not an offence under Section 152."],
  qs:[
  {t:"fill",q:"Waging war against the Government of India is in Section ___ of the BNS.",o:["147","152","196"],a:0,why:"147 (old IPC 121): death or imprisonment for life, and fine."},
  {t:"tf",q:"The word 'sedition' appears in the BNS.",a:false,why:"Old 124A was dropped. Section 152 deals with acts endangering sovereignty, unity and integrity."},
  {t:"tf",q:"In Kedar Nath Singh v State of Bihar, sedition was limited to words tending to cause violence or public disorder.",a:true,why:"The Court upheld 124A but read it down to protect strong criticism of the Government."},
  {t:"mcq",q:"Which is NOT an offence under Section 152?",o:["Criticising a Government policy to change it lawfully","Encouraging armed rebellion","Exciting secession"],a:0,why:"The Explanation to Section 152 protects lawful criticism."},
  {t:"match",q:"Match the section",pairs:[["Section 147","Waging war against the Government"],["Section 149","Collecting arms to wage war"],["Section 152","Endangering sovereignty, unity and integrity"]],why:"Chapter VII: offences against the State."}
 ]},
 {id:"b6l2",title:"Unlawful assembly, rioting, affray",
  notes:["Section 189 (old 141): an assembly of five or more persons is unlawful if their common object is, e.g., to overawe the Government by criminal force, resist the law, or commit mischief, trespass or another offence.",
   "Section 190 (old 149): every member is guilty of an offence committed by any member in prosecution of the common object.",
   "Section 191 (old 146–148): rioting — force or violence used by an unlawful assembly; up to 2 years, or 5 if armed with a deadly weapon. Section 194: affray — two or more fighting in a public place and disturbing public peace.",
   "Section 3(5) (old 34): common intention — acts done by several persons sharing a plan. Section 196 (old 153A): promoting enmity between groups."],
  qs:[
  {t:"fill",q:"An unlawful assembly needs at least ___ persons.",o:["five","two","ten"],a:0,why:"Section 189. Affray needs only two."},
  {t:"tf",q:"Under Section 190, every member of an unlawful assembly can be guilty of an offence another member commits for the common object.",a:true,why:"This is constructive liability (old 149)."},
  {t:"match",q:"Match the term",pairs:[["Unlawful assembly","Five or more with a common unlawful object"],["Rioting","Force or violence used by an unlawful assembly"],["Affray","Two or more fighting in public"]],why:"Number and violence are the keys."},
  {t:"mcq",q:"Common object (s.190) differs from common intention (s.3(5)) because…",o:["Common object needs no prior meeting of minds","Common intention needs five persons","They are the same"],a:0,why:"Common intention needs a pre-arranged plan; common object needs five or more sharing an object."},
  {t:"tf",q:"Two people fighting in a private bedroom is affray.",a:false,why:"Affray needs a public place and disturbance of public peace."}
 ]},
 {id:"b6l3",title:"False evidence and public justice",
  notes:["Section 227 (old 191): giving false evidence — a person bound by oath or law to tell the truth makes a statement he knows or believes to be false. This is commonly called perjury.",
   "Section 228 (old 192): fabricating false evidence — creating a false circumstance, entry or document so that it appears as evidence in a proceeding.",
   "Section 229 (old 193): false evidence in a judicial proceeding — up to 7 years and fine up to ₹10,000.",
   "Section 238 (old 201): causing evidence to disappear to protect an offender. Section 248 (old 211): bringing a false criminal charge to injure someone."],
  qs:[
  {t:"match",q:"Match the section to the offence",pairs:[["Section 227","Giving false evidence"],["Section 228","Fabricating false evidence"],["Section 238","Causing evidence to disappear"]],why:"Chapter XIV: offences against public justice."},
  {t:"mcq",q:"A witness on oath says he saw the accused at the scene, knowing it is untrue. This is…",o:["Giving false evidence","Fabricating false evidence","Defamation"],a:0,why:"A false statement on oath is giving false evidence (s.227)."},
  {t:"tf",q:"Planting a knife at a scene so that police find it is fabricating false evidence.",a:true,why:"Creating a false circumstance meant to be used as evidence is s.228."},
  {t:"fill",q:"False evidence in a judicial proceeding is punishable with up to ___ years.",o:["7","3","2"],a:0,why:"Section 229(1), with fine up to ₹10,000."},
  {t:"tf",q:"Burning a dead body to hide a murder done by a friend is an offence.",a:true,why:"Section 238: causing disappearance of evidence to screen the offender."}
 ]},
 {id:"b6l4",title:"Forgery",
  notes:["Section 335 (old 464): making a false document — making or altering a document so that people believe it was made or authorised by someone who did not make or authorise it.",
   "Section 336 (old 463, 465): forgery is making a false document with intent to cause damage, support a false claim, or commit fraud — up to 2 years; for cheating, up to 7 years.",
   "Section 338 (old 467): forging a valuable security or will — life or up to 10 years. Section 340 (old 470–471): using a forged document as genuine is punished as forgery.",
   "Mohd. Ibrahim (2009): selling land you do not own, in your own name, is not making a false document, so it is not forgery."],
  qs:[
  {t:"tf",q:"In Mohd. Ibrahim v State of Bihar, selling another's land in one's own name was held to be forgery.",a:false,why:"The deed was what it claimed to be — executed by him. A false claim of title is not a false document."},
  {t:"mcq",q:"Which is a 'false document'?",o:["A cheque signed with someone else's signature","A true letter with a spelling mistake","A diary with your own opinions"],a:0,why:"It falsely appears to be made by the account holder."},
  {t:"fill",q:"Forgery of a will is in Section ___ of the BNS.",o:["338","336","318"],a:0,why:"Wills and valuable securities: life or up to 10 years."},
  {t:"match",q:"Match the BNS section to the old IPC section",pairs:[["Section 335","464"],["Section 336","463"],["Section 340","470 and 471"]],why:"Exams often ask for both numbers."},
  {t:"tf",q:"Using a forged document knowing it is forged is punished as if you had forged it.",a:true,why:"Section 340(2)."}
 ]}
]},
{id:"b7",title:"Property offences and defamation",sub:"Unit V · Sections 303–334 and 351–356",lessons:[
 {id:"b7l1",title:"Theft and snatching",
  notes:["Section 303 (old 378): theft — intending to take dishonestly any movable property out of the possession of a person without consent, and moving it for that purpose.",
   "Five parts: dishonest intention, movable property, out of another's possession, without consent, and moving it. Taking even for a short time is enough (Pyare Lal Bhargava, 1963).",
   "Punishment up to 3 years. New: a first-time thief of property under ₹5,000 who returns it may get community service.",
   "Section 304 (new): snatching — suddenly or forcibly grabbing property from a person; up to 3 years. Section 305: theft in a house, vehicle or place of worship — up to 7 years."],
  qs:[
  {t:"tf",q:"In Pyare Lal Bhargava v State of Rajasthan, taking a file home for one night and returning it was held to be theft.",a:true,why:"A dishonest taking, even temporary, causes wrongful loss and wrongful gain."},
  {t:"mcq",q:"Which can be the subject of theft?",o:["A bicycle","A piece of land","A house"],a:0,why:"Only movable property; land and houses are immovable."},
  {t:"fill",q:"Snatching is a new offence under Section ___.",o:["304","303","309"],a:0,why:"Section 304 covers sudden or forcible grabbing, like chain snatching."},
  {t:"match",q:"Match the ingredient of theft to its example",pairs:[["Dishonest intention","Intends wrongful gain or loss"],["Without consent","Owner did not agree"],["Moving","Shifting the property to take it"]],why:"All five ingredients must be proved."},
  {t:"tf",q:"A person can commit theft of his own property.",a:true,why:"If he dishonestly takes it from someone who lawfully holds it, e.g. a pawnbroker (illustration to the section)."}
 ]},
 {id:"b7l2",title:"Extortion, robbery, dacoity",
  notes:["Section 308 (old 383): extortion — putting a person in fear of injury and dishonestly making them hand over property. Up to 7 years.",
   "Section 309 (old 390): robbery — theft or extortion with violence or fear of instant death, hurt or wrongful restraint. Up to 10 years; on a highway at night, up to 14.",
   "Section 310 (old 391, 395): dacoity — robbery by five or more persons together. Life, or up to 10 years. Preparing for dacoity is also punished.",
   "Theft → robbery when violence is used; extortion → robbery when the fear is instant and the victim is present."],
  qs:[
  {t:"match",q:"Match the offence to its key feature",pairs:[["Extortion","Fear makes the victim hand over property"],["Robbery","Theft or extortion with violence or instant fear"],["Dacoity","Robbery by five or more"]],why:"Each is a step up from the last."},
  {t:"fill",q:"Dacoity needs at least ___ persons.",o:["five","three","two"],a:0,why:"Section 310: five or more persons conjointly."},
  {t:"mcq",q:"A threatens on the phone to publish B's photos unless B pays. B pays. This is…",o:["Extortion","Robbery","Theft"],a:0,why:"Fear of injury, not instant violence in B's presence — extortion."},
  {t:"tf",q:"Preparing to commit dacoity is itself an offence.",a:true,why:"Section 310(4) — one of the rare cases where preparation is punished."},
  {t:"tf",q:"Robbery on a highway between sunset and sunrise can get up to 14 years.",a:true,why:"Section 309(4)."}
 ]},
 {id:"b7l3",title:"Misappropriation and criminal breach of trust",
  notes:["Section 314 (old 403): dishonest misappropriation — property comes into your hands innocently (e.g. found), but you dishonestly keep it as your own. 6 months to 2 years.",
   "Section 316 (old 405–409): criminal breach of trust — property is entrusted to you, and you dishonestly use or dispose of it against the trust. Up to 5 years; by a public servant, banker or agent, up to life.",
   "Pratibha Rani (1985): a wife's stridhan kept by the husband or in-laws is held in trust; refusing to return it is criminal breach of trust.",
   "Section 317 (old 410–414): dishonestly receiving stolen property."],
  qs:[
  {t:"tf",q:"In Pratibha Rani v Suraj Kumar, refusing to return a wife's stridhan was held to be criminal breach of trust.",a:true,why:"Stridhan is her absolute property; the husband holds it as a trustee."},
  {t:"mcq",q:"Ravi finds a wallet on the road and keeps it, though the ID shows the owner. This is…",o:["Dishonest misappropriation","Theft","Extortion"],a:0,why:"It came to him innocently; keeping it dishonestly is s.314. It was not taken from anyone's possession."},
  {t:"fill",q:"The key word in criminal breach of trust is ___.",o:["entrustment","violence","fear"],a:0,why:"Property must first be entrusted to the accused."},
  {t:"match",q:"Match the offence",pairs:[["Theft","Taken from another's possession"],["Criminal breach of trust","Entrusted, then dishonestly used"],["Misappropriation","Came innocently, then kept dishonestly"]],why:"Look at how the property first reached the accused."},
  {t:"tf",q:"A bank manager who uses customers' deposits for himself faces a heavier punishment than an ordinary person.",a:true,why:"Section 316(5): public servant, banker, merchant or agent — up to life."}
 ]},
 {id:"b7l4",title:"Cheating",
  notes:["Section 318 (old 415): cheating — deceiving a person and so dishonestly or fraudulently inducing them to deliver property, or to do or not do something that causes them harm.",
   "The intention to deceive must exist at the start. A mere failure to keep a promise later is a breach of contract, not cheating (Hridaya Ranjan, 2000).",
   "Section 318(2): up to 3 years. 318(4) (old 420): cheating and dishonestly inducing delivery of property — up to 7 years.",
   "Section 319 (old 416, 419): cheating by personation — pretending to be someone else."],
  qs:[
  {t:"tf",q:"Every breach of a promise to pay is cheating.",a:false,why:"Only if there was a dishonest intention to deceive from the very beginning."},
  {t:"fill",q:"Old IPC 420 is now Section 318(___).",o:["4","2","1"],a:0,why:"Cheating and dishonestly inducing delivery of property — up to 7 years."},
  {t:"mcq",q:"A person sells a fake gold chain as real gold. This is…",o:["Cheating","Theft","Mischief"],a:0,why:"Deceiving the buyer into paying money is cheating."},
  {t:"match",q:"Match the case to the idea",pairs:[["Pratibha Rani","Criminal breach of trust"],["Pyare Lal","Temporary taking is theft"],["Mohd. Ibrahim","Not a false document"]],why:"Three property-offence cases to remember."},
  {t:"tf",q:"Pretending to be a bank officer on the phone to get an OTP is cheating by personation.",a:true,why:"Section 319: cheating by pretending to be another person."}
 ]},
 {id:"b7l5",title:"Mischief and criminal trespass",
  notes:["Section 324 (old 425): mischief — intending or knowing that you will cause wrongful loss or damage, you destroy property or change it so its value or use is reduced. Up to 6 months; more for bigger loss.",
   "Section 329 (old 441): criminal trespass — entering another's property to commit an offence, or to intimidate, insult or annoy the person in possession, or staying there unlawfully with that intent.",
   "House-trespass: criminal trespass into a building used as a dwelling, place of worship or for keeping property. Trespass: up to 3 months; house-trespass up to 1 year.",
   "Section 330–331: lurking house-trespass and house-breaking, more serious if by night."],
  qs:[
  {t:"tf",q:"Mischief needs the property to be destroyed completely.",a:false,why:"Any change that reduces its value or usefulness is enough."},
  {t:"mcq",q:"Entering a neighbour's house to insult him is…",o:["House-trespass","Mischief","Affray"],a:0,why:"Entry into a dwelling with intent to insult is house-trespass."},
  {t:"fill",q:"Criminal trespass is in Section ___ of the BNS.",o:["329","324","303"],a:0,why:"329 (old 441, 447, 448)."},
  {t:"match",q:"Match the act to the offence",pairs:[["Cutting a neighbour's water pipe","Mischief"],["Entering a field to annoy the owner","Criminal trespass"],["Entering a home at night by breaking a window","House-breaking"]],why:"Damage vs unlawful entry."},
  {t:"tf",q:"Mere entry on land without any intent to commit an offence, annoy or insult is not criminal trespass.",a:true,why:"Criminal trespass needs one of the intentions listed in s.329; otherwise it is only a civil trespass."}
 ]},
 {id:"b7l6",title:"Intimidation and defamation",
  notes:["Section 351 (old 503, 506): criminal intimidation — threatening injury to a person, reputation or property to make them do or stop doing something. Up to 2 years; up to 7 for threats to kill or cause grievous hurt.",
   "Section 356 (old 499, 500): defamation — making or publishing an imputation about a person, intending or knowing it will harm their reputation.",
   "There are ten exceptions, e.g. truth for the public good, fair comment on public servants or public questions, and good-faith complaints to proper authorities.",
   "Punishment: simple imprisonment up to 2 years, fine, or community service (new). Subramanian Swamy (2016) upheld criminal defamation."],
  qs:[
  {t:"tf",q:"In Subramanian Swamy v Union of India, criminal defamation was struck down.",a:false,why:"It was upheld: reputation is part of Article 21, and defamation is a reasonable restriction under 19(2)."},
  {t:"mcq",q:"Which is a defence to defamation?",o:["Truth, published for the public good","The victim is rich","It was said in English"],a:0,why:"Exception 1 needs both truth and public good."},
  {t:"fill",q:"Criminal intimidation is in Section ___ of the BNS.",o:["351","356","318"],a:0,why:"351 (old 503 and 506)."},
  {t:"match",q:"Match the exception",pairs:[["Fair comment on a public servant's conduct","Exception 2"],["Complaint in good faith to the police","Exception 8"],["Truth for the public good","Exception 1"]],why:"Ten exceptions in s.356 — learn at least five."},
  {t:"tf",q:"Community service is a new punishment for defamation under the BNS.",a:true,why:"Section 356(2) adds community service as an option."}
 ]}
]}
]};
(root.LAW_PATHS=root.LAW_PATHS||[]).push({id:"bns-path",name:"BNS Path",short:"BNS",hash:"bnspath",key:"law-learning-bns-path-v1",
 lead:"Criminal Law–I (BNS) in short lessons: all five units, from crime and exceptions to property offences and defamation. Finish one to open the next. KSLU Semester I.",data:DATA});
root.BNS_PATH=DATA;
})(window);
