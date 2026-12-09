/* Case Stories v93 — Family Law–I (Hindu Law), 10 cases told as short stories.
   Facts follow family-path-data.js, the Case Book and the Family Law–I class notes. Not legal advice.
   Keys: "case-<Case Book id>" where the case is in the Case Book; otherwise "case-fam-<slug>". */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
var SUBJ="Family Law (Hindu Law)";
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:SUBJ,year:year,court:court,cards:cards};}

C("fam-yagna","Shastri Yagnapurushdasji v Muldas Bhundardas Vaishya",1966,"Supreme Court of India",[
 {k:"casehead",name:"Shastri Yagnapurushdasji v Muldas Bhundardas Vaishya",year:"1966 (AIR 1966 SC 1119)",court:"Supreme Court of India",subject:"Family Law — Who is a Hindu?",p:"The sect that said 'We are not Hindus'."},
 {k:"story",e:"🛕",tag:"Scene 1 · Ahmedabad",h:"A temple and a new law",lines:[
  "A new law allowed all Hindus, including Dalits, to enter Hindu temples.",
  "The followers of the Swaminarayan sect (Satsangis) ran a temple in Ahmedabad.",
  "They did not want the law to apply to their temple."]},
 {k:"story",e:"🗣️",tag:"Scene 2",h:"Their argument",lines:[
  "They said: 'Our sect is a separate religion. We are not Hindus.'",
  "So, they said, the temple-entry law does not cover us."]},
 {k:"think",q:"Is a sect with its own founder and practices outside Hinduism?",a:"No. The Supreme Court explained Hinduism's broad features — like accepting the Vedas with reverence and many paths to salvation — and held the Swaminarayan sect to be Hindu. The law applied."},
 {k:"big",e:"⚖️",h:"The decision",p:["The Swaminarayan sect is Hindu.","The temple-entry law applied to its temple."]},
 {k:"reveal",h:"Broad features of Hinduism the Court noted",hint:"Tap",items:[
  ["Tilak's formula","Acceptance of the Vedas with reverence; recognising that the means to salvation are many; and that the number of gods to be worshipped is large."]]},
 {k:"check",q:"Was the Swaminarayan sect held to be Hindu?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. The Court held it was Hindu."},
 {k:"exam",h:"Use it in your exam",line:"In Shastri Yagnapurushdasji v Muldas Bhundardas Vaishya, the Supreme Court explained the broad features of Hinduism and held that the Swaminarayan sect is Hindu, so a temple-entry law for Hindus applied to its temple.",tip:"Use it in 'Who is a Hindu?'"},
 {k:"end",h:"Remember",line:"A sect within Hindu philosophy is still Hindu."}
]);

C("sarla","Sarla Mudgal v Union of India",1995,"Supreme Court of India",[
 {k:"casehead",name:"Sarla Mudgal v Union of India",year:"1995 (AIR 1995 SC 1531)",court:"Supreme Court of India",subject:"Family Law — Conversion to remarry",p:"Changing religion to marry again — without divorce."},
 {k:"story",e:"💍",tag:"Scene 1",h:"A second wife",lines:[
  "Some Hindu husbands wanted to marry a second time.",
  "Hindu law allows only one wife.",
  "So they converted to Islam and married again — without divorcing their first wives."]},
 {k:"story",e:"🏛️",tag:"Scene 2",h:"The petition",lines:[
  "Sarla Mudgal, who ran an organisation helping women, took the issue to the Supreme Court along with the first wives."]},
 {k:"think",q:"Does converting to Islam end the first Hindu marriage?",a:"No. A Hindu marriage can be dissolved only on grounds in the Hindu Marriage Act. Conversion alone does not end it. So the second marriage was void, and the husband was liable for bigamy."},
 {k:"big",e:"⚖️",h:"The decision",p:["Second marriage void; husband liable for bigamy (IPC s.494, now BNS s.82).","The Court also urged a Uniform Civil Code."]},
 {k:"word",w:"Bigamy",say:"BIG-a-mee",parts:[["bi","two"],["gamy","marriage"]],means:"Marrying again while a spouse is alive and the first marriage still exists.",hook:"BI = two (like bicycle). Two marriages at once."},
 {k:"check",q:"Did conversion dissolve the first Hindu marriage?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Only grounds in the HMA can dissolve it."},
 {k:"exam",h:"Use it in your exam",line:"In Sarla Mudgal v Union of India, Hindu husbands who converted to Islam to marry again were held liable for bigamy; the first marriage continued, as conversion alone does not dissolve a Hindu marriage, and the second marriage was void.",tip:"Use with s.5(i), s.11 and s.17 HMA."},
 {k:"end",h:"Remember",line:"Conversion doesn't end a Hindu marriage; remarriage = bigamy."}
]);

C("fam-seema","Seema v Ashwani Kumar",2006,"Supreme Court of India",[
 {k:"casehead",name:"Seema v Ashwani Kumar",year:"2006 ((2006) 2 SCC 578)",court:"Supreme Court of India",subject:"Family Law — Registration of marriages",p:"Every marriage should be on record."},
 {k:"story",e:"📄",tag:"Scene 1",h:"A dispute about the marriage",lines:[
  "In a marriage dispute, one side denies the marriage even happened.",
  "There is no official record to prove it."]},
 {k:"story",e:"🏛️",tag:"Scene 2",h:"A bigger question",lines:[
  "The Supreme Court asks: should every marriage, of every religion, be compulsorily registered?"]},
 {k:"think",q:"How would compulsory registration help?",a:"It gives proof of marriage. It helps stop child marriage and bigamy, protects women's rights to maintenance and property, and prevents husbands from denying the marriage."},
 {k:"big",e:"⚖️",h:"The decision",p:["The Court directed that marriages of all citizens be compulsorily registered.","States were asked to make rules for it."]},
 {k:"check",q:"Did Seema apply only to Hindus?",o:["No — all citizens","Yes"],a:0,
  yes:"Correct.",no:"Not quite. It covered marriages of all religions."},
 {k:"exam",h:"Use it in your exam",line:"In Seema v Ashwani Kumar, the Supreme Court directed compulsory registration of marriages of all citizens irrespective of religion, to provide proof of marriage and help check child marriage and bigamy.",tip:"Use it in any answer on marriage formalities."},
 {k:"end",h:"Remember",line:"Register every marriage — for proof and protection."}
]);

C("sarojrani","Saroj Rani v Sudarshan Kumar Chadha",1984,"Supreme Court of India",[
 {k:"casehead",name:"Saroj Rani v Sudarshan Kumar Chadha",year:"1984 (AIR 1984 SC 1562)",court:"Supreme Court of India",subject:"Family Law — Restitution of conjugal rights",p:"Can a court order a spouse to come back?"},
 {k:"story",e:"🏠",tag:"Scene 1",h:"Living apart",lines:[
  "Saroj Rani's husband stops living with her.",
  "She gets a court order of restitution of conjugal rights — telling him to resume living together (s.9)."]},
 {k:"story",e:"⏳",tag:"Scene 2",h:"One year later",lines:[
  "He still doesn't return.",
  "A year passes. Now the HUSBAND asks for divorce — because they haven't lived together for a year after the order (s.13(1A))."]},
 {k:"think",q:"Earlier, a High Court had called s.9 unconstitutional — forcing a spouse to live together. Was it right?",a:"No. The Supreme Court upheld s.9. Its purpose is to save marriages and encourage reconciliation, not to force anyone. The husband got his divorce on the statutory ground."},
 {k:"big",e:"⚖️",h:"The decision",p:["Section 9 is constitutional.","The husband got divorce under s.13(1A)."]},
 {k:"compare",h:"Three courts, three views",cols:["Case","View of s.9"],rows:[
  ["T. Sareetha (AP HC, 1983)","Unconstitutional"],
  ["Harvinder Kaur (Delhi HC, 1984)","Valid"],
  ["Saroj Rani (SC, 1984)","Valid — final word"]]},
 {k:"check",q:"Did the Supreme Court uphold s.9?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. It upheld s.9, overruling T. Sareetha's view."},
 {k:"exam",h:"Use it in your exam",line:"In Saroj Rani v Sudarshan Kumar Chadha, the Supreme Court upheld the constitutional validity of s.9 HMA (restitution of conjugal rights), rejecting the view in T. Sareetha, and allowed the husband divorce under s.13(1A) after non-compliance for a year.",tip:"Always mention T. Sareetha and Harvinder Kaur."},
 {k:"end",h:"Remember",line:"Section 9 is valid — it aims to save marriages."}
]);

C("fam-dastane","Dastane v Dastane",1975,"Supreme Court of India",[
 {k:"casehead",name:"N.G. Dastane v S. Dastane",year:"1975 (AIR 1975 SC 1534)",court:"Supreme Court of India",subject:"Family Law — Cruelty and condonation",p:"Cruelty proved — but forgiven."},
 {k:"story",e:"🗯️",tag:"Scene 1 · Pune",h:"An unhappy home",lines:[
  "A husband says his wife abused and threatened him and his family, again and again.",
  "He asks the court for relief on the ground of cruelty."]},
 {k:"story",e:"🏡",tag:"Scene 2",h:"But they stayed together",lines:[
  "During the same period, they continued to live together as husband and wife.",
  "The wife says: even if there was cruelty, he forgave it."]},
 {k:"think",q:"Cruelty was proved. Should the husband get relief?",a:"No. The Court found cruelty, but held the husband had condoned (forgiven) it by continuing to live with her as husband and wife. Condoned cruelty cannot be used as a ground."},
 {k:"big",e:"⚖️",h:"The decision",p:["Cruelty was proved, but condoned.","Relief was refused."]},
 {k:"word",w:"Condonation",say:"kon-doh-NAY-shun",parts:[["condone","forgive"]],means:"Forgiving a matrimonial wrong, usually shown by resuming life together. A condoned wrong cannot be a ground for relief (s.23).",hook:"Forgave it = can't use it later."},
 {k:"reveal",h:"Two more points from Dastane",hint:"Tap each",items:[
  ["Test of cruelty","Conduct causing reasonable fear that living together is harmful or injurious."],
  ["Standard of proof","Preponderance of probabilities (more likely than not), not 'beyond reasonable doubt'."]]},
 {k:"check",q:"Why was relief refused in Dastane?",o:["The cruelty was condoned","Cruelty was not proved"],a:0,
  yes:"Correct.",no:"Not quite. Cruelty was proved; it was condoned."},
 {k:"exam",h:"Use it in your exam",line:"In Dastane v Dastane, the Supreme Court held that cruelty means conduct causing reasonable apprehension that cohabitation is harmful, to be proved on a preponderance of probabilities; though cruelty was proved, it had been condoned by continued cohabitation, so relief was refused.",tip:"The leading case on cruelty."},
 {k:"end",h:"Remember",line:"Cruelty forgiven = cruelty gone as a ground."}
]);

C("amardeep","Amardeep Singh v Harveen Kaur",2017,"Supreme Court of India",[
 {k:"casehead",name:"Amardeep Singh v Harveen Kaur",year:"2017 ((2017) 8 SCC 746)",court:"Supreme Court of India",subject:"Family Law — Mutual consent divorce",p:"Waiting six months for nothing?"},
 {k:"story",e:"🤝",tag:"Scene 1",h:"All settled",lines:[
  "A couple has lived apart for more than eight years.",
  "They have settled everything — money, custody, all disputes.",
  "They file for divorce by mutual consent (s.13B)."]},
 {k:"story",e:"⏳",tag:"Scene 2",h:"The six-month rule",lines:[
  "The law says: wait six months before the second motion.",
  "They ask: why wait, when there is no chance of reunion?"]},
 {k:"think",q:"Must the court always make them wait six months?",a:"No. The Supreme Court said the six-month period is directory, not mandatory. The family court can waive it when there's no chance of reunion and everything is settled."},
 {k:"big",e:"⚖️",h:"The decision",p:["The six-month wait can be waived.","The court decides case by case."]},
 {k:"word",w:"Directory vs mandatory",say:"",parts:[["mandatory","must be followed"],["directory","guidance; can be relaxed"]],means:"A mandatory rule must be followed; a directory rule can be relaxed in suitable cases.",hook:"Mandatory = MUST. Directory = DIRECTION (can bend)."},
 {k:"check",q:"Is the six-month cooling-off period mandatory?",o:["No — it can be waived","Yes, always"],a:0,
  yes:"Correct.",no:"Not quite. Amardeep Singh says it is directory."},
 {k:"exam",h:"Use it in your exam",line:"In Amardeep Singh v Harveen Kaur, the Supreme Court held that the six-month cooling-off period under s.13B(2) HMA is directory, not mandatory, and may be waived where there is no chance of reunion and all issues are settled.",tip:"Use with s.13B."},
 {k:"end",h:"Remember",line:"Six-month wait can be waived."}
]);

C("shilpa","Shilpa Sailesh v Varun Sreenivasan",2023,"Supreme Court of India (Constitution Bench)",[
 {k:"casehead",name:"Shilpa Sailesh v Varun Sreenivasan",year:"2023",court:"Supreme Court of India (Constitution Bench)",subject:"Family Law — Irretrievable breakdown",p:"When a marriage is completely broken."},
 {k:"story",e:"💔",tag:"Scene 1",h:"Nothing left",lines:[
  "A couple's marriage has completely failed.",
  "There is no chance of living together again.",
  "But 'irretrievable breakdown' is not a ground in the Hindu Marriage Act."]},
 {k:"think",q:"Can any court end such a marriage?",a:"Only the Supreme Court, using its special power under Article 142 (complete justice), in suitable cases. Family courts cannot use this ground."},
 {k:"big",e:"⚖️",h:"The decision",p:["The Supreme Court can dissolve a marriage for irretrievable breakdown under Article 142.","It can also waive the six-month period."]},
 {k:"word",w:"Irretrievable breakdown",say:"ir-ri-TREE-va-bul",parts:[["irretrievable","cannot be brought back"],["breakdown","failure"]],means:"A marriage so broken that it cannot be saved.",hook:"Can't RETRIEVE (get back) the marriage."},
 {k:"trap",wrong:"Any family court can now grant divorce for irretrievable breakdown.",right:"Only the Supreme Court, under Article 142."},
 {k:"check",q:"Which Article did the Court use?",o:["Article 142","Article 21"],a:0,
  yes:"Correct.",no:"Not quite. Article 142 — power to do complete justice."},
 {k:"exam",h:"Use it in your exam",line:"In Shilpa Sailesh v Varun Sreenivasan, a Constitution Bench held that the Supreme Court may dissolve a marriage on irretrievable breakdown under Article 142, though it is not a ground under the HMA; family courts cannot.",tip:"Pair with Amardeep Singh."},
 {k:"end",h:"Remember",line:"Irretrievable breakdown — only the Supreme Court, Article 142."}
]);

C("fam-tulasamma","V. Tulasamma v Sesha Reddy",1977,"Supreme Court of India",[
 {k:"casehead",name:"V. Tulasamma v Sesha Reddy",year:"1977 ((1977) 3 SCC 99)",court:"Supreme Court of India",subject:"Family Law — A woman's absolute property",p:"From 'only for life' to 'fully hers'."},
 {k:"story",e:"🏘️",tag:"Scene 1 · Andhra region",h:"A widow's claim",lines:[
  "Tulasamma, a widow, claims maintenance from her husband's family.",
  "In a compromise, she is given some property for her maintenance.",
  "But the compromise says she has only a life interest — she can't sell it."]},
 {k:"story",e:"📜",tag:"Scene 2",h:"After the Act",lines:[
  "The Hindu Succession Act, 1956 comes into force.",
  "Section 14(1) says property a female Hindu possesses is her absolute property.",
  "Section 14(2) says this doesn't apply where a document gives her only a restricted estate."]},
 {k:"think",q:"Which applies — 14(1) or 14(2)?",a:"14(1). She already had a right to maintenance; the property was given in recognition of that right. Section 14(2) applies only where a completely new right is created. So the property became her absolute property."},
 {k:"big",e:"⚖️",h:"The decision",p:["The property became her absolute property (s.14(1)).","Section 14(2) is a narrow exception."]},
 {k:"word",w:"Life interest",say:"",parts:[["life","for her lifetime"],["interest","a right in property"]],means:"A right to use and enjoy property only during one's life, without the power to sell or will it.",hook:"Use it while you live; you can't give it away."},
 {k:"check",q:"Did Tulasamma get only a life interest in the end?",o:["No — absolute ownership","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Section 14(1) made it absolute."},
 {k:"exam",h:"Use it in your exam",line:"In V. Tulasamma v Sesha Reddy, property given to a widow in lieu of her pre-existing right to maintenance, though described as a life interest, was held to become her absolute property under s.14(1) of the Hindu Succession Act; s.14(2) applies only where a new right is created.",tip:"Use it for s.14."},
 {k:"end",h:"Remember",line:"Given for her maintenance = absolutely hers (s.14(1))."}
]);

C("vineeta","Vineeta Sharma v Rakesh Sharma",2020,"Supreme Court of India (3 judges)",[
 {k:"casehead",name:"Vineeta Sharma v Rakesh Sharma",year:"2020 ((2020) 9 SCC 1)",court:"Supreme Court of India (3 judges)",subject:"Family Law — Daughters as coparceners",p:"Equal by birth — whenever the father died."},
 {k:"story",e:"👧",tag:"Scene 1",h:"The 2005 change",lines:[
  "On 9 September 2005, the law changed: daughters became coparceners by birth, like sons.",
  "Some daughters claimed shares in family property."]},
 {k:"story",e:"❓",tag:"Scene 2",h:"The catch",lines:[
  "Their fathers had died BEFORE 9 September 2005.",
  "The brothers argued: the father must be alive in 2005 for the daughter to benefit."]},
 {k:"think",q:"Does a daughter lose her right because her father died before 2005?",a:"No. A daughter's right comes from her own birth, like a son's — not from the father being alive. She is a coparcener whether the father was alive on 9 September 2005 or not."},
 {k:"big",e:"⚖️",h:"The decision",p:["Daughters are coparceners by birth.","It does not matter whether the father was alive in 2005."]},
 {k:"compare",h:"Before and after",cols:["Before 2005","After 2005 + Vineeta Sharma"],rows:[
  ["Daughter a coparcener?","No","Yes, by birth"],
  ["Father must be alive in 2005?","—","No"]]},
 {k:"check",q:"Must the father be alive on 9 September 2005?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Vineeta Sharma says it doesn't matter."},
 {k:"exam",h:"Use it in your exam",line:"In Vineeta Sharma v Rakesh Sharma, a three-judge bench held that under amended s.6 of the Hindu Succession Act, a daughter is a coparcener by birth in the same manner as a son, irrespective of whether the father was alive on 9 September 2005.",tip:"The key case on s.6."},
 {k:"end",h:"Remember",line:"Daughter = coparcener by birth, father alive or not."}
]);

C("githa","Gita Hariharan v Reserve Bank of India",1999,"Supreme Court of India",[
 {k:"casehead",name:"Githa (Gita) Hariharan v Reserve Bank of India",year:"1999 (AIR 1999 SC 1149)",court:"Supreme Court of India",subject:"Family Law — Mother as natural guardian",p:"Is the mother a guardian only after the father dies?"},
 {k:"story",e:"🏦",tag:"Scene 1",h:"An investment for the child",lines:[
  "Githa Hariharan applies to the RBI to invest in her minor son's name.",
  "She signs as his guardian."]},
 {k:"story",e:"🚫",tag:"Scene 2",h:"Refused",lines:[
  "The RBI refuses: 'Under s.6, the father is the natural guardian; the mother only after him.'",
  "She challenges this as unequal."]},
 {k:"think",q:"Does 'after the father' mean only after his death?",a:"No. The Court read 'after' as 'in the absence of' — when the father is not taking care of the child, for any reason, the mother can act as natural guardian, even in his lifetime."},
 {k:"big",e:"⚖️",h:"The decision",p:["'After' means 'in the absence of'.","The mother can act as natural guardian while the father is alive."]},
 {k:"reveal",h:"Why read it this way?",hint:"Tap",items:[
  ["Equality","Articles 14 and 15 forbid treating the mother as less than the father. The welfare of the child is paramount (s.13)."]]},
 {k:"check",q:"Can the mother act as natural guardian while the father is alive?",o:["Yes, when he is absent","Never"],a:0,
  yes:"Correct.",no:"Not quite. 'After' was read as 'in the absence of'."},
 {k:"exam",h:"Use it in your exam",line:"In Githa Hariharan v RBI, the Supreme Court read 'after' in s.6(a) of the Hindu Minority and Guardianship Act as 'in the absence of', so the mother can act as natural guardian even during the father's lifetime, in line with Articles 14 and 15.",tip:"Use it in every guardianship answer."},
 {k:"end",h:"Remember",line:"'After' = 'in the absence of' — the mother can act."}
]);
})(window);
