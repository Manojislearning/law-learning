/* Lesson Scroll v87 — BNS Path (Criminal Law–I, Unit I), 7 lessons, long beginner versions.
   Same method as the Torts scrolls: story first, hard words one by one (say it, split it, remember it),
   side-by-side comparisons, sorting practice, case stories, then the exam line.
   Built from the checked notes in bns-path-data.js. BNS sections with old IPC numbers. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ PART 1 — CRIME AND THE BNS ═════════════ */
b1l1:{title:"What is a crime?",cards:[
 {k:"big",e:"🚔",h:"What is a crime?",p:["You already know the word. But in law, 'crime' has a careful meaning.","Three parts: a story, the Latin words, and the four stages of a crime."]},
 {k:"chapter",n:"Part 1",h:"Crime vs tort, again",p:"You met tort first. Now the other side."},
 {k:"compare",h:"Who acts against the wrongdoer?",cols:["Tort","Crime"],rows:[
  ["Wrong against","A person","Society and the State"],
  ["Case filed by","The person hurt","The State (police, prosecutor)"],
  ["Result","Money (damages)","Punishment: jail, fine"],
  ["Main law","Case law","Bharatiya Nyaya Sanhita, 2023"]],tip:"Tort = I sue you. Crime = the State punishes you."},
 {k:"reveal",h:"Two famous definitions",hint:"Tap each name",items:[
  ["Kenny","Crime is harmful human conduct that the State wants to prevent."],
  ["Glanville Williams","A legal wrong that can be followed by criminal proceedings and punishment."]]},
 {k:"chapter",n:"Part 2",h:"The Latin you must know",p:"Three phrases. Every criminal law answer uses them."},
 {k:"word",w:"Mens rea",say:"menz RAY-uh",parts:[["mens","mind"],["rea","guilty"]],means:"A guilty mind — intention or knowledge to do wrong.",ex:"Ravi plans to steal Suresh's phone. That plan is mens rea.",hook:"MENS = MENtal. Mens rea = the guilty MENTAL part."},
 {k:"word",w:"Actus reus",say:"AK-tus RAY-us",parts:[["actus","act"],["reus","guilty"]],means:"A guilty act — or an illegal omission (not doing what the law requires).",ex:"Ravi actually picks up the phone and walks away.",hook:"ACTUS = ACT. Actus reus = the guilty ACTION."},
 {k:"compare",h:"Mind vs act",cols:["Mens rea","Actus reus"],rows:[
  ["What","Guilty mind","Guilty act"],
  ["Where","Inside the head","In the real world"],
  ["Ravi's theft","Deciding to steal","Taking the phone"]],tip:"Both are needed. Mind + Act = crime."},
 {k:"word",w:"Actus non facit reum nisi mens sit rea",say:"AK-tus non FAH-kit RAY-um NEE-see menz sit RAY-uh",parts:[["actus non facit reum","the act does not make one guilty"],["nisi mens sit rea","unless the mind is guilty"]],means:"The act alone does not make a person guilty unless the mind is also guilty.",hook:"Long name, simple idea: guilty ACT + guilty MIND."},
 {k:"think",q:"Kavya picks up an umbrella at a function thinking it is hers. It belongs to someone else. Is she a thief?",a:"No. She did take another's umbrella (the act), but she honestly believed it was hers. There was no guilty mind. Act alone is not enough."},
 {k:"reveal",h:"Four elements of a crime",hint:"Tap each one",items:[
  ["1. A human being","A person who can be punished."],
  ["2. Mens rea","A guilty mind."],
  ["3. Actus reus","A guilty act or illegal omission."],
  ["4. Injury","Harm to body, mind, reputation or property."]]},
 {k:"trap",wrong:"Motive is one of the elements of a crime.",right:"Motive (why you did it) is NOT an element. The four are: human, mens rea, actus reus, injury."},
 {k:"chapter",n:"Part 3",h:"Four stages of a crime"},
 {k:"story",e:"🪜",tag:"Ravi and the bike",h:"From thought to crime",lines:[
  "1. Intention: Ravi decides to steal a bike.",
  "2. Preparation: he buys a master key.",
  "3. Attempt: he tries the key in the bike's lock.",
  "4. Completion: he rides away with the bike."]},
 {k:"compare",h:"Which stage is punished?",cols:["Stage","Punished?"],rows:[
  ["Intention","Never — a thought alone"],
  ["Preparation","Only for a few offences (e.g. preparing to wage war)"],
  ["Attempt","Yes"],
  ["Completion","Yes"]],tip:"Think → Get ready → Try → Do. Punishment starts at 'Try' (mostly)."},
 {k:"bucket",h:"Punishable stage?",bins:["Punishable","Not punishable"],items:[
  ["Ravi only thinks about stealing his neighbour's bike.",1,"Intention alone is never punished."],
  ["Ravi puts the master key in the lock and tries to turn it.",0,"Attempt is punished."],
  ["A group collects weapons to wage war against the Government.",0,"Preparation is punished for this serious offence."]]},
 {k:"check",q:"The act alone does not make one guilty unless the mind is also guilty. This maxim is…",o:["Actus non facit reum nisi mens sit rea","Volenti non fit injuria"],a:0,
  yes:"Correct.",no:"Not quite. Volenti is about consent in tort."},
 {k:"exam",h:"Write this in your exam",line:"A crime has four elements: a human being, mens rea (guilty mind), actus reus (guilty act or illegal omission) and injury. The maxim actus non facit reum nisi mens sit rea means the act alone does not make one guilty unless the mind is also guilty. Stages: intention, preparation, attempt, completion.",tip:"Add Kenny's definition at the start."},
 {k:"end",h:"In one line",line:"Crime = human + guilty mind + guilty act + injury."}
]},

b1l2:{title:"BNS and jurisdiction",cards:[
 {k:"big",e:"📘",h:"The new criminal code",p:["India's main criminal law changed recently.","Today: the new law, and how far it reaches."]},
 {k:"word",w:"Bharatiya Nyaya Sanhita (BNS)",say:"BHAA-ra-tee-ya NYAA-ya SUN-hi-ta",parts:[["Bharatiya","Indian"],["Nyaya","justice"],["Sanhita","code"]],means:"The Indian code of criminal offences, 2023. It replaced the IPC.",hook:"Nyaya = justice. Sanhita = a collected code. 'Indian Justice Code'."},
 {k:"compare",h:"Old and new",cols:["IPC","BNS"],rows:[
  ["Full name","Indian Penal Code","Bharatiya Nyaya Sanhita"],
  ["Year","1860","2023"],
  ["In force","1862 to 30 June 2024","From 1 July 2024"]],tip:"Old books say IPC. Your exam says BNS. Learn both numbers."},
 {k:"think",q:"A theft happened on 20 June 2024. The trial is in 2026. Which law applies — IPC or BNS?",a:"IPC. The law in force on the date of the crime applies. The BNS came into force only on 1 July 2024."},
 {k:"reveal",h:"What is new in BNS",hint:"Tap each",items:[
  ["Community service","A new punishment for small offences."],
  ["New offences","Organised crime, terrorist act, snatching."],
  ["Dropped","Sedition as such is dropped."]]},
 {k:"chapter",n:"Part 1",h:"How far does BNS reach?"},
 {k:"word",w:"Jurisdiction",say:"joo-ris-DIK-shun",parts:[["juris","law"],["dictio","saying"]],means:"The area or people over which a law or court has power.",hook:"JURIS-DICTION = where the law 'speaks'."},
 {k:"word",w:"Territorial jurisdiction",say:"ter-i-TOR-ee-ul",parts:[["territory","land area"]],means:"Power over everything that happens inside the country's land.",hook:"Inside India's borders = Indian law."},
 {k:"story",e:"✈️",tag:"Kempegowda Airport, Bengaluru",h:"A foreign tourist",lines:[
  "A tourist from another country steals a phone at the airport.",
  "He says: 'I am not Indian. Your law doesn't apply to me.'",
  "Wrong. Section 1(3): every person who commits an offence in India is liable.",
  "Citizen or foreigner — same law."]},
 {k:"casecard",id:"bns-mayer",line:"A German passenger stayed inside his plane at Bombay airport. Customs found gold on him. He said he didn't know the Indian rule."},
 {k:"word",w:"Extra-territorial jurisdiction",say:"EX-tra ter-i-TOR-ee-ul",parts:[["extra","outside"],["territorial","the land"]],means:"Power over some offences committed OUTSIDE India.",hook:"EXTRA = outside, like 'extra-curricular' is outside class."},
 {k:"reveal",h:"Outside India: s.1(4), 1(5)",hint:"Tap each",items:[
  ["Indian citizens abroad","An Indian who commits an offence abroad can be tried in India."],
  ["Indian ships and aircraft","Wherever they are."],
  ["Computers in India","Offences targeting a computer located in India, from anywhere."]]},
 {k:"reveal",h:"Who is NOT covered?",hint:"Tap",items:[
  ["Exceptions","The President and Governors, foreign sovereigns, ambassadors and diplomats, enemy aliens and foreign armies."]]},
 {k:"bucket",h:"Can BNS apply?",bins:["Yes","No (exception)"],items:[
  ["A foreign student commits theft in Mysuru.",0,"Section 1(3): every person in India."],
  ["An Indian citizen commits an offence in Dubai.",0,"Citizens abroad are covered."],
  ["A foreign ambassador, protected by diplomatic immunity.",1,"Diplomats are an exception."]]},
 {k:"check",q:"From which date is the BNS in force?",o:["1 July 2024","25 December 2023","26 January 2024"],a:0,
  yes:"Correct.",no:"Not quite. It was passed in December 2023 and came into force on 1 July 2024."},
 {k:"exam",h:"Write this in your exam",line:"The Bharatiya Nyaya Sanhita, 2023 replaced the IPC, 1860 and came into force on 1 July 2024. Under s.1(3), every person is liable for offences committed within India (State of Maharashtra v Mayer Hans George). Sections 1(4) and 1(5) extend it to Indian citizens abroad, Indian ships and aircraft, and offences targeting computers in India.",tip:"Add the exceptions: President, Governors, diplomats, foreign sovereigns."},
 {k:"end",h:"In one line",line:"BNS from 1 July 2024; anyone in India, plus some acts outside."}
]},

b1l3:{title:"Punishments",cards:[
 {k:"big",e:"⚖️",h:"What punishments can a court give?",p:["Section 4 of the BNS lists six.","We will see each one, and two words that confuse students: rigorous and simple."]},
 {k:"word",w:"Punishment",say:"PUN-ish-ment",parts:[["punire","Latin: to punish"]],means:"A penalty the court gives for a crime.",hook:"Tort gives MONEY to the victim. Crime gives PUNISHMENT to the wrongdoer."},
 {k:"reveal",h:"The six punishments (s.4)",hint:"Tap each",items:[
  ["Death","The most serious; for the rarest of rare cases."],
  ["Imprisonment for life","Jail for the rest of natural life, subject to the law on reducing sentences."],
  ["Imprisonment","Rigorous or simple."],
  ["Forfeiture of property","The State takes the property."],
  ["Fine","Money paid to the State."],
  ["Community service","New in BNS. Work for the community."]]},
 {k:"chapter",n:"Part 1",h:"Rigorous vs simple"},
 {k:"word",w:"Rigorous imprisonment",say:"RIG-or-us",parts:[["rigour","hardness, strictness"]],means:"Jail WITH hard labour.",hook:"RIGOROUS exercise is hard. Rigorous imprisonment = hard labour."},
 {k:"word",w:"Simple imprisonment",say:"",parts:[["simple","plain"]],means:"Jail WITHOUT hard labour.",hook:"Simple = just staying in jail."},
 {k:"compare",h:"Side by side",cols:["Rigorous","Simple"],rows:[
  ["Hard labour?","Yes","No"],
  ["Trick","R = Really hard work","S = Simply sit"]]},
 {k:"trap",wrong:"Fine goes to the victim, like damages in tort.",right:"A fine is paid to the State. (The court may separately order compensation to the victim.)"},
 {k:"chapter",n:"Part 2",h:"New: community service"},
 {k:"word",w:"Community service",say:"",parts:[["community","the public"],["service","useful work"]],means:"Unpaid work that benefits the community, ordered as punishment for small offences.",ex:"Cleaning a public park or helping at a government hospital.",hook:"Pay back society with work, not jail time."},
 {k:"think",q:"Why would the BNS add community service?",a:"To reform small offenders instead of sending them to crowded jails, where they may meet hardened criminals. It also gives something useful back to society."},
 {k:"chapter",n:"Part 3",h:"Solitary confinement"},
 {k:"word",w:"Solitary confinement",say:"SOL-i-tree",parts:[["solitary","alone"],["confinement","kept in"]],means:"Keeping a prisoner completely alone, cut off from others.",hook:"SOLO = alone."},
 {k:"compare",h:"Limits (s.11)",cols:["If jail term is…","Solitary can be up to…"],rows:[
  ["Up to 6 months","1 month"],
  ["Up to 1 year","2 months"],
  ["More than 1 year","3 months"]],tip:"Never more than 3 months in total."},
 {k:"bucket",h:"Which punishment?",bins:["Rigorous imprisonment","Simple imprisonment"],items:[
  ["The court orders jail with hard labour.",0,"Hard labour = rigorous."],
  ["The court orders jail, no labour.",1,"No labour = simple."]]},
 {k:"check",q:"Which punishment was added for the first time by the BNS?",o:["Community service","Solitary confinement","Forfeiture of property"],a:0,
  yes:"Correct — s.4(f).",no:"Not quite. Community service is the new one."},
 {k:"exam",h:"Write this in your exam",line:"Section 4 of the BNS lists the punishments: death, imprisonment for life, imprisonment (rigorous with hard labour, or simple), forfeiture of property, fine and community service (new). Solitary confinement under s.11 can never exceed three months in total.",tip:"Draw the s.11 table."},
 {k:"end",h:"In one line",line:"Six punishments; community service is new; solitary never above 3 months."}
]},

/* ═════════════ PART 2 — GENERAL EXCEPTIONS ═════════════ */
b2l1:{title:"Mistake, accident, necessity",cards:[
 {k:"big",e:"🛡️",h:"When an act is not a crime",p:["Sometimes a person does a harmful act but is not guilty.","The BNS lists these as 'general exceptions'. Today: mistake, accident and necessity."]},
 {k:"word",w:"General exceptions",say:"",parts:[["general","apply to all offences"],["exceptions","cases left out"]],means:"Situations where an act is not an offence at all (BNS ss.14–44; IPC ss.76–106).",ex:"The accused must prove he falls within an exception.",hook:"Exception = an 'escape door' the law itself built."},
 {k:"chapter",n:"Part 1",h:"Mistake of fact vs mistake of law",p:"The most tested point in this lesson."},
 {k:"word",w:"Ignorantia facti excusat",say:"ig-no-RAN-shee-a FAK-tee ex-KYOO-zat",parts:[["ignorantia","not knowing"],["facti","of a fact"],["excusat","excuses"]],means:"Not knowing a FACT can excuse you.",hook:"FACT mistake = Forgiven."},
 {k:"word",w:"Ignorantia juris non excusat",say:"ig-no-RAN-shee-a JOO-ris non ex-KYOO-zat",parts:[["ignorantia","not knowing"],["juris","of the law"],["non excusat","does not excuse"]],means:"Not knowing the LAW is no excuse.",hook:"JURIS = law. Law mistake = No excuse."},
 {k:"compare",h:"Fact vs law",cols:["Mistake of fact","Mistake of law"],rows:[
  ["Mistaken about","What happened","What the law says"],
  ["Example","Thought the umbrella was mine","Didn't know gold must be declared"],
  ["Defence?","Yes, if in good faith","No"],
  ["BNS (IPC)","ss.14, 17 (76, 79)","—"]],tip:"FACT = Forgiven. LAW = Liable."},
 {k:"word",w:"Good faith",say:"",parts:[["good","honest"],["faith","belief"]],means:"Honestly, with due care and attention.",hook:"Not just 'I believed it' — 'I believed it carefully and honestly'."},
 {k:"casecard",id:"bns-chirangi",line:"In a moment of delusion, a man thought his own son was a tiger and struck him with an axe."},
 {k:"casecard",id:"bns-mayer",line:"A foreign passenger said he didn't know India's rule on carrying gold. Was that a defence?"},
 {k:"chapter",n:"Part 2",h:"Accident (s.18; IPC s.80)"},
 {k:"reveal",h:"Four conditions for accident",hint:"Tap each",items:[
  ["1. No criminal intention or knowledge","He did not mean or know he would cause harm."],
  ["2. A lawful act","What he was doing was allowed."],
  ["3. Done in a lawful manner","By lawful means."],
  ["4. With proper care and caution","He was careful."]]},
 {k:"story",e:"🪓",h:"The axe",lines:[
  "A man chops wood with proper care.",
  "The axe head suddenly flies off and kills a person nearby.",
  "Lawful act, lawful manner, proper care, no criminal intention.",
  "No offence: accident."]},
 {k:"casecard",id:"bns-khora",line:"A farmer shot an arrow at what he honestly believed was a bear eating his crop. It was a man."},
 {k:"casecard",id:"bns-sitaram",line:"A man digging earth knew labourers were nearby. One came under his spade and died. Accident?"},
 {k:"compare",h:"Khora Ghasi vs Sita Ram",cols:["Khora Ghasi","Sita Ram"],rows:[
  ["Honest belief / care?","Yes","No proper care"],
  ["Knew people were near?","No","Yes"],
  ["Protected?","Yes","No — negligent"]],tip:"No care = no accident defence."},
 {k:"chapter",n:"Part 3",h:"Necessity (s.19; IPC s.81)"},
 {k:"word",w:"Necessity",say:"ne-SES-i-tee",parts:[["necessary","must be done"]],means:"Doing some harm, in good faith, to prevent a bigger harm — without criminal intention.",hook:"Choose the SMALLER harm to stop the BIGGER one."},
 {k:"story",e:"🚢",h:"The captain's choice",lines:[
  "A ship's captain must choose: hit a boat with 20 people, or a boat with 2.",
  "He turns, in good faith, towards the smaller harm.",
  "No criminal intention; done to prevent a bigger harm.",
  "Protected by necessity."]},
 {k:"casecard",id:"bns-dudley",line:"Shipwrecked and starving, two men killed a weak boy and ate him to survive. Was it necessity?"},
 {k:"trap",wrong:"Necessity allows you to kill an innocent person to save yourself.",right:"Never. No one may take an innocent life to save his own (Dudley and Stephens)."},
 {k:"bucket",h:"Defence or not?",bins:["Defence","No defence"],items:[
  ["'I didn't know this act was a crime.'",1,"Mistake of law is no excuse."],
  ["A careful driver's brand-new tyre bursts; a pedestrian is hurt.",0,"Lawful act, proper care: accident."],
  ["A man pulls down a hut to stop a fire spreading to a whole village.",0,"Smaller harm to prevent a bigger one: necessity."],
  ["A man digs carelessly though he knows workers stand beside him.",1,"No proper care: no accident defence."]]},
 {k:"check",q:"Mistake of law is…",o:["No defence","A good defence"],a:0,
  yes:"Correct. Ignorantia juris non excusat.",no:"Not quite. Ignorance of law is no excuse."},
 {k:"exam",h:"Write this in your exam",line:"Mistake of fact in good faith is a defence (BNS ss.14, 17; IPC ss.76, 79 — Chirangi), but mistake of law is not (Mayer Hans George). Accident (s.18) requires a lawful act done in a lawful manner with proper care and without criminal intention (Sita Ram: no care, no defence). Necessity (s.19) protects good-faith acts to prevent greater harm, but never killing an innocent (Dudley and Stephens).",tip:"Use the four accident conditions as bullet points."},
 {k:"end",h:"In one line",line:"Fact mistake = defence; law mistake = no. Careful accident and real necessity = no offence."}
]},

b2l2:{title:"Child, insanity, intoxication",cards:[
 {k:"big",e:"🧒",h:"When the mind cannot be guilty",p:["Remember: a crime needs a guilty mind.","Some people cannot form one — young children, the insane, and those drugged without knowing."]},
 {k:"chapter",n:"Part 1",h:"Children"},
 {k:"word",w:"Doli incapax",say:"DOH-lee IN-ka-paks",parts:[["doli","of wrong, of crime"],["incapax","incapable"]],means:"Incapable of committing a crime.",ex:"A child under 7 is doli incapax.",hook:"IN-CAPAX = in-CAPABLE (not capable)."},
 {k:"compare",h:"Children and crime",cols:["Under 7 (s.20; IPC s.82)","7 to 12 (s.21; IPC s.83)"],rows:[
  ["Can it be an offence?","Never","Only if mature enough"],
  ["Test","None — total protection","Could he understand the nature and result of his act?"]],tip:"Under 7: always safe. 7–12: depends on maturity."},
 {k:"casecard",id:"bns-ulla",line:"An 11-year-old threatened to cut a man into pieces — and then did it. Was he protected as a child?"},
 {k:"bucket",h:"Protected as a child?",bins:["Protected","Not protected"],items:[
  ["A 6-year-old takes a toy from a shop.",0,"Under 7: never an offence."],
  ["A 10-year-old plans, threatens and then stabs a man.",1,"7–12 and clearly mature: liable."],
  ["A 9-year-old who cannot understand what a knife does hurts his friend while playing.",0,"7–12 and immature: protected."]]},
 {k:"chapter",n:"Part 2",h:"Unsound mind"},
 {k:"word",w:"Legal insanity",say:"",parts:[["legal","as the law sees it"],["insanity","unsound mind"]],means:"Unsoundness of mind so serious that the person could not know the nature of the act, or that it was wrong or against law.",hook:"Not every mental illness — only when he could not KNOW what he was doing or that it was WRONG."},
 {k:"compare",h:"Legal vs medical insanity",cols:["Medical insanity","Legal insanity"],rows:[
  ["Who decides","Doctors","The court"],
  ["Meaning","Any mental illness","Could not know the act or that it was wrong"],
  ["Defence?","Not by itself","Yes (s.22; IPC s.84)"]],tip:"Courts use the LEGAL test."},
 {k:"casecard",id:"bns-mnaghten",line:"A man with an insane belief shot the Prime Minister's secretary. His case gave the world the test for insanity."},
 {k:"casecard",id:"bns-kanbi",line:"A man believed he was Arjun of the Mahabharata, and killed his wife and son. Guilty?"},
 {k:"big",e:"⚖️",h:"Presumed sane",p:["Every person is presumed sane until the contrary is proved.","The accused must prove legal insanity."]},
 {k:"chapter",n:"Part 3",h:"Intoxication (s.23; IPC s.85)"},
 {k:"compare",h:"Two kinds",cols:["Involuntary","Voluntary"],rows:[
  ["How","Drink spiked, or forced on him","He chose to drink"],
  ["Defence?","Yes, if he could not know the act","No"],
  ["Example","A friend secretly mixes drugs in his juice","He drinks at a party, then fights"]],tip:"Your choice to drink = your responsibility."},
 {k:"trap",wrong:"'I was drunk' is always a defence.",right:"Only if he was made drunk without his knowledge or against his will."},
 {k:"check",q:"A 6-year-old takes a toy from a shop. Is it an offence?",o:["No","Depends on maturity"],a:0,
  yes:"Correct. Under 7: never.",no:"Not quite. Maturity matters only from 7 to 12."},
 {k:"exam",h:"Write this in your exam",line:"A child under 7 is doli incapax (BNS s.20; IPC s.82). A child of 7 to 12 is protected only if he lacked the maturity to understand the act (s.21; Ulla Mahapatra). Unsoundness of mind (s.22; IPC s.84) follows the M'Naghten rules (Kanbi Kurji). Intoxication is a defence only if involuntary (s.23).",tip:"Add: legal insanity, not medical insanity."},
 {k:"end",h:"In one line",line:"Under 7 never; 7–12 if immature; legal insanity; forced intoxication only."}
]},

b2l3:{title:"Consent, threats, trifles",cards:[
 {k:"big",e:"🤼",h:"Agreeing, being forced, and tiny harms",p:["Three more exceptions.","Each has a Latin phrase — we will break each one down."]},
 {k:"chapter",n:"Part 1",h:"Consent (s.25; IPC s.87)"},
 {k:"word",w:"Consent",say:"con-SENT",parts:[["con","together"],["sentire","to feel"]],means:"Freely agreeing to something.",hook:"CON-SENT = 'feeling together' — both agree."},
 {k:"big",e:"📏",h:"The rule",p:["A person above 18 may consent to the risk of harm.","But NOT to death or grievous hurt — and the harm must not be intended."]},
 {k:"casecard",id:"bns-tunda",line:"Two friends wrestled for fun. One fell, was hurt by accident, and died. Was the other guilty?"},
 {k:"story",e:"🥊",tag:"An MMA gym",h:"A fair fight",lines:[
  "Two adult fighters agree to a fair bout under rules.",
  "One gets a cut above the eye.",
  "Both consented to the normal risks of the sport.",
  "No offence."]},
 {k:"reveal",h:"When consent is NOT valid (s.28; IPC s.90)",hint:"Tap each",items:[
  ["Fear","Given under fear of injury."],
  ["Misconception of fact","Given under a wrong belief, known to the other person."],
  ["Unsound mind or intoxication","He cannot understand what he agrees to."],
  ["A child under 12","Too young to give valid consent."]]},
 {k:"reveal",h:"Good faith for someone's benefit (ss.26, 30, 31)",hint:"Tap each",items:[
  ["s.26 (IPC 88) — with consent","Harm not intended to cause death, done in good faith for a person's benefit with consent — e.g. a risky operation."],
  ["s.30 (IPC 92) — without consent","When consent cannot be taken in time — e.g. firing at a tiger carrying a man away, knowing the shot may hit him."],
  ["s.31 (IPC 93) — honest words","A doctor honestly telling a patient he cannot live commits no offence, even if the shock kills him."]]},
 {k:"chapter",n:"Part 2",h:"Threats (s.32; IPC s.94)"},
 {k:"word",w:"Duress",say:"dyoo-RESS",parts:[["durus","Latin: hard"]],means:"Being forced to act by a threat.",hook:"DURESS = under 'hard' pressure."},
 {k:"compare",h:"When does a threat excuse you?",cols:["Excused","Never excused"],rows:[
  ["Threat","Instant death","—"],
  ["Offence","Most offences","Murder; offences against the State punishable with death"],
  ["Condition","He didn't put himself in that situation","—"]]},
 {k:"chapter",n:"Part 3",h:"Trifles (s.33; IPC s.95)"},
 {k:"word",w:"De minimis non curat lex",say:"day MIN-i-mis non KYOO-rat lex",parts:[["de minimis","about very small things"],["non curat","does not care"],["lex","the law"]],means:"The law does not care about very small things.",hook:"MINIMIS = MINIMUM. The law ignores the minimum."},
 {k:"story",e:"🪶",h:"Too small to matter",lines:[
  "In a crowded bus, someone's elbow brushes your arm.",
  "A friend takes one sheet of paper from your desk to note a number.",
  "No normal person would complain about these.",
  "Not offences: trifles."]},
 {k:"bucket",h:"Offence or not?",bins:["No offence","Offence"],items:[
  ["Two adults box under rules; one gets a bruise.",0,"Valid adult consent to normal risks."],
  ["A 10-year-old 'agrees' to be hit with a stick.",1,"Consent of a child under 12 is invalid."],
  ["Taking a single pin from a colleague's desk.",0,"Trifle: de minimis."],
  ["Killing a man because a gang threatened to kill you.",1,"Threat is never a defence to murder."]]},
 {k:"check",q:"Which maxim means the law does not care for very small things?",o:["De minimis non curat lex","Doli incapax"],a:0,
  yes:"Correct.",no:"Not quite. Doli incapax is about children."},
 {k:"exam",h:"Write this in your exam",line:"Consent of a person above 18 protects harm short of death or grievous hurt (BNS s.25; Tunda v Rex), but consent under fear, misconception, unsoundness, intoxication or by a child under 12 is invalid (s.28). Threat of instant death excuses most offences except murder and certain offences against the State (s.32). Trifles are excused under s.33 — de minimis non curat lex.",tip:"Give one example for each section."},
 {k:"end",h:"In one line",line:"Adult consent (not to death), instant-death threat (not murder), tiny harms — no offence."}
]},

b2l4:{title:"Private defence",cards:[
 {k:"big",e:"🛡️",h:"Defending yourself",p:["The law lets you protect yourself and others.","But it draws clear lines. Learn the lines well — they decide most exam problems."]},
 {k:"word",w:"Private defence",say:"",parts:[["private","by a person, not the State"],["defence","protection"]],means:"The right to protect your own or another's body and property against an attack (BNS ss.34–44; IPC ss.96–106).",hook:"Self-defence, but wider: also others and property."},
 {k:"big",e:"🎯",h:"The key idea",p:["The right is to PREVENT harm, not to PUNISH the attacker.","When the danger ends, the right ends."]},
 {k:"story",e:"🌙",tag:"Late night, Hubballi",h:"A thief with a knife",lines:[
  "A thief breaks into Lakshmi's house with a knife.",
  "There is no time to call the police.",
  "She hits him with a stick to stop him.",
  "This is private defence."]},
 {k:"chapter",n:"Part 1",h:"Three limits (s.37; IPC s.99)"},
 {k:"reveal",h:"No private defence when…",hint:"Tap each",items:[
  ["Time to call the police","If there is time to get help from public authorities, use it."],
  ["More harm than needed","Use only as much force as is necessary."],
  ["Acts of public servants in good faith","Generally no right against them, unless there is fear of death or grievous hurt."]]},
 {k:"word",w:"Reasonable apprehension",say:"ap-ri-HEN-shun",parts:[["reasonable","sensible"],["apprehension","fear"]],means:"A sensible fear of danger. The right starts with it and lasts only as long as it lasts (ss.40, 43).",hook:"Fear starts the right. Fear ends — right ends."},
 {k:"casecard",id:"bns-bhimdeo",line:"A man entered a house to outrage the wife's modesty. The husband beat him — and kept beating him after he fell."},
 {k:"think",q:"The thief drops his knife and runs away. Lakshmi chases him down the street and beats him. Private defence?",a:"No. The danger ended when he ran away. Beating him now is punishment, not defence. She may be liable."},
 {k:"chapter",n:"Part 2",h:"How much force?"},
 {k:"casecard",id:"bns-yogendra",line:"Men blocked a jeep to extort money. The driver fired three shots in a row. The third killed a man."},
 {k:"casecard",id:"bns-jamesmartin",line:"During a bandh, activists broke into a factory and attacked workers. The owner's son fired. Was he protected?"},
 {k:"compare",h:"Yogendra vs James Martin",cols:["Yogendra Morarji","James Martin"],rows:[
  ["Danger","Men blocking a jeep","Violent mob inside the factory"],
  ["Force used","Three shots, one after another","Firing to stop the attack"],
  ["Result","Exceeded the right — liable","Within limits — protected"]],tip:"Courts ask: was the force proportionate to the danger at that moment?"},
 {k:"reveal",h:"When even death may be caused (s.38; IPC s.100)",hint:"Tap",items:[
  ["Only for serious attacks","Reasonable fear of death or grievous hurt, rape, kidnapping or abduction, wrongful confinement with fear of no help, acid attack."]]},
 {k:"bucket",h:"Within private defence?",bins:["Within the right","Exceeded / no right"],items:[
  ["Pushing away a man who swings a knife at you.",0,"Reasonable force against real danger."],
  ["Beating a thief who has already fallen and is helpless.",1,"Danger over: Bhimdeo."],
  ["Hitting an attacker hard when there was plenty of time to call the police.",1,"Section 37: use public help when there is time."]]},
 {k:"check",q:"Does the right of private defence last after the danger ends?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. It ends when the reasonable fear ends."},
 {k:"exam",h:"Write this in your exam",line:"Sections 34–44 of the BNS (IPC ss.96–106) give every person a right of private defence of body and property. It is not available where there is time to seek public help, and harm must not exceed what is necessary (s.37). It begins with reasonable apprehension and ends with it (ss.40, 43; Bhimdeo). Excess force defeats it (Yogendra Morarji); reasonable force is protected (James Martin).",tip:"List the s.38 situations."},
 {k:"end",h:"In one line",line:"Defend, don't punish; no more force than needed; only while the danger lasts."}
]}
});
})(window);
