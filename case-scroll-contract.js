/* Case Stories v91 — Contract (Indian Contract Act, 1872, and specific relief), 22 cases told as stories.
   Facts follow contract-path-data.js and the Case Book. Not legal advice.
   Keys: "case-<Case Book id>" where the case is in the Case Book; otherwise "case-ctr-<slug>". */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
var SUBJ="Contract";
function C(id,title,year,court,cards){S["case-"+id]={title:title,caseId:id,subject:SUBJ,year:year,court:court,cards:cards};}

/* ───── Offer and acceptance ───── */
C("carlill","Carlill v Carbolic Smoke Ball Co",1893,"Court of Appeal, England",[
 {k:"casehead",name:"Carlill v Carbolic Smoke Ball Co",year:"1893 ([1893] 1 QB 256)",court:"Court of Appeal, England",subject:"Contract — General offer",p:"An advert that became a promise to the whole world."},
 {k:"story",e:"📰",tag:"Scene 1 · London, 1891",h:"A bold advert",lines:[
  "A flu epidemic is spreading.",
  "The Carbolic Smoke Ball Company advertises: use our smoke ball as directed, and if you still get flu, we pay you £100.",
  "To show it is serious, it says it has kept £1,000 in a bank for this."]},
 {k:"story",e:"🤧",tag:"Scene 2",h:"Mrs Carlill",lines:[
  "Mrs Carlill buys a smoke ball and uses it exactly as directed, for weeks.",
  "She still catches flu.",
  "She claims the £100. The company refuses."]},
 {k:"think",q:"The company says: 'An advert is not a promise, and she never told us she accepted.' Is it right?",a:"No. The advert was a general offer to the whole world. Anyone who did the act — used the ball and got flu — accepted it. No separate notice of acceptance was needed."},
 {k:"big",e:"⚖️",h:"The decision",p:["The company had to pay the £100.","A general offer is accepted by doing what it asks."]},
 {k:"word",w:"General offer",say:"",parts:[["general","to everyone"],["offer","proposal"]],means:"An offer made to the public at large, which anyone can accept by doing the act (ss.8, 10).",hook:"Reward ads, prize contests — open to all."},
 {k:"reveal",h:"Why the £1,000 deposit mattered",hint:"Tap",items:[
  ["Seriousness","It showed the company really intended to be bound — not just a 'puff' (an empty boast)."]]},
 {k:"check",q:"How did Mrs Carlill accept the offer?",o:["By using the ball as directed","By writing to the company first"],a:0,
  yes:"Correct.",no:"Not quite. Doing the act was the acceptance; no letter was needed."},
 {k:"exam",h:"Use it in your exam",line:"In Carlill v Carbolic Smoke Ball Co, an advertisement promising £100 to anyone who used the smoke ball as directed and still caught influenza was held to be a general offer, accepted by performing its conditions without separate communication of acceptance.",tip:"The leading case on general offers."},
 {k:"end",h:"Remember",line:"Advert to the world + doing the act = a binding contract."}
]);

C("lalman","Lalman Shukla v Gauri Dutt",1913,"Allahabad High Court",[
 {k:"casehead",name:"Lalman Shukla v Gauri Dutt",year:"1913 ((1913) 11 All LJ 489)",court:"Allahabad High Court",subject:"Contract — Knowledge of the offer",p:"He found the boy — but didn't know about the reward."},
 {k:"story",e:"🧒",tag:"Scene 1 · Uttar Pradesh",h:"A missing boy",lines:[
  "Gauri Dutt's nephew goes missing.",
  "He sends his servant, Lalman, to search for the boy.",
  "After Lalman leaves, Gauri Dutt announces a reward for whoever finds the boy."]},
 {k:"story",e:"🔍",tag:"Scene 2",h:"Found!",lines:[
  "Lalman finds the boy and brings him back.",
  "Only later does he hear about the reward.",
  "He claims it."]},
 {k:"think",q:"Lalman did exactly what the reward asked. Can he claim it?",a:"No. You cannot accept an offer you don't know about. When Lalman found the boy, he did not know of the reward, so there was no acceptance."},
 {k:"big",e:"⚖️",h:"The decision",p:["Lalman could not claim the reward.","Knowledge of the offer is necessary for acceptance."]},
 {k:"compare",h:"Carlill vs Lalman",cols:["Carlill","Lalman"],rows:[
  ["Did the act?","Yes","Yes"],
  ["Knew of the offer?","Yes","No"],
  ["Result","Wins","Loses"]],tip:"Same act; the difference is KNOWLEDGE."},
 {k:"check",q:"Why did Lalman lose?",o:["He did not know of the offer","He was a servant"],a:0,
  yes:"Correct.",no:"Not quite. Being a servant was not the reason."},
 {k:"exam",h:"Use it in your exam",line:"In Lalman Shukla v Gauri Dutt, a servant who traced a missing boy without knowing of a reward could not claim it, as an offer cannot be accepted without knowledge of it.",tip:"Pair with Carlill."},
 {k:"end",h:"Remember",line:"No knowledge of the offer = no acceptance."}
]);

C("harvey","Harvey v Facey",1893,"Privy Council (from Jamaica)",[
 {k:"casehead",name:"Harvey v Facey",year:"1893 ([1893] AC 552)",court:"Privy Council (from Jamaica)",subject:"Contract — Price quotation is not an offer",p:"Three telegrams about a property called Bumper Hall Pen."},
 {k:"story",e:"📨",tag:"Scene 1 · Jamaica",h:"Two questions",lines:[
  "Harvey telegraphs Facey:",
  "'Will you sell us Bumper Hall Pen? Telegraph lowest cash price.'",
  "That is two questions: will you sell, and what is the lowest price?"]},
 {k:"story",e:"📩",tag:"Scene 2",h:"One answer",lines:[
  "Facey replies: 'Lowest price for Bumper Hall Pen £900.'",
  "Harvey telegraphs: 'We agree to buy for £900.'",
  "Facey never replies again — and does not sell."]},
 {k:"think",q:"Was Facey's '£900' an offer that Harvey accepted?",a:"No. Facey only answered the price question. He never said he was willing to sell. Harvey's last telegram was itself an offer, which Facey never accepted."},
 {k:"big",e:"⚖️",h:"The decision",p:["No contract.","Giving a price is only information, not an offer."]},
 {k:"word",w:"Quotation",say:"kwoh-TAY-shun",parts:[["quote","state a price"]],means:"Information about a price — an invitation to offer, not an offer.",hook:"Telling the price ≠ promising to sell."},
 {k:"check",q:"Facey's '£900' telegram was…",o:["Only information about price","An offer to sell"],a:0,
  yes:"Correct.",no:"Not quite. He never showed willingness to sell."},
 {k:"exam",h:"Use it in your exam",line:"In Harvey v Facey, a reply stating the lowest price for a property was held to be mere information, not an offer; the plaintiff's 'acceptance' was itself an offer, never accepted, so there was no contract.",tip:"Use it with Boots under invitation to offer."},
 {k:"end",h:"Remember",line:"Stating the price is not an offer to sell."}
]);

C("boots","Pharmaceutical Society of Great Britain v Boots",1953,"Court of Appeal, England",[
 {k:"casehead",name:"Pharmaceutical Society of Great Britain v Boots Cash Chemists",year:"1953 ([1953] 1 QB 401)",court:"Court of Appeal, England",subject:"Contract — Display is an invitation to offer",p:"Where is the contract made in a self-service shop?"},
 {k:"story",e:"💊",tag:"Scene 1 · A Boots chemist shop, England",h:"Self-service",lines:[
  "Boots lets customers pick medicines from open shelves.",
  "They take them to the cash desk to pay.",
  "A pharmacist watches over the cash desk."]},
 {k:"story",e:"📏",tag:"Scene 2",h:"The legal question",lines:[
  "The law says certain medicines must be sold under a pharmacist's supervision.",
  "The Pharmaceutical Society says: the sale happens at the shelf, where no pharmacist stands.",
  "Boots says: the sale happens at the cash desk."]},
 {k:"think",q:"Is putting goods on a shelf with a price an offer — or an invitation to offer?",a:"An invitation to offer. The customer makes the offer at the cash desk by presenting the goods, and the shop accepts there. So the sale was supervised."},
 {k:"big",e:"⚖️",h:"The decision",p:["Boots won.","Displaying goods is an invitation to offer."]},
 {k:"word",w:"Invitation to offer",say:"",parts:[["invitation","asking"],["to offer","for offers"]],means:"Asking people to make offers, not making an offer yourself.",hook:"The shelf says 'Come and offer'. You offer at the counter."},
 {k:"check",q:"In Boots, who made the offer?",o:["The customer, at the cash desk","The shop, by displaying the goods"],a:0,
  yes:"Correct.",no:"Not quite. The display was only an invitation."},
 {k:"exam",h:"Use it in your exam",line:"In Pharmaceutical Society of Great Britain v Boots Cash Chemists, the display of goods on self-service shelves was held to be an invitation to offer; the customer offers at the cash desk, where the shop accepts.",tip:"The leading case on displays of goods."},
 {k:"end",h:"Remember",line:"Shelf = invitation. Counter = offer and acceptance."}
]);

C("hydewrench","Hyde v Wrench",1840,"Rolls Court, England",[
 {k:"casehead",name:"Hyde v Wrench",year:"1840 ((1840) 3 Beav 334)",court:"Rolls Court, England",subject:"Contract — Counter-offer",p:"Once you say '£950?', the £1,000 offer is gone."},
 {k:"story",e:"🌾",tag:"Scene 1 · England",h:"A farm for sale",lines:[
  "Wrench offers to sell his farm to Hyde for £1,000.",
  "Hyde replies: 'I will pay £950.'",
  "Wrench refuses."]},
 {k:"story",e:"✍️",tag:"Scene 2",h:"Changing his mind",lines:[
  "Hyde now writes: 'All right, I will pay £1,000.'",
  "Wrench refuses to sell.",
  "Hyde sues to force the sale."]},
 {k:"think",q:"Hyde accepted the original £1,000 price in the end. Is there a contract?",a:"No. His £950 reply was a counter-offer. It rejected and killed Wrench's £1,000 offer. Later, there was nothing left to accept."},
 {k:"big",e:"⚖️",h:"The decision",p:["No contract.","A counter-offer rejects the original offer."]},
 {k:"word",w:"Counter-offer",say:"",parts:[["counter","in reply"],["offer","new proposal"]],means:"A reply that changes the terms — it rejects the old offer and makes a new one.",hook:"Change anything = the old offer dies."},
 {k:"trap",wrong:"You can go back and accept an offer after making a counter-offer.",right:"No. The counter-offer already destroyed the original offer."},
 {k:"check",q:"What did Hyde's £950 reply do?",o:["Rejected the £1,000 offer","Accepted the £1,000 offer"],a:0,
  yes:"Correct.",no:"Not quite. Changing the price is a counter-offer, not acceptance."},
 {k:"exam",h:"Use it in your exam",line:"In Hyde v Wrench, the plaintiff's counter-offer of £950 rejected the defendant's offer to sell for £1,000, so his later attempt to accept £1,000 created no contract; acceptance must be absolute and unqualified (s.7).",tip:"Use it for s.7."},
 {k:"end",h:"Remember",line:"Counter-offer kills the original offer."}
]);

/* ───── Communication and revocation ───── */
C("adamslindsell","Adams v Lindsell",1818,"King's Bench, England",[
 {k:"casehead",name:"Adams v Lindsell",year:"1818 ((1818) 1 B & Ald 681)",court:"King's Bench, England",subject:"Contract — Postal rule",p:"The letter that sealed the deal the moment it was posted."},
 {k:"story",e:"🐑",tag:"Scene 1 · England, September 1817",h:"Wool for sale",lines:[
  "Lindsell writes to Adams offering to sell wool, asking for a reply by post.",
  "Lindsell writes the wrong address. The letter arrives late."]},
 {k:"story",e:"📬",tag:"Scene 2",h:"Crossing letters",lines:[
  "Adams posts his acceptance the same evening he gets the offer.",
  "Lindsell, hearing nothing, sells the wool to someone else.",
  "Then Adams's acceptance arrives."]},
 {k:"think",q:"When was the contract made — when Adams posted, or when his letter arrived?",a:"When Adams posted his acceptance. So the contract was made before Lindsell sold the wool. Lindsell was liable."},
 {k:"big",e:"⚖️",h:"The decision",p:["Lindsell was liable.","Postal acceptance is complete when posted."]},
 {k:"word",w:"Postal rule",say:"",parts:[["postal","by post"],["rule","the law's rule"]],means:"Acceptance by post binds the proposer when the letter is posted (compare s.4).",hook:"The moment it drops into the post box."},
 {k:"check",q:"Under the postal rule, acceptance binds the proposer when…",o:["The letter is posted","The letter arrives"],a:0,
  yes:"Correct.",no:"Not quite. Against the proposer, it is complete on posting."},
 {k:"exam",h:"Use it in your exam",line:"In Adams v Lindsell, acceptance posted by the offeree was held to complete the contract when posted, so the offeror who sold the goods elsewhere before receiving it was liable — the postal rule reflected in s.4.",tip:"Use with the dates example of s.4."},
 {k:"end",h:"Remember",line:"Posted = the proposer is bound."}
]);

C("byrnevantienhoven","Byrne v Van Tienhoven",1880,"Common Pleas Division, England",[
 {k:"casehead",name:"Byrne v Van Tienhoven",year:"1880 ((1880) 5 CPD 344)",court:"Common Pleas Division, England",subject:"Contract — Revocation must be communicated",p:"A withdrawal letter that arrived too late."},
 {k:"story",e:"🚢",tag:"Scene 1 · Cardiff to New York",h:"An offer by post",lines:[
  "1 October: Van Tienhoven in Cardiff posts an offer to sell tinplates to Byrne in New York.",
  "8 October: Van Tienhoven posts a second letter withdrawing the offer."]},
 {k:"story",e:"⏳",tag:"Scene 2",h:"The race",lines:[
  "11 October: Byrne gets the offer and accepts at once by telegram.",
  "20 October: the withdrawal letter finally reaches Byrne."]},
 {k:"think",q:"The withdrawal was posted before Byrne accepted. Does it work?",a:"No. A revocation works only when it reaches the other person. It reached Byrne on the 20th — after he had accepted on the 11th. A contract was made."},
 {k:"big",e:"⚖️",h:"The decision",p:["A contract was made.","Revocation must be communicated; posting is not enough."]},
 {k:"compare",h:"Acceptance vs revocation by post",cols:["Acceptance","Revocation"],rows:[
  ["Binds the proposer when","Posted","Received"],
  ["Case","Adams v Lindsell","Byrne v Van Tienhoven"]],tip:"Acceptance: posting counts. Revocation: only arrival counts."},
 {k:"check",q:"When does a revocation of an offer take effect?",o:["When it reaches the offeree","When it is posted"],a:0,
  yes:"Correct.",no:"Not quite. Revocation must be communicated."},
 {k:"exam",h:"Use it in your exam",line:"In Byrne v Van Tienhoven, a letter withdrawing an offer reached the offeree only after he had accepted; a contract was made, as revocation takes effect only when communicated (ss.4, 5).",tip:"Contrast with Adams v Lindsell."},
 {k:"end",h:"Remember",line:"A withdrawal counts only when it arrives."}
]);

C("felthouse","Felthouse v Bindley",1862,"Court of Common Pleas, England",[
 {k:"casehead",name:"Felthouse v Bindley",year:"1862 ((1862) 11 CB (NS) 869)",court:"Court of Common Pleas, England",subject:"Contract — Silence is not acceptance",p:"'If I hear no more, the horse is mine.'"},
 {k:"story",e:"🐴",tag:"Scene 1 · England",h:"Uncle and nephew",lines:[
  "An uncle wants to buy his nephew's horse.",
  "He writes: 'If I hear no more about him, I consider the horse mine.'",
  "The nephew never replies — though privately he wants to sell."]},
 {k:"story",e:"🔨",tag:"Scene 2",h:"The auction",lines:[
  "The nephew tells the auctioneer to keep the horse out of a sale.",
  "By mistake, the auctioneer sells it.",
  "The uncle sues the auctioneer, saying the horse was already his."]},
 {k:"think",q:"Was the horse the uncle's? Was there a contract?",a:"No. The uncle could not make the nephew's silence count as acceptance. Acceptance must be communicated. No contract, so the horse wasn't the uncle's."},
 {k:"big",e:"⚖️",h:"The decision",p:["No contract.","Silence is not acceptance."]},
 {k:"trap",wrong:"If the offeror says 'silence means yes', silence is acceptance.",right:"The offeror cannot force a contract that way. Acceptance must be communicated."},
 {k:"check",q:"In Felthouse v Bindley, the nephew's silence was…",o:["Not acceptance","Acceptance"],a:0,
  yes:"Correct.",no:"Not quite. Silence is not acceptance."},
 {k:"exam",h:"Use it in your exam",line:"In Felthouse v Bindley, an uncle's statement that he would treat the horse as his if he heard no more did not create a contract; silence cannot be imposed as acceptance, which must be communicated.",tip:"Short case — use in any acceptance answer."},
 {k:"end",h:"Remember",line:"Silence is not acceptance."}
]);

C("bhagwandas","Bhagwandas Goverdhandas Kedia v Girdharilal Parshottamdas",1966,"Supreme Court of India",[
 {k:"casehead",name:"Bhagwandas Goverdhandas Kedia v Girdharilal Parshottamdas",year:"1966 (AIR 1966 SC 543)",court:"Supreme Court of India",subject:"Contract — Telephone contracts",p:"Which city's court? The one where the 'Yes' was heard."},
 {k:"story",e:"📞",tag:"Scene 1 · Ahmedabad and Khamgaon",h:"A phone call",lines:[
  "A firm in Ahmedabad phones a company in Khamgaon with an offer.",
  "The Khamgaon company accepts on the phone.",
  "The 'Yes' is spoken in Khamgaon and heard in Ahmedabad."]},
 {k:"story",e:"🏛️",tag:"Scene 2",h:"A dispute",lines:[
  "Later the deal goes wrong.",
  "A case is filed in Ahmedabad.",
  "The other side says: 'The contract was made in Khamgaon. Ahmedabad court can't hear it.'"]},
 {k:"think",q:"Where was the contract made?",a:"In Ahmedabad, where the acceptance was heard. A phone call is like talking face to face, so the postal rule does not apply."},
 {k:"big",e:"⚖️",h:"The decision",p:["The contract was made in Ahmedabad.","For instant communication, the contract is made where acceptance is received."]},
 {k:"compare",h:"Post vs phone",cols:["Post","Phone"],rows:[
  ["Rule","Postal rule","Face-to-face rule"],
  ["Made where","Acceptance is posted","Acceptance is heard"]]},
 {k:"check",q:"On the phone, a contract is made where the acceptance is…",o:["Heard","Spoken"],a:0,
  yes:"Correct.",no:"Not quite. Where it is heard by the proposer."},
 {k:"exam",h:"Use it in your exam",line:"In Bhagwandas Goverdhandas Kedia v Girdharilal Parshottamdas, the Supreme Court held that a contract by telephone is made where the acceptance is heard by the proposer, as the postal rule does not apply to instantaneous communication.",tip:"The Indian case on telephone contracts."},
 {k:"end",h:"Remember",line:"Phone deal: made where the 'Yes' is heard."}
]);

/* ───── Consideration and privity ───── */
C("chinnaya","Chinnaya v Ramayya",1882,"Madras High Court",[
 {k:"casehead",name:"Chinnaya v Ramayya",year:"1882 ((1882) ILR 4 Mad 137)",court:"Madras High Court",subject:"Contract — Consideration from a third person",p:"A mother's gift, a daughter's promise, and an aunt's money."},
 {k:"story",e:"🏡",tag:"Scene 1 · Madras Presidency",h:"A gift with a condition",lines:[
  "An old woman gifts her land to her daughter.",
  "The condition: the daughter must pay a yearly sum to the old woman's sister, Chinnaya.",
  "The daughter promises Chinnaya she will pay."]},
 {k:"story",e:"🚫",tag:"Scene 2",h:"The refusal",lines:[
  "The daughter stops paying.",
  "Chinnaya sues.",
  "The daughter says: 'Chinnaya gave me nothing. No consideration from her.'"]},
 {k:"think",q:"Chinnaya herself gave nothing. Is there consideration for the daughter's promise?",a:"Yes. In India, consideration can come from 'the promisee or any other person'. The mother's gift of land was the consideration."},
 {k:"big",e:"⚖️",h:"The decision",p:["Chinnaya won.","Consideration may move from a third person."]},
 {k:"word",w:"'Or any other person'",say:"",parts:[["s.2(d)","Indian definition"]],means:"In India, consideration can come from the promisee or anyone else.",hook:"English law: only the promisee. Indian law: anyone."},
 {k:"check",q:"Who gave the consideration in Chinnaya?",o:["The mother","Chinnaya"],a:0,
  yes:"Correct.",no:"Not quite. Chinnaya gave nothing; the mother's gift was the consideration."},
 {k:"exam",h:"Use it in your exam",line:"In Chinnaya v Ramayya, a daughter who received land from her mother on condition of paying an annuity to the mother's sister was held bound to pay, as under s.2(d) consideration may move from the promisee or any other person.",tip:"Contrast with Tweddle v Atkinson (English law)."},
 {k:"end",h:"Remember",line:"India: consideration can come from anyone."}
]);

C("ctr-durga","Durga Prasad v Baldeo",1880,"Allahabad High Court",[
 {k:"casehead",name:"Durga Prasad v Baldeo",year:"1880 ((1880) ILR 3 All 221)",court:"Allahabad High Court",subject:"Contract — At the desire of the promisor",p:"Shops built for the Collector — and a promise from a trader."},
 {k:"story",e:"🏬",tag:"Scene 1 · A market town",h:"The Collector's order",lines:[
  "On the Collector's order, the plaintiff builds shops in a market.",
  "He spends his own money on them."]},
 {k:"story",e:"🤝",tag:"Scene 2",h:"A trader's promise",lines:[
  "Later, a trader takes one of the shops.",
  "Because of the plaintiff's work, the trader promises him a commission on sales.",
  "The trader doesn't pay. The plaintiff sues."]},
 {k:"think",q:"Was building the shops consideration for the trader's promise?",a:"No. The shops were built at the Collector's desire, not the trader's. Consideration must be done at the desire of the promisor."},
 {k:"big",e:"⚖️",h:"The decision",p:["No consideration, so no contract.","The act must be at the promisor's desire."]},
 {k:"word",w:"At the desire of the promisor",say:"",parts:[["desire","request, wish"],["promisor","the one making the promise"]],means:"The act must be done because THIS promisor asked for or wanted it (s.2(d)).",hook:"Who asked? The Collector — not the trader."},
 {k:"check",q:"Why did the plaintiff lose?",o:["The work was not at the trader's desire","He built too few shops"],a:0,
  yes:"Correct.",no:"Not quite. The issue was whose desire the work was done at."},
 {k:"exam",h:"Use it in your exam",line:"In Durga Prasad v Baldeo, shops built at the Collector's order were held to be no consideration for a trader's later promise of commission, as consideration must be given at the desire of the promisor.",tip:"Use it to explain 'at the desire of the promisor' in s.2(d)."},
 {k:"end",h:"Remember",line:"Done for someone else ≠ consideration for this promisor."}
]);

C("ctr-tweddle","Tweddle v Atkinson",1861,"Queen's Bench, England",[
 {k:"casehead",name:"Tweddle v Atkinson",year:"1861 ((1861) 1 B & S 393)",court:"Queen's Bench, England",subject:"Contract — Privity",p:"Two fathers promised money to the groom. He couldn't collect."},
 {k:"story",e:"💍",tag:"Scene 1 · England",h:"A marriage agreement",lines:[
  "William Tweddle marries the daughter of William Guy.",
  "The groom's father and the bride's father agree with each other: both will pay money to the groom."]},
 {k:"story",e:"⚰️",tag:"Scene 2",h:"No payment",lines:[
  "The bride's father dies without paying.",
  "The groom sues his estate (through Atkinson, the executor)."]},
 {k:"think",q:"The money was meant for the groom. Can he sue?",a:"No. The agreement was between the two fathers. The groom was not a party to it, and gave no consideration. Only a party can sue."},
 {k:"big",e:"⚖️",h:"The decision",p:["The groom could not sue.","A stranger to the contract cannot sue on it (privity)."]},
 {k:"word",w:"Privity of contract",say:"PRIV-i-tee",parts:[["privity","a private link"]],means:"Only the parties to a contract can sue on it.",hook:"PRIVITY = PRIVATE to the parties."},
 {k:"reveal",h:"Indian exceptions",hint:"Tap",items:[
  ["Some exceptions","A beneficiary under a trust, provisions in family arrangements (e.g. marriage expenses or maintenance), acknowledgment by conduct, and assignment."]]},
 {k:"check",q:"Why couldn't the groom sue?",o:["He was not a party to the contract","The amount was too small"],a:0,
  yes:"Correct.",no:"Not quite. The issue was privity."},
 {k:"exam",h:"Use it in your exam",line:"In Tweddle v Atkinson, the groom could not sue on an agreement between his father and his father-in-law to pay him money, as he was a stranger to the contract — the doctrine of privity.",tip:"Contrast with Chinnaya v Ramayya."},
 {k:"end",h:"Remember",line:"Not a party = cannot sue (with some exceptions)."}
]);

/* ───── Capacity and consent ───── */
C("mohori","Mohori Bibee v Dharmodas Ghose",1903,"Privy Council",[
 {k:"casehead",name:"Mohori Bibee v Dharmodas Ghose",year:"1903 ((1903) 30 IA 114)",court:"Privy Council",subject:"Contract — Minor's agreement is void",p:"A minor's mortgage that never existed."},
 {k:"story",e:"🏠",tag:"Scene 1 · Calcutta",h:"A young borrower",lines:[
  "Dharmodas is still a minor.",
  "He mortgages his house to a moneylender for ₹20,000.",
  "The moneylender's agent knows he is a minor."]},
 {k:"story",e:"⚖️",tag:"Scene 2",h:"The challenge",lines:[
  "Dharmodas, through his mother, sues to cancel the mortgage.",
  "The lender's side asks: if cancelled, must he return the money?"]},
 {k:"think",q:"The mortgage is cancelled. Must the minor repay the loan?",a:"No. A minor's agreement is void from the start (void ab initio). There was never a contract, so the lender could not get the money back from the minor."},
 {k:"big",e:"⚖️",h:"The decision",p:["The mortgage was void.","The minor did not have to repay."]},
 {k:"word",w:"Void ab initio",say:"void ab in-ISH-ee-oh",parts:[["void","no effect"],["ab initio","from the beginning"]],means:"Of no effect from the very start.",hook:"Never existed — nothing to enforce, nothing to ratify."},
 {k:"word",w:"Estoppel",say:"es-TOP-ul",parts:[["estop","to stop"]],means:"A rule stopping someone from going back on what he made others believe. It does not work against a minor here — the lender knew.",hook:"The lender can't say 'He fooled me' — he knew."},
 {k:"check",q:"Did Dharmodas have to repay the money?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. A void agreement gives the lender nothing to enforce."},
 {k:"exam",h:"Use it in your exam",line:"In Mohori Bibee v Dharmodas Ghose, a mortgage by a minor to a moneylender who knew of his minority was held void ab initio; the minor was not liable to repay, as a minor is incompetent to contract (ss.10, 11).",tip:"The most important case on capacity."},
 {k:"end",h:"Remember",line:"Minor's agreement: void from the start."}
]);

C("ctr-chikham","Chikham Amiraju v Chikham Seshamma",1917,"Madras High Court",[
 {k:"casehead",name:"Chikham Amiraju v Chikham Seshamma",year:"1917 ((1917) ILR 41 Mad 33)",court:"Madras High Court",subject:"Contract — Threat of suicide is coercion",p:"'Sign, or I will kill myself.'"},
 {k:"story",e:"📝",tag:"Scene 1 · Madras Presidency",h:"A family dispute",lines:[
  "A man wants his wife and son to sign a release deed.",
  "The deed would make them give up their claim to some property."]},
 {k:"story",e:"⚠️",tag:"Scene 2",h:"The threat",lines:[
  "He threatens: 'If you don't sign, I will kill myself.'",
  "Frightened, they sign.",
  "Later, they challenge the deed."]},
 {k:"think",q:"He didn't threaten them — he threatened himself. Is that coercion?",a:"Yes. Attempting suicide was an offence under the penal law. Threatening an act forbidden by the penal law to get consent is coercion (s.15). The deed was voidable."},
 {k:"big",e:"⚖️",h:"The decision",p:["Threat of suicide is coercion.","The release deed was voidable."]},
 {k:"word",w:"Coercion",say:"koh-ER-shun",parts:[["coercere","to force"]],means:"Getting consent by committing or threatening an act forbidden by the penal law, or by unlawfully detaining property (s.15).",hook:"Force — even against oneself."},
 {k:"check",q:"Was the threat of suicide coercion?",o:["Yes","No"],a:0,
  yes:"Correct.",no:"Not quite. The court held it was coercion."},
 {k:"exam",h:"Use it in your exam",line:"In Chikham Amiraju v Chikham Seshamma, a release deed obtained by a husband's threat to commit suicide was held to be obtained by coercion under s.15, and so voidable.",tip:"The standard example of coercion."},
 {k:"end",h:"Remember",line:"'Sign or I'll kill myself' = coercion."}
]);

C("ctr-derry","Derry v Peek",1889,"House of Lords",[
 {k:"casehead",name:"Derry v Peek",year:"1889 ((1889) 14 App Cas 337)",court:"House of Lords",subject:"Contract — Fraud needs dishonesty",p:"A false statement — but an honest one."},
 {k:"story",e:"🚋",tag:"Scene 1 · Plymouth, England",h:"A tramway company",lines:[
  "A tramway company issues a prospectus to sell shares.",
  "It says the company has the right to use steam power.",
  "In fact, it needs government approval for steam."]},
 {k:"story",e:"📉",tag:"Scene 2",h:"Approval refused",lines:[
  "The directors honestly believed approval would be a formality.",
  "It is refused. The company fails.",
  "Peek, who bought shares, sues the directors for fraud."]},
 {k:"think",q:"The statement was false. Were the directors guilty of fraud?",a:"No. Fraud needs a false statement made knowingly, or without belief in its truth, or recklessly. The directors honestly believed it. Not fraud."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not fraud.","An honest belief, even if careless, is not fraud."]},
 {k:"compare",h:"Fraud vs misrepresentation",cols:["Fraud (s.17)","Misrepresentation (s.18)"],rows:[
  ["State of mind","Knows it's false, or reckless","Honestly believes it"],
  ["Derry v Peek","Not this","Closer to this"]]},
 {k:"check",q:"Why wasn't it fraud?",o:["The directors honestly believed it","The statement was true"],a:0,
  yes:"Correct.",no:"Not quite. The statement was false — but honestly believed."},
 {k:"exam",h:"Use it in your exam",line:"In Derry v Peek, directors who honestly believed a false statement in a prospectus were held not liable for fraud, as fraud requires a false statement made knowingly, without belief in its truth, or recklessly.",tip:"Use it to separate fraud from misrepresentation."},
 {k:"end",h:"Remember",line:"Honest but wrong = not fraud."}
]);

/* ───── Discharge and damages ───── */
C("taylor","Taylor v Caldwell",1863,"Court of Queen's Bench, England",[
 {k:"casehead",name:"Taylor v Caldwell",year:"1863 ((1863) 3 B & S 826)",court:"Court of Queen's Bench, England",subject:"Contract — Frustration",p:"The music hall that burned down before the show."},
 {k:"story",e:"🎵",tag:"Scene 1 · London",h:"A booking",lines:[
  "Taylor hires a music hall from Caldwell for four concerts.",
  "He plans the shows and advertises them."]},
 {k:"story",e:"🔥",tag:"Scene 2",h:"Fire",lines:[
  "Before the first concert, the hall burns down.",
  "Nobody is at fault.",
  "Taylor sues Caldwell for his losses."]},
 {k:"think",q:"Caldwell couldn't provide the hall. Must he pay?",a:"No. The contract depended on the hall existing. Its destruction, without anyone's fault, made performance impossible. Both were excused."},
 {k:"big",e:"⚖️",h:"The decision",p:["Neither side liable.","Destruction of the subject matter discharges the contract."]},
 {k:"word",w:"Frustration",say:"frus-TRAY-shun",parts:[["frustrate","defeat"]],means:"Later impossibility, through no one's fault, ends the contract (s.56).",hook:"The hall is gone; so is the contract."},
 {k:"check",q:"Why were both excused?",o:["The hall's destruction made performance impossible","Taylor cancelled"],a:0,
  yes:"Correct.",no:"Not quite. Nobody cancelled — the fire did."},
 {k:"exam",h:"Use it in your exam",line:"In Taylor v Caldwell, a music hall hired for concerts was destroyed by fire before the first concert without fault of either party; the contract was discharged by supervening impossibility (frustration; cf. s.56).",tip:"Contrast with Satyabrata Ghose."},
 {k:"end",h:"Remember",line:"Subject matter destroyed = contract frustrated."}
]);

C("satyabrata","Satyabrata Ghose v Mugneeram Bangur & Co",1954,"Supreme Court of India",[
 {k:"casehead",name:"Satyabrata Ghose v Mugneeram Bangur & Co",year:"1954 (AIR 1954 SC 44)",court:"Supreme Court of India",subject:"Contract — Frustration under s.56",p:"The war took the land for a while. Was the deal dead?"},
 {k:"story",e:"🏗️",tag:"Scene 1 · Calcutta, early 1940s",h:"A housing scheme",lines:[
  "A company agrees to develop land into plots, make roads and drains, and sell plots.",
  "Buyers pay advance money."]},
 {k:"story",e:"🪖",tag:"Scene 2 · World War II",h:"Requisitioned",lines:[
  "The Government takes over part of the land for military use.",
  "Work is delayed.",
  "The company says: 'The contract is frustrated.'"]},
 {k:"think",q:"The work became much harder and delayed. Is the contract frustrated?",a:"No. 'Impossible' in s.56 means impracticable or useless for its purpose, not just harder or delayed. The work could be done after the requisition ended."},
 {k:"big",e:"⚖️",h:"The decision",p:["Not frustrated.","In India, frustration is decided under s.56."]},
 {k:"compare",h:"Taylor vs Satyabrata",cols:["Taylor v Caldwell","Satyabrata Ghose"],rows:[
  ["Problem","Hall destroyed","Land taken temporarily"],
  ["Purpose defeated?","Yes","No"],
  ["Frustrated?","Yes","No"]]},
 {k:"check",q:"Does delay or difficulty frustrate a contract?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. Only real impossibility does."},
 {k:"exam",h:"Use it in your exam",line:"In Satyabrata Ghose v Mugneeram Bangur & Co, the temporary wartime requisition of land did not frustrate a contract to develop and sell plots; 'impossible' in s.56 means impracticable or useless for its object, and the doctrine is to be applied under s.56 in India.",tip:"The leading Indian case on frustration."},
 {k:"end",h:"Remember",line:"Harder or delayed is not impossible."}
]);

C("ctr-hochster","Hochster v De la Tour",1853,"Queen's Bench, England",[
 {k:"casehead",name:"Hochster v De la Tour",year:"1853 ((1853) 2 E & B 678)",court:"Queen's Bench, England",subject:"Contract — Anticipatory breach",p:"Fired before the job even started."},
 {k:"story",e:"🧳",tag:"Scene 1 · April 1852",h:"A travel job",lines:[
  "De la Tour hires Hochster as a courier for a European tour.",
  "The job is to start on 1 June."]},
 {k:"story",e:"✉️",tag:"Scene 2 · May 1852",h:"'I won't need you'",lines:[
  "In May, De la Tour writes: 'I no longer need you.'",
  "Hochster sues at once — before 1 June."]},
 {k:"think",q:"The date for the job hasn't come yet. Can Hochster sue now?",a:"Yes. When a party clearly refuses before the date of performance, the other party can sue at once. He need not wait for the date."},
 {k:"big",e:"⚖️",h:"The decision",p:["Hochster could sue at once.","This is anticipatory breach."]},
 {k:"word",w:"Anticipatory breach",say:"an-TIS-i-pa-tor-ee",parts:[["anticipate","before the time"],["breach","breaking"]],means:"Refusing to perform before the date of performance (s.39).",hook:"Breaking the promise in advance."},
 {k:"check",q:"Must the innocent party wait for the due date to sue?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. He may sue at once."},
 {k:"exam",h:"Use it in your exam",line:"In Hochster v De la Tour, an employer who told a courier before the agreed start date that his services would not be needed committed an anticipatory breach, and the courier could sue at once (cf. s.39).",tip:"Use it in the discharge by breach answer."},
 {k:"end",h:"Remember",line:"Refused in advance = sue now."}
]);

C("hadley","Hadley v Baxendale",1854,"Court of Exchequer, England",[
 {k:"casehead",name:"Hadley v Baxendale",year:"1854 ((1854) 9 Exch 341)",court:"Court of Exchequer, England",subject:"Contract — Remoteness of damage",p:"A broken crankshaft and lost profits."},
 {k:"story",e:"⚙️",tag:"Scene 1 · A mill in Gloucester",h:"The broken part",lines:[
  "A mill's crankshaft breaks.",
  "The owners give it to a carrier to take to the maker, to copy it.",
  "They do not tell the carrier the mill will stay shut without it."]},
 {k:"story",e:"🐌",tag:"Scene 2",h:"The delay",lines:[
  "The carrier is late delivering it.",
  "The mill stays shut longer.",
  "The owners claim their lost profits from the carrier."]},
 {k:"think",q:"Should the carrier pay for the mill's lost profits?",a:"No. The carrier didn't know the mill would stop. The lost profits neither arose naturally from the delay nor were in both parties' minds. Too remote."},
 {k:"big",e:"⚖️",h:"The decision",p:["Lost profits not payable.","Only natural or contemplated loss is recoverable."]},
 {k:"reveal",h:"The two-part rule",hint:"Tap each",items:[
  ["1. Natural loss","Loss arising in the usual course of things from the breach."],
  ["2. Contemplated loss","Loss both parties knew was likely when they made the contract."]]},
 {k:"check",q:"Why were lost profits refused?",o:["The carrier didn't know the mill would stop","The carrier was not late"],a:0,
  yes:"Correct.",no:"Not quite. He was late; the loss was just too remote."},
 {k:"exam",h:"Use it in your exam",line:"In Hadley v Baxendale, a carrier who delayed delivering a broken crankshaft was not liable for the mill's lost profits, as damages are recoverable only for loss arising naturally from the breach or contemplated by both parties — reflected in s.73.",tip:"The basis of s.73."},
 {k:"end",h:"Remember",line:"Pay only natural or known loss."}
]);

C("fatehchand","Fateh Chand v Balkishan Das",1963,"Supreme Court of India",[
 {k:"casehead",name:"Fateh Chand v Balkishan Das",year:"1963 (AIR 1963 SC 1405)",court:"Supreme Court of India",subject:"Contract — Section 74",p:"₹25,000 paid; the seller kept all of it. Fair?"},
 {k:"story",e:"🏠",tag:"Scene 1 · Delhi",h:"A property deal",lines:[
  "A buyer agrees to buy a property.",
  "He pays ₹1,000 as earnest money and ₹24,000 more towards the price."]},
 {k:"story",e:"🚫",tag:"Scene 2",h:"The deal fails",lines:[
  "The buyer fails to complete the sale.",
  "The seller keeps the whole ₹25,000."]},
 {k:"think",q:"Can the seller keep all ₹25,000?",a:"No. Only the ₹1,000 earnest money could be kept. For the rest, the seller could get only reasonable compensation for proven loss, under s.74."},
 {k:"big",e:"⚖️",h:"The decision",p:["Earnest money (₹1,000) forfeited.","Rest: only reasonable compensation (s.74)."]},
 {k:"word",w:"Earnest money",say:"ER-nist",parts:[["earnest","serious"]],means:"A small advance paid to show you are serious; it can be forfeited if you back out.",hook:"Proof you mean business."},
 {k:"compare",h:"What could the seller keep?",cols:["Amount","Result"],rows:[
  ["₹1,000 earnest money","Kept"],
  ["₹24,000 towards price","Only reasonable compensation for proven loss"]]},
 {k:"check",q:"Under s.74, the sum named for breach is…",o:["An upper limit","Always payable in full"],a:0,
  yes:"Correct.",no:"Not quite. Only reasonable compensation up to it."},
 {k:"exam",h:"Use it in your exam",line:"In Fateh Chand v Balkishan Das, the Supreme Court held that only the earnest money could be forfeited; for the balance, s.74 allows only reasonable compensation up to the stipulated amount, and Indian law does not distinguish between penalty and liquidated damages.",tip:"Main case on s.74."},
 {k:"end",h:"Remember",line:"Named sum = ceiling; court gives what is reasonable."}
]);

C("bkmondal","State of West Bengal v B.K. Mondal & Sons",1961,"Supreme Court of India",[
 {k:"casehead",name:"State of West Bengal v B.K. Mondal & Sons",year:"1961 (AIR 1962 SC 779)",court:"Supreme Court of India",subject:"Contract — Quasi-contract, Section 70",p:"No valid contract. Must the government still pay?"},
 {k:"story",e:"🏗️",tag:"Scene 1 · Bengal, April 1944",h:"The officers ask for work",lines:[
  "B.K. Mondal & Sons is a building firm.",
  "Government supply officers ask it to build storage sheds, a road and some rooms.",
  "The firm builds everything."]},
 {k:"story",e:"📦",tag:"Scene 2",h:"The government uses it",lines:[
  "The government accepts the sheds and uses them.",
  "The firm sends its bills.",
  "The bills are not paid."]},
 {k:"story",e:"📜",tag:"Scene 3",h:"The government's excuse",lines:[
  "A government contract had to be made in a special written form, by an authorised officer.",
  "These officers were not authorised.",
  "So the government says: no valid contract, no payment."]},
 {k:"think",q:"There is no valid contract. Should the firm still be paid?",a:"Yes. The firm did lawful work, not as a gift, and the government accepted and used it. Section 70 makes it pay. This is a quasi-contract."},
 {k:"big",e:"⚖️",h:"The decision",p:["The government had to pay.","Not because of a contract, but because of Section 70."]},
 {k:"reveal",h:"Three conditions of Section 70",hint:"Tap each",items:[
  ["1. Lawful act","A person lawfully does something for another, or delivers something to them."],
  ["2. Not a gift","The person did not mean to do it for free."],
  ["3. Benefit enjoyed","The other person accepts it and enjoys the benefit."]]},
 {k:"check",q:"Why did the government have to pay?",o:["It accepted and used work that was not a gift","There was a valid written contract"],a:0,
  yes:"Correct. That is Section 70.",no:"Not quite. There was no valid contract. It paid because it enjoyed the benefit."},
 {k:"exam",h:"Use it in your exam",line:"In State of West Bengal v B.K. Mondal & Sons, a firm built sheds at the request of unauthorised officers. There was no valid contract, but the State had accepted and used the work, so it had to pay compensation under s.70 of the Indian Contract Act.",tip:"Main case on s.70."},
 {k:"end",h:"Remember",line:"You used the shed, so you pay for the shed."}
]);

C("lumleywagner","Lumley v Wagner",1852,"Court of Chancery, England",[
 {k:"casehead",name:"Lumley v Wagner",year:"1852 ((1852) 1 De GM & G 604)",court:"Court of Chancery, England",subject:"Specific relief — Injunction, negative promise",p:"The singer who was stopped."},
 {k:"story",e:"🎭",tag:"Scene 1 · London, 1852",h:"The singer's promise",lines:[
  "Johanna Wagner is a famous opera singer.",
  "She agrees to sing at Lumley's theatre for three months.",
  "She also promises not to sing anywhere else in that time."]},
 {k:"story",e:"💰",tag:"Scene 2",h:"A better offer",lines:[
  "Gye, who runs a rival theatre, offers her more money.",
  "She agrees to sing for him instead.",
  "Lumley goes to court."]},
 {k:"think",q:"Can the court force her to sing for Lumley? Can it stop her singing for Gye?",a:"It cannot force her to sing, because singing is personal work. But it can stop her from singing for Gye, because she promised not to sing elsewhere."},
 {k:"big",e:"⚖️",h:"The decision",p:["Injunction granted.","She could not sing at the rival theatre during that time."]},
 {k:"compare",h:"Two promises, two answers",cols:["Her promise","What the court did"],rows:[
  ["I will sing for Lumley","Could not force it"],
  ["I will not sing elsewhere","Enforced it by injunction"]]},
 {k:"check",q:"What did the court order?",o:["Do not sing at the rival theatre","Sing at Lumley's theatre"],a:0,
  yes:"Correct. An injunction to keep the negative promise.",no:"Not quite. A court cannot force a person to sing. It only stopped her singing elsewhere."},
 {k:"exam",h:"Use it in your exam",line:"In Lumley v Wagner, a singer promised to sing only at the plaintiff's theatre. The court could not compel her to sing, but granted an injunction to stop her singing elsewhere. Section 42 of the Specific Relief Act, 1963 follows this rule on negative promises.",tip:"Do not mix it with Lumley v Gye: there Lumley sued the rival manager in tort."},
 {k:"end",h:"Remember",line:"The court can't make you sing, but it can stop you singing elsewhere."}
]);
})(window);
