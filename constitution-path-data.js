/* Constitution Path v98 — short Duolingo-style lessons for Constitutional Law–I (KSLU Semester I).
   v96 adds Unit I (Constitution basics, Preamble, citizenship) and the start of Unit II (Articles 12 and 13,
   judicial review and amendment) before the Article 14 lessons of v82.
   v97 adds Unit III (Articles 15–19) and Unit IV (Articles 20–28) after the Article 14 lessons.
   v98 adds Unit V (Articles 29–30, writs, property, Directive Principles, Fundamental Duties).
   Written in our own simple words from class notes; check the bare text of the Constitution before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
 {match:["T.M.A. Pai"],name:"T.M.A. Pai Foundation v State of Karnataka",cite:"(2002) 8 SCC 481",facts:"Private and minority colleges, including the T.M.A. Pai Foundation of Manipal, challenged Government control over their admissions and fees. Eleven judges heard the case on the scope of Articles 19(1)(g) and 30."},
 {match:["ADM Jabalpur","Jabalpur"],name:"ADM Jabalpur v Shivkant Shukla",cite:"(1976) 2 SCC 521",facts:"During the 1975 Emergency, a Presidential order under Article 359 suspended the right to move courts to enforce Article 21. Persons detained without trial filed habeas corpus petitions in High Courts."},
 {match:["Vidya Devi"],name:"Vidya Devi v State of Himachal Pradesh",cite:"(2020) 2 SCC 569",facts:"In 1967–68 the State took an elderly, unlettered widow's land to build a road, without any acquisition proceedings or compensation. She went to court decades later; the High Court refused relief for delay."},
 {match:["Champakam"],name:"State of Madras v Champakam Dorairajan",cite:"AIR 1951 SC 226",facts:"A Madras Government order (the Communal G.O.) gave seats in medical and engineering colleges by caste and religion. Champakam, a Brahmin student, said this denied her admission only because of caste."},
 {match:["Shreya Singhal"],name:"Shreya Singhal v Union of India",cite:"(2015) 5 SCC 1",facts:"Section 66A of the IT Act punished sending 'grossly offensive' or 'annoying' messages online. Two young women in Palghar were arrested over a Facebook post. A law student, Shreya Singhal, challenged the section."},
 {match:["Selvi"],name:"Selvi v State of Karnataka",cite:"(2010) 7 SCC 263",facts:"Investigators across India, including in Karnataka, made accused persons undergo narco-analysis, lie-detector (polygraph) and brain-mapping tests without their consent. The accused challenged these tests."},
 {match:["Puttaswamy"],name:"Justice K.S. Puttaswamy (Retd.) v Union of India",cite:"(2017) 10 SCC 1",facts:"Justice K.S. Puttaswamy, a retired Karnataka High Court judge, challenged the Aadhaar scheme. The Government argued that the Constitution gives no fundamental right to privacy."},
 {match:["Shirur Mutt"],name:"Commissioner, HRE v Sri Lakshmindra Thirtha Swamiar of Sri Shirur Mutt",cite:"AIR 1954 SC 282",facts:"The Madras Hindu Religious and Charitable Endowments Act, 1951 gave a Government Commissioner wide control over temples and mutts. The head of the Shirur Mutt, one of the eight mutts of Udupi, challenged it."},
 {match:["Kesavananda"],name:"Kesavananda Bharati v State of Kerala",cite:"(1973) 4 SCC 225",facts:"Swami Kesavananda Bharati, head of the Edneer Mutt in Kasaragod, Kerala, challenged Kerala land reform laws and the constitutional amendments that protected them from court review."},
 {match:["Ajay Hasia"],name:"Ajay Hasia v Khalid Mujib Sehravardi",cite:"AIR 1981 SC 487",facts:"The Regional Engineering College, Srinagar, run by a registered society, gave one-third of admission marks for a short oral interview. Students who were refused admission said this was arbitrary."},
 {match:["Bhikaji"],name:"Bhikaji Narain Dhakras v State of Madhya Pradesh",cite:"AIR 1955 SC 781",facts:"A 1947 law let the State Government take over the whole bus transport business, pushing private operators out. After 1950 it clashed with Article 19(1)(g); in 1951 the First Amendment changed Article 19(6)."},
 {match:["Golak Nath","Golaknath"],name:"I.C. Golak Nath v State of Punjab",cite:"AIR 1967 SC 1643",facts:"The Golak Nath family lost much of their farm land in Punjab under a land ceiling law. The law was protected by a constitutional amendment (Ninth Schedule). They challenged Parliament's power to cut down fundamental rights."},
 {match:["Minerva Mills"],name:"Minerva Mills v Union of India",cite:"AIR 1980 SC 1789",facts:"Minerva Mills, a textile mill in Bengaluru, was taken over by the Government. The owners challenged parts of the 42nd Amendment that stopped courts from reviewing amendments and put all Directive Principles above Articles 14 and 19."},
 {match:["Anwar Ali Sarkar"],name:"State of West Bengal v Anwar Ali Sarkar",cite:"AIR 1952 SC 75",facts:"A West Bengal law let the State Government send any case it chose to a Special Court with a shorter, harsher procedure. The law gave no standard for choosing which cases."},
 {match:["Ram Krishna Dalmia"],name:"Ram Krishna Dalmia v Justice S.R. Tendolkar",cite:"AIR 1958 SC 538",facts:"The Government set up a Commission of Inquiry into the affairs of the Dalmia group of companies. The Dalmias said singling them out broke Article 14."},
 {match:["Royappa"],name:"E.P. Royappa v State of Tamil Nadu",cite:"(1974) 4 SCC 3 (decided 1973)",facts:"A senior IAS officer, the Chief Secretary, was moved to a new post that he said was lower in status. He said the transfer was arbitrary and broke Articles 14 and 16."},
 {match:["Maneka Gandhi"],name:"Maneka Gandhi v Union of India",cite:"AIR 1978 SC 597",facts:"Maneka Gandhi's passport was impounded 'in the interest of the general public'. She was given no reasons and no hearing."},
 {match:["Nargesh Meerza"],name:"Air India v Nargesh Meerza",cite:"AIR 1981 SC 1829",facts:"Air India rules ended an air hostess's service at 35, on marriage within four years of joining, or on her first pregnancy. Male staff had no such rules."},
 {match:["Navtej Singh Johar","Navtej"],name:"Navtej Singh Johar v Union of India",cite:"(2018) 10 SCC 1",facts:"Section 377 of the IPC made consensual sexual acts between adults of the same sex a crime. Its validity was challenged."},
 {match:["Joseph Shine"],name:"Joseph Shine v Union of India",cite:"(2019) 3 SCC 39 (decided 2018)",facts:"Section 497 of the IPC punished only a man for adultery with a married woman, and only if her husband did not consent. The wife could not be punished or complain."},
 {match:["Shayara Bano"],name:"Shayara Bano v Union of India",cite:"(2017) 9 SCC 1",facts:"Shayara Bano was divorced by instant triple talaq (talaq-e-biddat), pronounced three times at once. She challenged the practice."},
 {match:["Indra Sawhney"],name:"Indra Sawhney v Union of India",cite:"AIR 1993 SC 477 (decided 1992)",facts:"The Government reserved 27% of central government jobs for Other Backward Classes, following the Mandal Commission. This was challenged."},
 {match:["Veeraswamy"],name:"Tamil Nadu Electricity Board v R. Veeraswamy",cite:"(1999) 3 SCC 414",facts:"The Board brought in a pension scheme. Employees who had retired before it began, and had already taken their benefits, asked for the new pension too."},
 {match:["Indian Young Lawyers"],name:"Indian Young Lawyers Association v State of Kerala",cite:"(2019) 11 SCC 1 (decided 2018)",facts:"Women aged 10 to 50 were not allowed to enter the Sabarimala temple. The ban was challenged."}
],
note:"Short study notes for revision, not legal advice. Check the bare text of the Constitution before you write an exam answer.",
units:[
{id:"cu1",title:"Constitution basics",sub:"Unit I · meaning, features, Preamble, citizenship",lessons:[
 {id:"cu1l1",title:"What is a Constitution?",
  notes:["A Constitution is the basic law of a country. It sets up the organs of government, gives them powers and limits those powers.",
   "Kinds: written (India, USA) or unwritten (UK); rigid (hard to amend, USA) or flexible (amended like an ordinary law, UK); federal (power shared, USA) or unitary (power at the centre, UK).",
   "Constitutionalism means limited government: power is used only within the limits of the Constitution, through the rule of law, separation of powers, fundamental rights and judicial review.",
   "India's Constitution was adopted on 26 November 1949 and came into force on 26 January 1950. Dr B.R. Ambedkar chaired the Drafting Committee."],
  qs:[
  {t:"match",q:"Match the kind of Constitution to an example",pairs:[["Written","India"],["Unwritten","United Kingdom"],["Rigid","USA"]],why:"The UK has no single written document; the USA is very hard to amend."},
  {t:"mcq",q:"Constitutionalism mainly means…",o:["Limited government under the Constitution","Having a written document","Rule by one strong leader"],a:0,why:"A country can have a written Constitution and still lack constitutionalism if power is unlimited."},
  {t:"fill",q:"The Constitution came into force on 26 ___ 1950.",o:["January","November","August"],a:0,why:"Adopted on 26 November 1949 (Constitution Day); in force from 26 January 1950 (Republic Day)."},
  {t:"tf",q:"A flexible Constitution can be amended like an ordinary law.",a:true,why:"The UK Parliament can change constitutional rules by an ordinary Act."},
  {t:"mcq",q:"Who chaired the Drafting Committee?",o:["Dr B.R. Ambedkar","Dr Rajendra Prasad","Jawaharlal Nehru"],a:0,why:"Dr Rajendra Prasad was President of the Constituent Assembly; Dr Ambedkar chaired the Drafting Committee."}
 ]},
 {id:"cu1l2",title:"Salient features",
  notes:["The longest written Constitution in the world: originally 395 Articles, 22 Parts and 8 Schedules (now 12 Schedules).",
   "Borrowed from many sources: Government of India Act 1935, UK (parliamentary government, rule of law), USA (fundamental rights, judicial review), Ireland (Directive Principles), Canada (strong Centre).",
   "Federal with a unitary bias — K.C. Wheare called it 'quasi-federal'. Parliamentary government, single citizenship, independent judiciary.",
   "Partly rigid, partly flexible; fundamental rights, Directive Principles and fundamental duties; secular State; universal adult franchise; emergency provisions."],
  qs:[
  {t:"match",q:"Match the feature to the country it came from",pairs:[["Directive Principles","Ireland"],["Judicial review","USA"],["Parliamentary government","United Kingdom"],["Strong Centre federation","Canada"]],why:"India borrowed widely but adapted every idea to Indian needs."},
  {t:"fill",q:"K.C. Wheare called the Indian Constitution ___-federal.",o:["quasi","fully","non"],a:0,why:"Federal in form, with a strong Centre: a federal Constitution with unitary features."},
  {t:"tf",q:"India has dual citizenship: one for the Union and one for each State.",a:false,why:"India has single citizenship. The USA has dual citizenship."},
  {t:"mcq",q:"Which Act gave the largest share of the Constitution's structure?",o:["Government of India Act 1935","Indian Councils Act 1909","Regulating Act 1773"],a:0,why:"The federal scheme, Governors, emergency powers and much of the administrative detail came from the 1935 Act."},
  {t:"tf",q:"The Indian Constitution is partly rigid and partly flexible.",a:true,why:"Some parts change by simple majority, most by special majority, and some also need ratification by half the States."}
 ]},
 {id:"cu1l3",title:"The Preamble",
  notes:["The Preamble is the introduction. It shows the source of authority (We, the people of India), the nature of the State and the objectives.",
   "Nature: Sovereign, Socialist, Secular, Democratic Republic. Objectives: Justice (social, economic, political), Liberty, Equality and Fraternity.",
   "The 42nd Amendment (1976) added 'Socialist', 'Secular' and 'integrity'. It is the only amendment to the Preamble so far.",
   "In re Berubari (1960): the Preamble is not a part of the Constitution. Kesavananda Bharati (1973): it is a part. It cannot be enforced in a court by itself, but it helps to interpret the Constitution."],
  qs:[
  {t:"fill",q:"The Preamble begins with the words 'We, the ___ of India'.",o:["people","citizens","States"],a:0,why:"Authority comes from the people. The Constitution is given 'to ourselves'."},
  {t:"match",q:"Match the word to its meaning",pairs:[["Sovereign","Free from outside control"],["Secular","No State religion; all faiths equal"],["Republic","Head of State is elected"]],why:"These describe the nature of the Indian State."},
  {t:"mcq",q:"Which words were added by the 42nd Amendment, 1976?",o:["Socialist, Secular, integrity","Sovereign, Democratic, unity","Justice, Liberty, Equality"],a:0,why:"The 42nd Amendment is the only amendment to the Preamble so far."},
  {t:"tf",q:"In Kesavananda Bharati v State of Kerala, the Preamble was held to be a part of the Constitution.",a:true,why:"This changed the view in Berubari (1960) that it was not a part."},
  {t:"tf",q:"You can file a case only on the Preamble to enforce 'fraternity'.",a:false,why:"The Preamble is not enforceable by itself; it guides how the Articles are read."}
 ]},
 {id:"cu1l4",title:"Citizenship",
  notes:["Part II (Articles 5–11) decided who was a citizen on 26 January 1950: by domicile (Art 5), migrants from Pakistan (Art 6), migrants to Pakistan (Art 7) and persons of Indian origin abroad (Art 8).",
   "Article 9: a person who voluntarily takes another country's citizenship is not an Indian citizen. Article 11: Parliament can make laws on citizenship — the Citizenship Act, 1955.",
   "The Act gives five ways to get citizenship: birth, descent, registration, naturalisation and incorporation of territory. Three ways to lose it: renunciation, termination and deprivation.",
   "Some rights are for citizens only: Articles 15, 16, 19, 29 and 30. Overseas Citizenship of India (OCI) is not dual citizenship."],
  qs:[
  {t:"fill",q:"Parliament's power to make laws on citizenship comes from Article ___.",o:["11","5","19"],a:0,why:"Using Article 11, Parliament passed the Citizenship Act, 1955."},
  {t:"match",q:"Match the way of losing citizenship",pairs:[["Renunciation","The person gives it up by declaration"],["Termination","Ends on voluntarily taking foreign citizenship"],["Deprivation","Government order, e.g. citizenship got by fraud"]],why:"Sections 8, 9 and 10 of the Citizenship Act, 1955."},
  {t:"mcq",q:"Which right is for citizens only?",o:["Article 19 (six freedoms)","Article 14 (equality)","Article 21 (life and liberty)"],a:0,why:"Articles 15, 16, 19, 29 and 30 are for citizens. Articles 14 and 21 protect every person."},
  {t:"tf",q:"An OCI card holder is a citizen of India with full voting rights.",a:false,why:"OCI gives a lifelong visa and some benefits, but not citizenship or the right to vote."},
  {t:"mcq",q:"Which is NOT a way to acquire citizenship under the 1955 Act?",o:["Buying property in India","Naturalisation","Descent"],a:0,why:"The five ways are birth, descent, registration, naturalisation and incorporation of territory."}
 ]}
]},
{id:"cu2",title:"The State, void laws and review",sub:"Unit II · Article 12, Article 13, judicial review",lessons:[
 {id:"cu2l1",title:"Article 12: who is 'the State'?",
  notes:["Fundamental rights mainly work against 'the State'. Article 12 says the State includes: the Government and Parliament of India, the Government and Legislature of each State, and all local and other authorities.",
   "Local authorities: municipalities, panchayats, district boards. 'Other authorities' was widened by the courts: Rajasthan Electricity Board v Mohan Lal (1967) — bodies created by a statute are State.",
   "Ajay Hasia (1981): a society can be an 'instrumentality of the State' — tests like Government share capital, funding, deep and pervasive control, and public functions.",
   "Pradeep Kumar Biswas (2002): the body must be financially, functionally and administratively controlled by the Government. Zee Telefilms (2005): BCCI is not 'State'."],
  qs:[
  {t:"mcq",q:"Which of these is NOT 'the State' under Article 12?",o:["A private company owned by a family","Bengaluru city corporation","Karnataka Legislature"],a:0,why:"A purely private company is not State. Local bodies and legislatures are named in Article 12."},
  {t:"fill",q:"Ajay Hasia held that a registered ___ can be an instrumentality of the State.",o:["society","partnership","trust deed"],a:0,why:"What matters is Government control and funding, not the legal form."},
  {t:"tf",q:"In Ajay Hasia v Khalid Mujib Sehravardi, the college society was held to be 'other authority' under Article 12.",a:true,why:"It was funded and controlled by the Government, so fundamental rights applied to its admissions."},
  {t:"match",q:"Match the body to the result",pairs:[["LIC, ONGC (statutory bodies)","State"],["BCCI","Not State (Zee Telefilms)"],["Gram panchayat","State (local authority)"]],why:"Statutory and Government-controlled bodies are State; BCCI was held not to be."},
  {t:"mcq",q:"The 'deep and pervasive control' test is linked mainly with…",o:["Ajay Hasia","Kesavananda Bharati","Minerva Mills"],a:0,why:"It is one of the six Ajay Hasia tests, later used in Pradeep Kumar Biswas (2002)."}
 ]},
 {id:"cu2l2",title:"Article 13: laws against rights are void",
  notes:["Article 13(1): laws made before 26 January 1950 are void to the extent they clash with fundamental rights. 13(2): the State shall not make a new law that takes away or cuts down these rights.",
   "13(3): 'law' includes ordinances, orders, bye-laws, rules, regulations, notifications, and customs and usages. 13(4) (24th Amendment, 1971): a constitutional amendment is not 'law' under Article 13.",
   "Doctrine of eclipse (Bhikaji Narain, 1955): a pre-Constitution law that clashes with a right is not dead, only covered by a shadow. If the right is changed, the law revives.",
   "Doctrine of severability: only the bad part is struck down if it can be separated (A.K. Gopalan — s.14 of the Preventive Detention Act; RMDC, 1957). Waiver: rights cannot be given up (Basheshar Nath, 1959)."],
  qs:[
  {t:"match",q:"Match the doctrine to its meaning",pairs:[["Eclipse","The law sleeps under a shadow and can revive"],["Severability","Cut off only the bad part"],["Waiver","Giving up a right (not allowed)"]],why:"These three doctrines all come from Article 13."},
  {t:"tf",q:"In Bhikaji Narain Dhakras v State of Madhya Pradesh, the 1947 bus law revived after the First Amendment changed Article 19(6).",a:true,why:"The shadow of Article 19(1)(g) was removed, so the eclipsed law became enforceable again."},
  {t:"fill",q:"Under Article 13(3), 'law' includes custom or ___.",o:["usage","religion","contract"],a:0,why:"A custom that breaks fundamental rights can also be struck down."},
  {t:"mcq",q:"A law has one unfair section; the rest is fine and stands on its own. What happens?",o:["Only that section is void","The whole Act is void","The whole Act is valid"],a:0,why:"Doctrine of severability: separate the bad part if the rest can work without it."},
  {t:"tf",q:"A person can sign a contract giving up their Article 14 rights.",a:false,why:"Basheshar Nath (1959): fundamental rights cannot be waived."}
 ]},
 {id:"cu2l3",title:"Judicial review and amending rights",
  notes:["Judicial review: the power of courts to strike down a law or action that breaks the Constitution. It rests on Articles 13, 32 and 226. It is part of the basic structure.",
   "Shankari Prasad (1951) and Sajjan Singh (1965): Parliament can amend fundamental rights. Golak Nath (1967): it cannot — an amendment is 'law' under Article 13(2).",
   "Parliament replied with the 24th Amendment (1971). Kesavananda Bharati (1973, 7:6): Parliament can amend any part, but not the basic structure.",
   "Minerva Mills (1980): limited amending power, judicial review and the balance between fundamental rights and Directive Principles are part of the basic structure."],
  qs:[
  {t:"match",q:"Match the case to what it held",pairs:[["Golak Nath (1967)","Parliament cannot amend fundamental rights"],["Kesavananda Bharati (1973)","Amend anything except the basic structure"],["Minerva Mills (1980)","Limited amending power is itself basic"]],why:"Learn them as one story: no, then yes-but, then the 'but' is protected."},
  {t:"fill",q:"Kesavananda Bharati was decided by a bench of ___ judges.",o:["13","11","7"],a:0,why:"The largest bench so far; the majority was 7:6."},
  {t:"tf",q:"In Minerva Mills v Union of India, the Court upheld the clause saying no amendment can be questioned in court.",a:false,why:"It struck that clause down: judicial review is part of the basic structure."},
  {t:"mcq",q:"Judicial review in India rests mainly on…",o:["Articles 13, 32 and 226","Articles 5 to 11","Article 368 only"],a:0,why:"Article 13 makes bad laws void; Articles 32 and 226 let the Supreme Court and High Courts enforce rights."},
  {t:"tf",q:"Golak Nath v State of Punjab said an amendment is 'law' under Article 13(2).",a:true,why:"So it could not take away fundamental rights. Kesavananda later overruled this."}
 ]}
]},
{id:"c1",title:"Article 14 — the idea",sub:"Unit II · equality before law, equal protection, classification",lessons:[
 {id:"c1l1",title:"Meaning of Article 14",
  notes:["Article 14: the State shall not deny to any person equality before the law or the equal protection of the laws within India.",
   "Equality before the law comes from English law: no one is above the law, and no special privilege for anyone.",
   "Equal protection of the laws comes from the American Constitution (14th Amendment): people in the same situation must be treated alike.",
   "It protects every person in India — citizens and foreigners, and even companies."],
  qs:[
  {t:"fill",q:"Article 14 says the State shall not deny to any ___ equality before the law.",o:["person","citizen","adult"],a:0,why:"'Any person' — so foreigners and companies are also protected."},
  {t:"match",q:"Match the idea to where it comes from",pairs:[["Equality before the law","English law"],["Equal protection of the laws","American Constitution"],["No one is above the law","Rule of law (Magna Carta idea)"]],why:"Article 14 joins a British idea and an American idea."},
  {t:"tf",q:"Article 14 protects only citizens of India.",a:false,why:"It uses the word 'person', so non-citizens are also protected."},
  {t:"mcq",q:"Equality before the law mainly means…",o:["No special privilege for anyone","Everyone gets the same salary","Only judges are equal"],a:0,why:"Every person, high or low, is under the same ordinary law."},
  {t:"mcq",q:"Equal protection of the laws mainly means…",o:["People in like situations are treated alike","Nobody can ever be classified","Everyone pays the same tax"],a:0,why:"Equals are treated equally; unequals may be treated differently."},
  {t:"tf",q:"Article 14 is a right against the State.",a:true,why:"It stops the State from making unequal laws or acting arbitrarily."}
 ]},
 {id:"c1l2",title:"Reasonable classification",
  notes:["Article 14 forbids class legislation but allows reasonable classification.",
   "Two tests: (1) intelligible differentia — a clear, real difference between those in the group and those left out; (2) rational nexus — that difference must link to the object of the law.",
   "Examples: higher income tax for higher incomes; reservation for backward classes.",
   "Some exceptions: immunity of the President and Governors (Article 361), diplomats, and suspension of rights in a national emergency (Article 359)."],
  qs:[
  {t:"tf",q:"Article 14 permits classification but forbids class legislation.",a:true,why:"Ram Krishna Dalmia set out this rule and the two tests."},
  {t:"match",q:"Match the test to its meaning",pairs:[["Intelligible differentia","A clear, real difference between groups"],["Rational nexus","The difference links to the law's object"],["Class legislation","Unfair favour with no real basis"]],why:"A valid classification must pass both tests."},
  {t:"mcq",q:"Which is a valid reasonable classification?",o:["Higher tax rates for higher incomes","A law that punishes one named person","Sending any case the Government likes to a special court"],a:0,why:"Income is a real difference, linked to the aim of fair taxation."},
  {t:"fill",q:"The President and Governors are protected from court cases while in office by Article ___.",o:["361","359","352"],a:0,why:"Article 361 gives them personal immunity during their term."},
  {t:"tf",q:"Article 14 is absolute and has no exceptions.",a:false,why:"Reasonable classification, immunities, diplomats and emergency provisions are all exceptions."},
  {t:"mcq",q:"A State taxes food sold in luxury hotels but not in small eating houses, to raise revenue from costly food. Likely result?",o:["Valid — a real difference linked to the object","Void — all hotels must be taxed alike","Void — tax laws cannot classify"],a:0,why:"Luxury hotels and modest eateries are different classes, and the difference fits the aim of the tax."}
 ]}
]},
{id:"c2",title:"Article 14 — the cases",sub:"Unit II · landmark judgments for exam answers",lessons:[
 {id:"c2l1",title:"Classic cases",
  notes:["Anwar Ali Sarkar (1952): a law letting the Government send any case it liked to a Special Court was struck down — no clear basis for choosing.",
   "Ram Krishna Dalmia (1958): classification is allowed, class legislation is not.",
   "E.P. Royappa (1973): new doctrine — arbitrariness is the opposite of equality. An arbitrary act breaks Article 14.",
   "Maneka Gandhi (1978): any law or action must be fair, just and reasonable."],
  qs:[
  {t:"mcq",q:"Which case struck down a law letting the Government send any case to a Special Court without a standard?",o:["Anwar Ali Sarkar","Maneka Gandhi","Indra Sawhney"],a:0,why:"The choice of cases had no clear basis, so it failed Article 14."},
  {t:"fill",q:"In E.P. Royappa, the Court said ___ is the opposite of equality.",o:["arbitrariness","classification","reservation"],a:0,why:"This began the 'new doctrine' of equality: arbitrary action breaks Article 14."},
  {t:"mcq",q:"'Fair, just and reasonable' is linked mainly with…",o:["Maneka Gandhi","Anwar Ali Sarkar","Ram Krishna Dalmia"],a:0,why:"Maneka Gandhi joined Articles 14, 19 and 21 and required fairness."},
  {t:"match",q:"Match the case to its year",pairs:[["Anwar Ali Sarkar","1952"],["Ram Krishna Dalmia","1958"],["Maneka Gandhi","1978"]],why:"Years help you write the case name correctly in an exam."},
  {t:"tf",q:"In TNEB v R. Veeraswamy, treating those who retired before a new pension scheme differently was held valid.",a:true,why:"Employees retired before and after the scheme were treated as different classes."}
 ]},
 {id:"c2l2",title:"Modern cases",
  notes:["Air India v Nargesh Meerza (1981): the rule ending an air hostess's job on her first pregnancy was struck down as unreasonable. (The bar on marriage in the first four years was upheld.)",
   "Shayara Bano (2017): instant triple talaq was held arbitrary and invalid.",
   "Navtej Singh Johar (2018): consensual same-sex acts between adults are no longer a crime. Joseph Shine (2018): adultery (IPC s.497) is no longer a crime.",
   "Indra Sawhney (1992): OBC reservation is valid, but total reservation should usually not cross 50%."],
  qs:[
  {t:"mcq",q:"Which case struck down Air India rules ending an air hostess's job on her first pregnancy?",o:["Nargesh Meerza","Joseph Shine","Indra Sawhney"],a:0,why:"The Supreme Court found the pregnancy rule unreasonable and arbitrary."},
  {t:"match",q:"Match the case to what it decided",pairs:[["Navtej Singh Johar","Section 377 read down"],["Joseph Shine","Adultery no longer a crime"],["Shayara Bano","Instant triple talaq invalid"],["Indra Sawhney","50% ceiling on reservation"]],why:"These four are the most quoted modern Article 14 cases."},
  {t:"tf",q:"Indra Sawhney allowed reservation with no upper limit.",a:false,why:"It set a general ceiling of 50%."},
  {t:"mcq",q:"Indian Young Lawyers Association v State of Kerala was about…",o:["Entry of women aged 10–50 into Sabarimala","Triple talaq","Air hostess rules"],a:0,why:"The Supreme Court in 2018 struck down the ban on women's entry."},
  {t:"fill",q:"Joseph Shine struck down the old offence of ___.",o:["adultery","sedition","bigamy"],a:0,why:"IPC s.497 punished only men and treated the wife like property, so it was struck down."}
 ]}
]},
{id:"cu3",title:"Equality and freedoms",sub:"Unit III · Articles 15, 16, 17 and 19",lessons:[
 {id:"cu3l1",title:"Article 15: no discrimination",
  notes:["Article 15(1): the State shall not discriminate against a citizen only on grounds of religion, race, caste, sex or place of birth. 15(2): the same for shops, hotels, wells, roads and public places.",
   "15(3): special provisions for women and children are allowed. 15(4) (First Amendment, 1951): special provisions for socially and educationally backward classes, SCs and STs.",
   "Champakam Dorairajan (1951) struck down caste-based college seats, which led to the First Amendment. 15(5) (93rd Amendment, 2005): reservation in educational institutions, including private unaided ones.",
   "15(6) (103rd Amendment, 2019): up to 10% for economically weaker sections (EWS). Upheld in Janhit Abhiyan (2022)."],
  qs:[
  {t:"match",q:"Match the clause to what it allows",pairs:[["15(3)","Special provisions for women and children"],["15(4)","Backward classes, SCs and STs"],["15(6)","Economically weaker sections (EWS)"]],why:"Article 15 first forbids discrimination, then allows special provisions to bring equality."},
  {t:"fill",q:"Article 15(1) forbids discrimination 'only' on grounds of religion, race, caste, sex or place of ___.",o:["birth","residence","work"],a:0,why:"Place of birth is a ground; residence is different and can be a valid basis in some cases."},
  {t:"tf",q:"State of Madras v Champakam Dorairajan led to the First Amendment adding Article 15(4).",a:true,why:"The Court struck down caste-based seats; Parliament then added 15(4) in 1951."},
  {t:"mcq",q:"A women-only college run by the State is…",o:["Valid under Article 15(3)","Void as sex discrimination","Valid only if men agree"],a:0,why:"15(3) allows special provisions for women and children."},
  {t:"tf",q:"Article 15 protects every person, including foreigners.",a:false,why:"Article 15 says 'citizen'. Article 14 protects every person."}
 ]},
 {id:"cu3l2",title:"Articles 16 and 17: jobs and untouchability",
  notes:["Article 16(1): equality of opportunity for all citizens in public employment. 16(2): no discrimination on religion, race, caste, sex, descent, place of birth or residence.",
   "16(4): reservation in posts for backward classes not adequately represented. Indra Sawhney (1992): 27% OBC quota valid, creamy layer excluded, total usually within 50%, no reservation in promotions.",
   "Parliament then added 16(4A) (77th Amendment, 1995) for promotions of SCs and STs, and 16(6) (2019) for EWS.",
   "Article 17 abolishes untouchability and makes its practice an offence (Protection of Civil Rights Act, 1955). It applies against private persons too. Article 18 abolishes titles; Bharat Ratna and Padma awards are not titles."],
  qs:[
  {t:"fill",q:"Article 16 is about equality of opportunity in public ___.",o:["employment","education","places"],a:0,why:"Article 15 covers places and education; Article 16 covers Government jobs."},
  {t:"mcq",q:"Which ground is in Article 16(2) but NOT in Article 15(1)?",o:["Descent and residence","Religion","Sex"],a:0,why:"16(2) adds descent and residence for public jobs."},
  {t:"tf",q:"Article 17 can be enforced against a private person who practises untouchability.",a:true,why:"Articles 17, 23 and 24 work against private persons too."},
  {t:"match",q:"Match the provision",pairs:[["16(4)","Reservation in appointments"],["16(4A)","Reservation in promotions (SC/ST)"],["Article 18","Abolition of titles"]],why:"16(4A) was added in 1995 after Indra Sawhney said no reservation in promotions."},
  {t:"tf",q:"A Padma Shri is a 'title' forbidden by Article 18.",a:false,why:"National awards are not titles and cannot be used as a prefix or suffix to a name."}
 ]},
 {id:"cu3l3",title:"Article 19(1)(a): speech and expression",
  notes:["Article 19(1)(a) gives every citizen freedom of speech and expression — speaking, writing, printing, pictures, films and online posts. It includes freedom of the press (Romesh Thappar, 1950).",
   "Article 19(2) allows reasonable restrictions on eight grounds: sovereignty and integrity of India, security of the State, friendly relations with foreign States, public order, decency or morality, contempt of court, defamation, incitement to an offence.",
   "Shreya Singhal (2015): Section 66A of the IT Act struck down as vague and too wide. Discussion and advocacy are protected; only incitement can be stopped.",
   "Bijoe Emmanuel (1986): the right to remain silent (not singing the national anthem, while standing respectfully) is protected."],
  qs:[
  {t:"match",q:"Match the case to the point",pairs:[["Romesh Thappar (1950)","Press freedom is part of 19(1)(a)"],["Shreya Singhal (2015)","Section 66A IT Act struck down"],["Bijoe Emmanuel (1986)","Right to silence protected"]],why:"Three classic 19(1)(a) cases for exams."},
  {t:"fill",q:"Restrictions on speech are allowed under Article 19(___).",o:["2","4","6"],a:0,why:"19(2) is for speech; 19(3) assembly, 19(4) associations, 19(5) movement and residence, 19(6) profession."},
  {t:"mcq",q:"Which is NOT a ground in Article 19(2)?",o:["Hurting the Government's image","Public order","Defamation"],a:0,why:"Criticising the Government is protected. Only the eight listed grounds can justify restrictions."},
  {t:"tf",q:"In Shreya Singhal v Union of India, Section 66A was upheld because online speech spreads fast.",a:false,why:"It was struck down for vagueness; the Court protected discussion and advocacy, and allowed limits only on incitement."},
  {t:"tf",q:"Article 19 protects only citizens, not companies or foreigners.",a:true,why:"Article 19 says 'all citizens'. Shareholders and editors as citizens can still claim it for a newspaper."}
 ]},
 {id:"cu3l4",title:"Article 19: the other freedoms",
  notes:["Article 19(1) also gives the freedoms: (b) to assemble peaceably without arms, (c) to form associations, unions or co-operative societies, (d) to move freely in India, (e) to reside and settle anywhere in India, (g) to practise any profession, trade or business.",
   "19(1)(f), the right to property, was removed by the 44th Amendment (1978). Property is now a legal right under Article 300A.",
   "Each freedom has its own reasonable restrictions in 19(3) to 19(6) — e.g. public order, interests of Scheduled Tribes, general public interest, professional qualifications, and State monopoly.",
   "A restriction must be reasonable: not arbitrary or excessive, with a fair link to its purpose, decided by the court on the facts."],
  qs:[
  {t:"match",q:"Match the freedom to its clause",pairs:[["Assemble peaceably","19(1)(b)"],["Move freely in India","19(1)(d)"],["Practise any profession","19(1)(g)"]],why:"Learn the letters — exam questions often name the clause."},
  {t:"tf",q:"The right to property is still a fundamental right under Article 19(1)(f).",a:false,why:"The 44th Amendment (1978) removed it. It is now a constitutional right under Article 300A."},
  {t:"mcq",q:"A rule that only qualified doctors can practise medicine is…",o:["A reasonable restriction under 19(6)","A breach of 19(1)(g)","Allowed only in emergencies"],a:0,why:"19(6) allows professional and technical qualifications."},
  {t:"fill",q:"The freedom to assemble is only 'peaceably and without ___'.",o:["arms","permission","noise"],a:0,why:"19(1)(b) itself contains these two limits; public order can add more under 19(3)."},
  {t:"mcq",q:"Who decides whether a restriction is 'reasonable'?",o:["The courts","Only Parliament","The police"],a:0,why:"Courts test whether the restriction is fair, not excessive, and linked to the purpose."}
 ]}
]},
{id:"cu4",title:"Life, liberty and religion",sub:"Unit IV · Articles 20 to 28",lessons:[
 {id:"cu4l1",title:"Article 20: protection in criminal cases",
  notes:["20(1) Ex post facto law: no one can be convicted for an act that was not an offence when done, or given a heavier punishment than the law allowed then. It applies to criminal laws only.",
   "20(2) Double jeopardy: no one can be prosecuted and punished for the same offence more than once. Maqbool Hussain (1953): customs confiscation is not 'prosecution', so a later criminal trial was allowed.",
   "20(3) Self-incrimination: no accused can be compelled to be a witness against himself. Nandini Satpathy (1978): this applies during police questioning too.",
   "Selvi (2010): forced narco-analysis, polygraph and brain-mapping tests break Articles 20(3) and 21."],
  qs:[
  {t:"match",q:"Match the clause to its idea",pairs:[["20(1)","No punishment under a later law"],["20(2)","Not punished twice for the same offence"],["20(3)","No forced witness against oneself"]],why:"Three protections for a person accused of a crime."},
  {t:"mcq",q:"A tax law made in 2026 applies to income of 2024. Does Article 20(1) stop it?",o:["No — it protects only against criminal laws","Yes — no law can apply to the past","Yes — but only for companies"],a:0,why:"Civil and tax laws can be retrospective. Article 20(1) covers convictions and penalties for offences."},
  {t:"tf",q:"In Selvi v State of Karnataka, forced narco-analysis was held to break Article 20(3).",a:true,why:"Compelled tests were held to be testimonial compulsion and also against personal liberty under Article 21."},
  {t:"fill",q:"Double jeopardy needs both prosecution and ___ for the same offence.",o:["punishment","arrest","bail"],a:0,why:"If the first case ended without prosecution and punishment by a court, 20(2) does not bar a new case."},
  {t:"tf",q:"Article 20(3) protects only during the trial in court.",a:false,why:"Nandini Satpathy (1978) applied it to police questioning as well."}
 ]},
 {id:"cu4l2",title:"Article 21 and 21A: life, liberty, education",
  notes:["Article 21: no person shall be deprived of life or personal liberty except according to procedure established by law. It protects every person, citizen or not.",
   "A.K. Gopalan (1950) read it narrowly. Maneka Gandhi (1978): the procedure must be fair, just and reasonable, and Articles 14, 19 and 21 work together.",
   "'Life' now includes livelihood (Olga Tellis, 1985), dignity, a clean environment, speedy trial, legal aid and privacy (Puttaswamy, 2017, nine judges).",
   "Article 21A (86th Amendment, 2002): free and compulsory education for children aged 6 to 14. The Right to Education Act, 2009 puts it into practice."],
  qs:[
  {t:"mcq",q:"Which case held that the procedure under Article 21 must be 'fair, just and reasonable'?",o:["Maneka Gandhi","A.K. Gopalan","Champakam"],a:0,why:"Maneka Gandhi (1978) overturned the narrow Gopalan view."},
  {t:"tf",q:"In Justice K.S. Puttaswamy (Retd.) v Union of India, privacy was held to be a fundamental right.",a:true,why:"A nine-judge bench held unanimously that privacy is part of Article 21 and Part III."},
  {t:"fill",q:"Article 21A gives free and compulsory education to children aged 6 to ___.",o:["14","18","10"],a:0,why:"Added by the 86th Amendment, 2002; made working by the RTE Act, 2009."},
  {t:"match",q:"Match the right to the case",pairs:[["Livelihood","Olga Tellis"],["Privacy","Puttaswamy"],["Fair procedure","Maneka Gandhi"]],why:"Article 21 grew through these judgments."},
  {t:"tf",q:"Article 21 protects only citizens of India.",a:false,why:"It says 'no person', so foreigners are also protected."}
 ]},
 {id:"cu4l3",title:"Articles 22 to 24: arrest, forced labour, children",
  notes:["Article 22(1)–(2): an arrested person must be told the grounds, may consult a lawyer of choice, and must be produced before the nearest magistrate within 24 hours (not counting travel time).",
   "Preventive detention (22(4)–(7)): detention to stop a future harm, not to punish a past crime. More than 3 months needs an Advisory Board's opinion; grounds must be given as soon as possible.",
   "Article 23 bans traffic in human beings, begar and forced labour. PUDR (Asiad case, 1982): paying less than the minimum wage is forced labour.",
   "Article 24: no child below 14 may work in a factory, mine or hazardous employment (M.C. Mehta, 1996, Sivakasi)."],
  qs:[
  {t:"fill",q:"An arrested person must be produced before a magistrate within ___ hours.",o:["24","48","12"],a:0,why:"Journey time from the place of arrest to the court is not counted."},
  {t:"match",q:"Match the Article to the protection",pairs:[["Article 22","Rights on arrest and detention"],["Article 23","No forced labour or trafficking"],["Article 24","No child labour in hazardous work"]],why:"Three protections of the 'right against exploitation' and liberty."},
  {t:"mcq",q:"Preventive detention is mainly meant to…",o:["Stop a feared future harm","Punish a past crime","Collect taxes"],a:0,why:"It detains a person on suspicion, which is why Article 22 adds safeguards."},
  {t:"tf",q:"Paying a worker less than the minimum wage can amount to forced labour under Article 23.",a:true,why:"PUDR (1982): economic compulsion to work below the minimum wage is 'forced labour'."},
  {t:"tf",q:"Article 24 bans all work by children below 14, even helping at home.",a:false,why:"It bans work in factories, mines and hazardous employment. Other laws regulate other work."}
 ]},
 {id:"cu4l4",title:"Articles 25 to 28: freedom of religion",
  notes:["Article 25: every person has freedom of conscience and the right to freely profess, practise and propagate religion — subject to public order, morality, health and the other fundamental rights. The State may regulate secular activities and make social reforms.",
   "Rev. Stanislaus (1977): 'propagate' means to spread one's faith, not a right to convert another person.",
   "Article 26: religious denominations may manage their own affairs in matters of religion. Shirur Mutt (1954): only essential religious practices are protected, judged by the religion's own teachings.",
   "Article 27: no tax to promote a particular religion. Article 28: no religious instruction in institutions wholly funded by the State."],
  qs:[
  {t:"match",q:"Match the Article to the right",pairs:[["Article 25","Conscience, profess, practise, propagate"],["Article 26","Denominations manage their own affairs"],["Article 28","No religious instruction in State-funded schools"]],why:"Articles 25–28 together form the right to freedom of religion."},
  {t:"tf",q:"Shirur Mutt held that only essential religious practices get protection.",a:true,why:"The 'essential practices' test came from this 1954 case about an Udupi mutt."},
  {t:"mcq",q:"In Rev. Stanislaus, 'propagate' was held to mean…",o:["Spread one's faith by teaching","A right to convert others","A right to build temples"],a:0,why:"So State laws against forced or induced conversion were upheld."},
  {t:"fill",q:"Article 27 says no one can be forced to pay a ___ to promote a particular religion.",o:["tax","fee","fine"],a:0,why:"A fee for services (e.g. at a temple) is different from a tax."},
  {t:"tf",q:"Freedom of religion under Article 25 is absolute.",a:false,why:"It is subject to public order, morality, health and the other provisions of Part III."}
 ]}
]},
{id:"cu5",title:"Minorities, remedies and goals",sub:"Unit V · Articles 29–32, property, DPSP, duties",lessons:[
 {id:"cu5l1",title:"Articles 29 and 30: minority rights",
  notes:["Article 29(1): any section of citizens with its own language, script or culture has the right to conserve it. 29(2): no citizen can be denied admission to a State-run or State-aided institution only on religion, race, caste or language.",
   "Article 30(1): all minorities, religious or linguistic, may establish and administer educational institutions of their choice. 30(2): the State shall not discriminate against them in giving aid.",
   "T.M.A. Pai Foundation (2002, 11 judges): minority status is decided State by State. The State may regulate standards, but not take over admission, fees and staff of unaided institutions.",
   "St. Stephen's College (1992): an aided minority college may reserve up to about 50% seats for its own community. P.A. Inamdar (2005): no State quotas in unaided institutions."],
  qs:[
  {t:"match",q:"Match the clause to its right",pairs:[["29(1)","Conserve one's language, script or culture"],["29(2)","No denial of admission on religion, race, caste, language"],["30(1)","Minorities may set up and run schools and colleges"]],why:"29 protects all sections of citizens; 30 is only for minorities."},
  {t:"fill",q:"Under T.M.A. Pai, minority status is decided taking the ___ as the unit.",o:["State","whole country","district"],a:0,why:"A group may be a minority in one State and a majority in another."},
  {t:"tf",q:"In T.M.A. Pai Foundation v State of Karnataka, the State was allowed to regulate standards of minority institutions.",a:true,why:"Rules for quality, health and discipline are allowed; taking over management is not."},
  {t:"mcq",q:"Article 30 protects which minorities?",o:["Religious and linguistic","Only religious","Only economic"],a:0,why:"The Article names both religious and linguistic minorities."},
  {t:"tf",q:"Article 29(1) is only for minorities.",a:false,why:"It protects 'any section of citizens' with a distinct language, script or culture."}
 ]},
 {id:"cu5l2",title:"Writs: Articles 32 and 226",
  notes:["Article 32: the right to move the Supreme Court to enforce fundamental rights is itself a fundamental right. Dr Ambedkar called it the 'heart and soul' of the Constitution. Article 226: High Courts can issue writs for fundamental rights and other legal rights.",
   "Five writs: habeas corpus (produce the detained person), mandamus (order an authority to do its public duty), prohibition (stop a lower court acting beyond its powers), certiorari (quash a lower court's order), quo warranto (by what right do you hold this public office?).",
   "Public interest litigation (PIL): the courts relaxed locus standi so anyone acting in good faith can approach for people who cannot (S.P. Gupta, 1981; Hussainara Khatoon, 1979).",
   "ADM Jabalpur (1976) allowed habeas corpus to be blocked in the Emergency. The 44th Amendment (1978) made Articles 20 and 21 non-suspendable, and Puttaswamy (2017) overruled ADM Jabalpur."],
  qs:[
  {t:"match",q:"Match the writ to its meaning",pairs:[["Habeas corpus","Produce the detained person"],["Mandamus","Do your public duty"],["Quo warranto","By what right do you hold the office?"],["Certiorari","Quash the lower court's order"]],why:"Learn the Latin meaning and the use together."},
  {t:"mcq",q:"Which court can issue writs for legal rights other than fundamental rights?",o:["High Court under Article 226","Supreme Court under Article 32","Any civil court"],a:0,why:"Article 226 covers fundamental rights 'and for any other purpose'."},
  {t:"tf",q:"ADM Jabalpur v Shivkant Shukla was overruled in Puttaswamy (2017).",a:true,why:"The nine judges said the majority in ADM Jabalpur was seriously wrong; Justice Khanna's dissent was right."},
  {t:"fill",q:"Prohibition is issued to stop a lower court ___ it decides.",o:["before","after","when"],a:0,why:"Prohibition stops proceedings while they are pending; certiorari quashes a decision already made."},
  {t:"tf",q:"In a PIL, only the person whose right was broken can file the petition.",a:false,why:"PIL relaxed locus standi: a public-spirited person can file for those who cannot."}
 ]},
 {id:"cu5l3",title:"Right to property",
  notes:["Originally, property was a fundamental right under Article 19(1)(f) and Article 31 (compensation on acquisition). Land reform laws clashed with it again and again.",
   "Parliament replied with Articles 31A, 31B and the Ninth Schedule (First Amendment, 1951) and the 25th Amendment (1971), after R.C. Cooper (bank nationalisation, 1970).",
   "The 44th Amendment (1978) removed 19(1)(f) and 31. Article 300A now says: no person shall be deprived of property save by authority of law. It is a constitutional right, not a fundamental right.",
   "K.T. Plantation (2011): such a law must be just and reasonable. Vidya Devi (2020): the right to property is also a human right; the State cannot take land without law and compensation."],
  qs:[
  {t:"fill",q:"Today the right to property is in Article ___.",o:["300A","19(1)(f)","31"],a:0,why:"The 44th Amendment (1978) moved it out of Part III into Article 300A."},
  {t:"tf",q:"Since 1978, the right to property is a fundamental right.",a:false,why:"It is a constitutional (and legal) right. A writ under Article 32 is not available for it, but Article 226 is."},
  {t:"tf",q:"In Vidya Devi v State of Himachal Pradesh, the State had to pay compensation for land taken without law.",a:true,why:"The Court held the right to property is a human right and a constitutional right under Article 300A."},
  {t:"match",q:"Match the step to its year",pairs:[["First Amendment (Ninth Schedule)","1951"],["25th Amendment","1971"],["44th Amendment (Article 300A)","1978"]],why:"The property story runs from 1951 to 1978."},
  {t:"mcq",q:"What protects land reform laws placed in the Ninth Schedule?",o:["Article 31B","Article 300A","Article 32"],a:0,why:"31B protects them, but I.R. Coelho (2007) allows review of laws added after 24 April 1973 on the basic structure test."}
 ]},
 {id:"cu5l4",title:"Directive Principles of State Policy",
  notes:["Part IV (Articles 36–51) lists goals for the State, taken from the Irish Constitution. Article 37: they cannot be enforced in court, but are fundamental in governing the country.",
   "Socialist: 38 (welfare State), 39 (equal pay, wealth not concentrated), 39A (free legal aid), 41–43 (work, living wage). Gandhian: 40 (village panchayats), 43 (cottage industries), 47 (prohibition), 48 (cow protection).",
   "Liberal: 44 (Uniform Civil Code), 45 (early childhood care), 48A (environment), 50 (separate judiciary from executive), 51 (international peace).",
   "Champakam (1951): rights prevail. Kesavananda and Minerva Mills (1980): rights and Directive Principles must be in harmony; neither is above the other."],
  qs:[
  {t:"fill",q:"Article ___ says Directive Principles are not enforceable by courts.",o:["37","36","51"],a:0,why:"But it also calls them fundamental in governance and a duty of the State."},
  {t:"match",q:"Match the Article to its goal",pairs:[["Article 40","Village panchayats"],["Article 44","Uniform Civil Code"],["Article 39A","Free legal aid"],["Article 48A","Protect the environment"]],why:"Learn one example from each group."},
  {t:"tf",q:"In Minerva Mills v Union of India, Directive Principles were placed above all fundamental rights.",a:false,why:"The Court struck that down: harmony and balance between Parts III and IV is part of the basic structure."},
  {t:"mcq",q:"Directive Principles were borrowed from…",o:["Ireland","USA","USSR"],a:0,why:"Ireland's Constitution has similar 'directive principles of social policy'."},
  {t:"tf",q:"In State of Madras v Champakam Dorairajan, the Court held that fundamental rights prevail over Directive Principles.",a:true,why:"This was the first, strict view. Later cases moved to harmony between the two."}
 ]},
 {id:"cu5l5",title:"Fundamental Duties",
  notes:["Part IVA, Article 51A, was added by the 42nd Amendment (1976) on the Swaran Singh Committee's advice. The idea came from the USSR Constitution.",
   "There were 10 duties; the 86th Amendment (2002) added the 11th — parents and guardians must give children aged 6–14 the chance of education.",
   "Examples: respect the Constitution, the National Flag and Anthem; uphold unity and integrity; promote harmony and renounce practices against the dignity of women; protect the environment; develop scientific temper; safeguard public property; strive for excellence.",
   "They apply to citizens and cannot be enforced directly in court, but courts use them to interpret laws and to uphold reasonable restrictions."],
  qs:[
  {t:"fill",q:"Fundamental Duties are in Article ___.",o:["51A","51","50A"],a:0,why:"Part IVA has only one Article, 51A."},
  {t:"mcq",q:"Which amendment added Fundamental Duties?",o:["42nd (1976)","44th (1978)","86th (2002)"],a:0,why:"The 86th added only the 11th duty."},
  {t:"tf",q:"Fundamental Duties were borrowed from the USSR Constitution.",a:true,why:"The Soviet Constitution listed duties of citizens alongside rights."},
  {t:"match",q:"Match the duty to its clause",pairs:[["Protect the environment","51A(g)"],["Scientific temper","51A(h)"],["Education for children 6–14","51A(k)"]],why:"51A(k) is the newest, added in 2002."},
  {t:"tf",q:"A citizen can be sent to jail directly under Article 51A for not having scientific temper.",a:false,why:"Duties are not enforceable by themselves. Some are backed by separate laws, like the law against insulting the National Flag."}
 ]}
]}
]};
(root.LAW_PATHS=root.LAW_PATHS||[]).push({id:"constitution-path",name:"Constitution Path",short:"Constitution",hash:"conpath",key:"law-learning-constitution-path-v1",
 lead:"Constitutional Law–I in short lessons: basics, Preamble, citizenship, Articles 12–32, property, Directive Principles and duties. Finish one to open the next. KSLU Semester I.",data:DATA});
root.CONSTITUTION_PATH=DATA;
})(window);
