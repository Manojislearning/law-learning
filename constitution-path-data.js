/* Constitution Path v82 — short Duolingo-style lessons on Article 14 (Constitutional Law–I, KSLU Semester I, Unit II).
   Written in our own simple words from class notes; check the bare text of the Constitution before an exam.
   Question types: mcq, tf, fill (tap the missing word), match (tap pairs). For mcq/fill `a` is the index of the right option. */
(function(root){
"use strict";
var DATA={
reviewedOn:"2026-12-08",
cases:[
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
 lead:"Constitutional Law–I, Article 14 in short lessons. Finish one to open the next. KSLU Semester I.",data:DATA});
root.CONSTITUTION_PATH=DATA;
})(window);
