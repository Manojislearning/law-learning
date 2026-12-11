/* Case Stories v100 — Criminal Law (BNS Path), Units IV–V: 5 cases told as short stories.
   Facts follow bns-path-data.js. Sections: BNS, 2023 with old IPC numbers. Not legal advice.
   Key: "case-bns-<slug>". These cases are not in the Case Book yet, so caseId is a local slug. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
function C(slug,title,year,court,cards){S["case-bns-"+slug]={title:title,caseId:"bns-"+slug,subject:"Criminal Law (BNS)",year:year,court:court,cards:cards};}

C("kedarnath","Kedar Nath Singh v State of Bihar",1962,"Supreme Court of India (5 judges)",[
 {k:"casehead",name:"Kedar Nath Singh v State of Bihar",year:"1962 (AIR 1962 SC 955)",court:"Supreme Court of India (5 judges)",subject:"BNS — Sedition (old IPC 124A) and Section 152",p:"Where does criticism end and a crime begin?"},
 {k:"story",e:"📢",tag:"Scene 1 · A village in Bihar, 1953",h:"A fiery speech",lines:[
  "Kedar Nath Singh, a party worker, addresses a crowd.",
  "He attacks the ruling party and officials in harsh words.",
  "He speaks of a coming revolution."]},
 {k:"story",e:"⚖️",tag:"Scene 2",h:"Charged with sedition",lines:[
  "He is convicted under Section 124A of the IPC.",
  "He argues that 124A itself breaks free speech under Article 19(1)(a)."]},
 {k:"think",q:"Should strong criticism of the Government ever be a crime?",a:"Only if it tends to cause violence or public disorder. The Court upheld 124A but read it down: harsh criticism of the Government, however strong, is not sedition without incitement to violence or a tendency to disorder."},
 {k:"big",e:"⚖️",h:"The decision",p:["Section 124A was valid — but only for words tending to incite violence or public disorder.","Strong criticism of Government measures is protected."]},
 {k:"reveal",h:"What happened later",hint:"Tap each",items:[
  ["S.G. Vombatkere (2022)","The Supreme Court put sedition on hold — no new cases."],
  ["BNS, 2023","Sedition was dropped. Section 152 now targets secession, armed rebellion and threats to unity and integrity."]]},
 {k:"check",q:"After Kedar Nath, which words were seditious?",o:["Words tending to cause violence or disorder","Any criticism of the Government"],a:0,
  yes:"Correct.",no:"Not quite. Criticism alone was protected."},
 {k:"exam",h:"Use it in your exam",line:"In Kedar Nath Singh v State of Bihar (1962), a Constitution Bench upheld Section 124A IPC but limited it to words with a tendency to incite violence or public disorder, protecting strong criticism of the Government under Article 19(1)(a). Sedition was suspended in 2022 and is not in the BNS; Section 152 now covers acts endangering sovereignty, unity and integrity.",tip:"Use it for any question on sedition or s.152."},
 {k:"end",h:"Remember",line:"Criticism is free; incitement to violence is not."}
]);

C("mohdibrahim","Mohd. Ibrahim v State of Bihar",2009,"Supreme Court of India",[
 {k:"casehead",name:"Mohd. Ibrahim v State of Bihar",year:"2009 ((2009) 8 SCC 751)",court:"Supreme Court of India",subject:"BNS — Forgery and false document, ss.335–336 (old IPC 463–464)",p:"Is selling land you don't own 'forgery'?"},
 {k:"story",e:"🏞️",tag:"Scene 1 · Bihar",h:"Land that was not his",lines:[
  "Mohd. Ibrahim executes two sale deeds, selling a piece of land.",
  "He signs them in his own name, as the 'owner'.",
  "But the land actually belongs to someone else."]},
 {k:"story",e:"📝",tag:"Scene 2",h:"The real owner complains",lines:[
  "The real owner files a complaint for forgery and cheating.",
  "He says the deeds are false documents."]},
 {k:"think",q:"The deeds contain a false claim of ownership. Does that make them 'false documents'?",a:"No. A false document is one that falsely appears to be made by someone else. Ibrahim signed as himself, so the deeds were genuinely his. A false claim of title is not forgery. And the complainant was not deceived, so he was not cheated either."},
 {k:"big",e:"⚖️",h:"The decision",p:["No forgery: the documents were not 'false documents'.","No cheating of the complainant: he was not deceived.","The buyers, if deceived, may have a remedy."]},
 {k:"compare",h:"False document or not?",cols:["False document","Not a false document"],rows:[
  ["Example","Signing as the real owner","Signing as yourself, falsely claiming title"],
  ["Lie is about","Who made it","What it says"]]},
 {k:"check",q:"Why was there no forgery?",o:["He signed in his own name","The land was cheap"],a:0,
  yes:"Correct.",no:"Not quite. It was about who appeared to make the document."},
 {k:"exam",h:"Use it in your exam",line:"In Mohd. Ibrahim v State of Bihar (2009), the accused executed sale deeds in his own name for land belonging to another. The Supreme Court held that a document is 'false' only if it falsely appears to be made by someone other than its maker; a person executing a deed in his own name, with a false claim of title, does not make a false document, so there was no forgery.",tip:"Use it to define 'false document' under s.335."},
 {k:"end",h:"Remember",line:"Forgery is a lie about WHO made the document — not what it says."}
]);

C("pyarelal","Pyare Lal Bhargava v State of Rajasthan",1963,"Supreme Court of India",[
 {k:"casehead",name:"Pyare Lal Bhargava v State of Rajasthan",year:"1963 (AIR 1963 SC 1094)",court:"Supreme Court of India",subject:"BNS — Theft, s.303 (old IPC 378)",p:"Is borrowing a file for one night theft?"},
 {k:"story",e:"📁",tag:"Scene 1 · A Government office, Rajasthan",h:"The file goes home",lines:[
  "Pyare Lal, a Government officer, takes an official file home from the office.",
  "At home, he lets another person replace some papers in it."]},
 {k:"story",e:"🔁",tag:"Scene 2 · The next day",h:"Back on the shelf",lines:[
  "He returns the file to the office the next day.",
  "When caught, he says: 'I only borrowed it. Nothing was lost.'"]},
 {k:"think",q:"He returned the file. Can a temporary taking be theft?",a:"Yes. Theft does not need permanent loss. Taking the file out of the Government's possession dishonestly, even for a short time, caused wrongful loss to the Government and wrongful gain to another. That is theft."},
 {k:"big",e:"⚖️",h:"The decision",p:["Theft — even though the file was returned.","Dishonest taking, even for a short time, is enough."]},
 {k:"reveal",h:"Why it matters",hint:"Tap",items:[
  ["Wrongful loss","Being kept out of your property, even for a while, is a loss."],
  ["Dishonest intention","Here: to tamper with the papers."]]},
 {k:"check",q:"Does theft need permanent loss to the owner?",o:["No","Yes"],a:0,
  yes:"Correct — temporary taking is enough.",no:"Not quite. Pyare Lal says temporary taking is enough."},
 {k:"exam",h:"Use it in your exam",line:"In Pyare Lal Bhargava v State of Rajasthan (1963), a Government officer took an official file home, allowed papers to be replaced, and returned it the next day. The Supreme Court held this was theft: a dishonest taking out of another's possession, even temporarily, causes wrongful loss and wrongful gain, and permanent deprivation is not required.",tip:"Use it under 'dishonest intention' and 'moving'."},
 {k:"end",h:"Remember",line:"Even a temporary dishonest taking is theft."}
]);

C("pratibharani","Pratibha Rani v Suraj Kumar",1985,"Supreme Court of India",[
 {k:"casehead",name:"Pratibha Rani v Suraj Kumar",year:"1985 ((1985) 2 SCC 370)",court:"Supreme Court of India",subject:"BNS — Criminal breach of trust, s.316 (old IPC 405–406)",p:"Whose jewellery is it?"},
 {k:"story",e:"💍",tag:"Scene 1 · A wedding",h:"Gifts to the bride",lines:[
  "At her wedding, Pratibha Rani receives jewellery, clothes and other gifts — her stridhan.",
  "They are kept with her husband and in-laws."]},
 {k:"story",e:"🚪",tag:"Scene 2",h:"Sent away",lines:[
  "Later, she is turned out of the house.",
  "She asks for her stridhan back. They refuse.",
  "The High Court says: after marriage, it became joint property — no crime."]},
 {k:"think",q:"Does stridhan become the husband's family's property after marriage?",a:"No. Stridhan is the wife's absolute property. The husband and in-laws only hold it in trust for her. Refusing to return it is dishonest misuse of entrusted property — criminal breach of trust."},
 {k:"big",e:"⚖️",h:"The decision",p:["Stridhan is the wife's absolute property.","The husband holds it as a trustee; refusing to return it is criminal breach of trust."]},
 {k:"reveal",h:"Link to Family Law",hint:"Tap",items:[
  ["Stridhan","In Hindu law, a woman's own property — gifts at marriage and other property she owns absolutely."]]},
 {k:"check",q:"What did the Supreme Court hold?",o:["Refusing to return stridhan is criminal breach of trust","Stridhan becomes joint property"],a:0,
  yes:"Correct.",no:"Not quite. The High Court's view was reversed."},
 {k:"exam",h:"Use it in your exam",line:"In Pratibha Rani v Suraj Kumar (1985), the Supreme Court held that stridhan remains the wife's absolute property even when kept with her husband or in-laws, who hold it as trustees. Their dishonest refusal to return it amounts to criminal breach of trust (old IPC 405–406, now s.316 BNS); it does not become joint property on marriage.",tip:"Useful in both Criminal Law and Family Law answers."},
 {k:"end",h:"Remember",line:"Stridhan is hers; keeping it back is criminal breach of trust."}
]);

C("subramanian","Subramanian Swamy v Union of India",2016,"Supreme Court of India (2 judges)",[
 {k:"casehead",name:"Subramanian Swamy v Union of India",year:"2016 ((2016) 7 SCC 221)",court:"Supreme Court of India (2 judges)",subject:"BNS — Criminal defamation, s.356 (old IPC 499–500)",p:"Should defamation be a crime at all?"},
 {k:"story",e:"🗞️",tag:"Scene 1 · Across India",h:"Leaders in court",lines:[
  "Several well-known politicians face criminal defamation cases for their public statements.",
  "They go to the Supreme Court together."]},
 {k:"story",e:"🎤",tag:"Scene 2",h:"Their argument",lines:[
  "They argue: jail for words chills free speech.",
  "A civil suit for damages is enough.",
  "So Sections 499 and 500 IPC should be struck down."]},
 {k:"think",q:"Free speech vs reputation — which wins?",a:"Both are rights. The Court held that reputation is part of the right to life and dignity under Article 21, and that 'defamation' is a listed ground for restrictions in Article 19(2). Criminal defamation was upheld as a reasonable restriction."},
 {k:"big",e:"⚖️",h:"The decision",p:["Criminal defamation is constitutional.","Reputation is part of Article 21; defamation is a ground in Article 19(2)."]},
 {k:"reveal",h:"Under the BNS",hint:"Tap",items:[
  ["Section 356","Defamation stays a crime — with community service added as a possible punishment."]]},
 {k:"check",q:"What did the Court decide?",o:["Criminal defamation was upheld","Criminal defamation was struck down"],a:0,
  yes:"Correct.",no:"Not quite. It was upheld."},
 {k:"exam",h:"Use it in your exam",line:"In Subramanian Swamy v Union of India (2016), the Supreme Court upheld the constitutional validity of criminal defamation (old IPC 499 and 500, now s.356 BNS). It held that reputation is part of the right to life under Article 21, and that defamation is an express ground of reasonable restriction under Article 19(2).",tip:"Link it to Article 19(1)(a) in Constitution answers."},
 {k:"end",h:"Remember",line:"Reputation is part of life — criminal defamation stays."}
]);
})(window);
