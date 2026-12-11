/* Case Stories v97 — Constitution Path, Units III–IV: 5 key cases told as short stories.
   Facts follow constitution-path-data.js and the Case Book. Not legal advice.
   Keys: "case-<Case Book id>" where the case is in the Case Book; otherwise "case-con-<slug>". */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
var SUBJ="Constitution";
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:SUBJ,year:year,court:court,cards:cards};}

C("champakam","State of Madras v Champakam Dorairajan",1951,"Supreme Court of India (7 judges)",[
 {k:"casehead",name:"State of Madras v Champakam Dorairajan",year:"1951 (AIR 1951 SC 226)",court:"Supreme Court of India (7 judges)",subject:"Constitution — Article 15 and the First Amendment",p:"The case that led to the very first amendment."},
 {k:"story",e:"📋",tag:"Scene 1 · Madras, 1950",h:"Seats by community",lines:[
  "A Government order — the 'Communal G.O.' — divides medical and engineering seats by caste and religion.",
  "Every 14 seats are split in fixed shares among communities.",
  "Champakam applies for a medical seat."]},
 {k:"story",e:"🚪",tag:"Scene 2",h:"Refused because of caste",lines:[
  "Her marks are good enough to get a seat.",
  "She is refused because her community's share is full.",
  "She goes to court under the new Constitution."]},
 {k:"think",q:"The Directive Principles ask the State to help weaker sections. Can a Directive Principle override a fundamental right?",a:"No, said the Court. Directive Principles cannot override fundamental rights. Seats given only on caste and religion broke Article 29(2), so the order was struck down."},
 {k:"big",e:"⚖️",h:"The decision",p:["The Communal G.O. was struck down.","Directive Principles must give way to fundamental rights."]},
 {k:"reveal",h:"Parliament's response",hint:"Tap",items:[
  ["First Amendment, 1951","Added Article 15(4): the State may make special provisions for socially and educationally backward classes, SCs and STs."]]},
 {k:"check",q:"What did Parliament add after Champakam?",o:["Article 15(4)","Article 21A"],a:0,
  yes:"Correct.",no:"Not quite. 21A came in 2002, for education of children."},
 {k:"exam",h:"Use it in your exam",line:"In State of Madras v Champakam Dorairajan (1951), the Supreme Court struck down the Communal G.O. allotting college seats by caste and religion as violating Article 29(2), holding that Directive Principles cannot override fundamental rights. Parliament responded with the First Amendment (1951), adding Article 15(4).",tip:"Use it in answers on Article 15 and on rights vs Directive Principles."},
 {k:"end",h:"Remember",line:"Caste-only seats struck down — so Parliament added 15(4)."}
]);

C("shreya","Shreya Singhal v Union of India",2015,"Supreme Court of India",[
 {k:"casehead",name:"Shreya Singhal v Union of India",year:"2015 ((2015) 5 SCC 1)",court:"Supreme Court of India",subject:"Constitution — Article 19(1)(a), online speech",p:"Can the police arrest you for an 'annoying' post?"},
 {k:"story",e:"📱",tag:"Scene 1 · Palghar, Maharashtra, 2012",h:"A Facebook post",lines:[
  "After a political leader's death, Mumbai shuts down.",
  "A young woman posts on Facebook questioning the shutdown; her friend 'likes' it.",
  "Both are arrested under Section 66A of the IT Act."]},
 {k:"story",e:"🎓",tag:"Scene 2 · New Delhi",h:"A law student steps in",lines:[
  "Shreya Singhal, a law student, files a petition in the Supreme Court.",
  "Section 66A punishes messages that are 'grossly offensive', 'annoying' or cause 'inconvenience'.",
  "Who decides what is 'annoying'?"]},
 {k:"think",q:"Is 'annoying' or 'inconvenient' a clear enough line for a crime?",a:"No. The words were vague and too wide, so they could catch almost any speech and frighten people into silence. Section 66A did not fit any 19(2) ground and was struck down."},
 {k:"big",e:"⚖️",h:"The decision",p:["Section 66A of the IT Act was struck down as unconstitutional.","Online speech gets the same protection as other speech."]},
 {k:"word",w:"Chilling effect",say:"",parts:[["chilling","making cold, freezing"],["effect","result"]],means:"When a vague law makes people afraid to speak at all, even lawfully, for fear of punishment.",hook:"A vague law FREEZES free speech."},
 {k:"check",q:"Which kind of speech can be restricted, per Shreya Singhal?",o:["Incitement","Discussion and advocacy"],a:0,
  yes:"Correct.",no:"Not quite. Discussion and advocacy are protected."},
 {k:"exam",h:"Use it in your exam",line:"In Shreya Singhal v Union of India (2015), the Supreme Court struck down Section 66A of the IT Act, 2000 as vague and overbroad, violating Article 19(1)(a) and not saved by Article 19(2). It held that discussion and advocacy are protected and only incitement may be restricted.",tip:"Use it for any question on free speech or the internet."},
 {k:"end",h:"Remember",line:"'Annoying' is not a crime — Section 66A struck down."}
]);

C("con-selvi","Selvi v State of Karnataka",2010,"Supreme Court of India (3 judges)",[
 {k:"casehead",name:"Selvi v State of Karnataka",year:"2010 ((2010) 7 SCC 263)",court:"Supreme Court of India (3 judges)",subject:"Constitution — Article 20(3), narco-analysis",p:"Can the police make your brain testify against you?"},
 {k:"story",e:"🧪",tag:"Scene 1 · Forensic labs, early 2000s",h:"The 'truth serum'",lines:[
  "Investigators in many States, including Karnataka, use three tests on accused persons.",
  "Narco-analysis: a drug that makes a person drowsy and talkative.",
  "Polygraph: a 'lie detector' reading pulse and breathing.",
  "Brain mapping: brain signals while hearing details of the crime."]},
 {k:"story",e:"⚖️",tag:"Scene 2",h:"Without consent",lines:[
  "Several accused, including Selvi, are made to undergo these tests against their will.",
  "They say: 'This forces us to be witnesses against ourselves.'"]},
 {k:"think",q:"If the drug makes you talk, are you 'compelled to be a witness against yourself'?",a:"Yes. The Court held that forced tests break Article 20(3) and the right to privacy and personal liberty under Article 21. Tests are allowed only with free consent and safeguards."},
 {k:"big",e:"⚖️",h:"The decision",p:["Forced narco, polygraph and brain-mapping tests are unconstitutional.","With consent, they may be done with safeguards — but the results alone are not evidence."]},
 {k:"compare",h:"Physical evidence vs testimony",cols:["Physical evidence","Testimony"],rows:[
  ["Examples","Fingerprints, blood, handwriting","Statements, answers, thoughts"],
  ["Can be compelled?","Yes","No — Article 20(3)"]],tip:"Narco tests draw out testimony, so they cannot be forced."},
 {k:"check",q:"Can the police force an accused to take a lie-detector test?",o:["No","Yes, in serious crimes"],a:0,
  yes:"Correct — only with free consent.",no:"Not quite. Even in serious crimes, it cannot be forced."},
 {k:"exam",h:"Use it in your exam",line:"In Selvi v State of Karnataka (2010), the Supreme Court held that compulsory narco-analysis, polygraph and brain-mapping tests violate the right against self-incrimination under Article 20(3) and personal liberty under Article 21. Such tests may be conducted only with free consent and safeguards, and their results are not admissible as evidence by themselves.",tip:"Pair it with Nandini Satpathy (1978)."},
 {k:"end",h:"Remember",line:"Your mind cannot be forced to testify against you."}
]);

C("puttaswamy","Justice K.S. Puttaswamy (Retd.) v Union of India",2017,"Supreme Court of India (9 judges)",[
 {k:"casehead",name:"Justice K.S. Puttaswamy (Retd.) v Union of India",year:"2017 ((2017) 10 SCC 1)",court:"Supreme Court of India (9 judges)",subject:"Constitution — Article 21, right to privacy",p:"Is privacy a fundamental right?"},
 {k:"story",e:"👨‍⚖️",tag:"Scene 1 · Bengaluru, 2012",h:"A retired judge asks a question",lines:[
  "Justice K.S. Puttaswamy, a retired judge of the Karnataka High Court, is in his late eighties.",
  "He files a petition against the Aadhaar scheme, which collects fingerprints and iris scans.",
  "His worry: what happens to all this personal data?"]},
 {k:"story",e:"📚",tag:"Scene 2 · New Delhi, 2017",h:"'There is no right to privacy'",lines:[
  "The Government argues: the Constitution does not mention privacy.",
  "Old cases (M.P. Sharma, Kharak Singh) seemed to agree.",
  "So nine judges sit to settle it."]},
 {k:"think",q:"The word 'privacy' is not in the Constitution. Can it still be a fundamental right?",a:"Yes. All nine judges agreed that privacy is part of life and personal liberty under Article 21 and of the freedoms in Part III. Like any right, it can be limited — by a law, for a legitimate aim, and proportionately."},
 {k:"big",e:"⚖️",h:"The decision (9:0)",p:["Privacy is a fundamental right.","The opposite views in M.P. Sharma and Kharak Singh were overruled."]},
 {k:"reveal",h:"What privacy covers",hint:"Tap",items:[
  ["Body and mind","Bodily integrity and personal choices."],
  ["Information","Control over personal data."],
  ["Later cases","It supported Navtej Singh Johar (2018) and Joseph Shine (2018)."]]},
 {k:"check",q:"How many judges held privacy to be a fundamental right?",o:["All nine","Five of nine"],a:0,
  yes:"Correct — unanimous.",no:"Not quite. It was unanimous."},
 {k:"exam",h:"Use it in your exam",line:"In Justice K.S. Puttaswamy (Retd.) v Union of India (2017), a nine-judge bench unanimously held that the right to privacy is a fundamental right, intrinsic to life and personal liberty under Article 21 and the freedoms in Part III, overruling M.P. Sharma and Kharak Singh to that extent. Any restriction must have a law, a legitimate aim and be proportionate.",tip:"Use it in every Article 21 answer."},
 {k:"end",h:"Remember",line:"Not written in the text — but privacy is a fundamental right."}
]);

C("con-shirurmutt","Commissioner, HRE v Sri Lakshmindra Thirtha Swamiar of Sri Shirur Mutt",1954,"Supreme Court of India (7 judges)",[
 {k:"casehead",name:"Commissioner, HRE v Sri Lakshmindra Thirtha Swamiar of Sri Shirur Mutt",year:"1954 (AIR 1954 SC 282)",court:"Supreme Court of India (7 judges)",subject:"Constitution — Articles 25 and 26, essential practices",p:"An Udupi mutt and the meaning of 'religion'."},
 {k:"story",e:"🛕",tag:"Scene 1 · Udupi",h:"One of the eight mutts",lines:[
  "The Shirur Mutt is one of the eight mutts that take turns worshipping at the Udupi Krishna temple.",
  "Its head, the Mathadhipati, manages its worship, property and money."]},
 {k:"story",e:"📜",tag:"Scene 2 · Madras, 1951",h:"A Government Commissioner steps in",lines:[
  "The Madras Hindu Religious and Charitable Endowments Act, 1951 gives a Commissioner wide powers.",
  "He can enter the mutt, inspect, and even direct how money is spent on worship.",
  "The Swamiji says: this takes over our religion."]},
 {k:"think",q:"Is 'religion' only belief — or also rituals, ceremonies and modes of worship?",a:"It includes rituals and practices that are essential to the religion, as its own teachings say. The State may regulate secular matters like accounts, but not essential religious matters. Several provisions of the Act were struck down."},
 {k:"big",e:"⚖️",h:"The decision",p:["Religion includes essential rituals and practices.","The mutt is a religious denomination under Article 26.","Over-wide powers of the Commissioner were struck down."]},
 {k:"compare",h:"What the State can and cannot touch",cols:["Can regulate","Cannot interfere"],rows:[
  ["Accounts and property management","Essential rituals and worship"],
  ["Secular activities","Matters of religion under Article 26(b)"]]},
 {k:"check",q:"Which test came from Shirur Mutt?",o:["Essential religious practices","Basic structure"],a:0,
  yes:"Correct.",no:"Not quite. Basic structure came from Kesavananda (1973)."},
 {k:"exam",h:"Use it in your exam",line:"In Commissioner, HRE v Sri Lakshmindra Thirtha Swamiar of Sri Shirur Mutt (1954), a seven-judge bench held that 'religion' in Articles 25 and 26 covers not only beliefs but also rituals and practices essential to the religion, as decided by its own tenets. A mutt is a religious denomination; the State may regulate its secular administration but not its essential religious affairs.",tip:"Use it for any question on Articles 25–26."},
 {k:"end",h:"Remember",line:"Essential practices are protected; secular administration can be regulated."}
]);
})(window);
