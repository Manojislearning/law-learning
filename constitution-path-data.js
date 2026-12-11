/* Constitution Path v96 — short Duolingo-style lessons for Constitutional Law–I (KSLU Semester I).
   v96 adds Unit I (Constitution basics, Preamble, citizenship) and the start of Unit II (Articles 12 and 13,
   judicial review and amendment) before the Article 14 lessons of v82.
   Written in our own simple words from class notes; check the bare text of the Constitution before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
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
]}
]};
(root.LAW_PATHS=root.LAW_PATHS||[]).push({id:"constitution-path",name:"Constitution Path",short:"Constitution",hash:"conpath",key:"law-learning-constitution-path-v1",
 lead:"Constitutional Law–I in short lessons: basics, Preamble, citizenship, Articles 12–14. Finish one to open the next. KSLU Semester I.",data:DATA});
root.CONSTITUTION_PATH=DATA;
})(window);
