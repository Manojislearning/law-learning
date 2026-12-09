/* Lesson Scroll v91 — Contract Path (Indian Contract Act, 1872), 8 lessons, long beginner versions.
   Same method as the Torts, BNS and Constitution scrolls: story first, hard words one by one, side-by-side
   comparisons, one-at-a-time sorting, case cards, exam line. Built from the checked notes in
   contract-path-data.js and the Case Book. Not legal advice. */
(function(root){
"use strict";
var S=root.LESSON_SCROLLS=root.LESSON_SCROLLS||{};
Object.assign(S,{

/* ═════════════ PART 1 — MAKING A CONTRACT ═════════════ */
k1l1:{title:"Offer and acceptance",cards:[
 {k:"big",e:"🤝",h:"How is a contract made?",p:["You make contracts every day: buying tea, booking a bus seat, hiring an auto.","Today: the first two building blocks — offer and acceptance."]},
 {k:"story",e:"🏍️",tag:"Malleshwaram, Bengaluru",h:"Ravi sells his bike",lines:[
  "Ravi says to Suresh: 'I will sell you my bike for ₹40,000.'",
  "Suresh says: 'Yes, I accept.'",
  "They shake hands. Next week, Ravi refuses to give the bike.",
  "Can Suresh go to court? Only if there was a contract. Let us see."]},
 {k:"chapter",n:"Part 1",h:"The basic words",p:"The Contract Act gives each step a name."},
 {k:"word",w:"Proposal (offer)",say:"pro-POH-zul",parts:[["propose","put forward"]],means:"Showing willingness to do or not do something, to get the other person's agreement (s.2(a)).",ex:"Ravi: 'I will sell you my bike for ₹40,000.'",hook:"Offer = 'Here is what I'm ready to do. Will you agree?'"},
 {k:"word",w:"Acceptance",say:"ak-SEP-tunce",parts:[["accept","say yes"]],means:"Agreeing to the proposal (s.2(b)). Once accepted, the proposal becomes a promise.",hook:"Suresh's 'Yes' turns the offer into a promise."},
 {k:"reveal",h:"Two people, two names",hint:"Tap each",items:[
  ["Promisor (PROM-is-or)","The person who makes the proposal — Ravi."],
  ["Promisee (prom-is-EE)","The person who accepts it — Suresh."]]},
 {k:"word",w:"Agreement",say:"",parts:[["proposal","offer"],["acceptance","yes"]],means:"Every promise, or set of promises, forming consideration for each other (s.2(e)). Simply: offer + acceptance.",hook:"OFFER + ACCEPTANCE = AGREEMENT."},
 {k:"word",w:"Contract",say:"KON-trakt",parts:[["agreement","offer + acceptance"],["enforceable by law","court will act"]],means:"An agreement that the law will enforce (s.2(h)).",hook:"AGREEMENT + ENFORCEABLE = CONTRACT."},
 {k:"compare",h:"Agreement vs contract",cols:["Agreement","Contract"],rows:[
  ["Made of","Offer + acceptance","Agreement + enforceable by law"],
  ["Example","'Come to dinner tonight' — 'Yes'","Ravi's bike sale for ₹40,000"],
  ["Court will enforce?","Not always","Yes"]],tip:"All contracts are agreements. Not all agreements are contracts."},
 {k:"chapter",n:"Part 2",h:"Kinds of offer"},
 {k:"compare",h:"Specific vs general offer",cols:["Specific offer","General offer"],rows:[
  ["Made to","One person","The whole world"],
  ["Accepted by","That person only","Anyone who does the act"],
  ["Example","Ravi to Suresh","A reward for finding a lost dog"]]},
 {k:"casecard",id:"carlill",line:"A company advertised £100 for anyone who used its smoke ball and still caught flu. Mrs Carlill did."},
 {k:"casecard",id:"lalman",line:"A servant found a missing boy, not knowing a reward had been announced. Could he claim it?"},
 {k:"chapter",n:"Part 3",h:"Not every ad is an offer"},
 {k:"word",w:"Invitation to offer",say:"",parts:[["invitation","asking others"],["to offer","to make an offer"]],means:"Asking people to make offers — not an offer itself. Price lists, shop displays, most ads, menus.",hook:"The shop says 'Come and offer'. YOU make the offer at the counter."},
 {k:"casecard",id:"boots",line:"In a self-service chemist shop, where exactly is the contract made — at the shelf or at the cash desk?"},
 {k:"casecard",id:"harvey",line:"'Lowest price £900.' Was this an offer to sell — or just an answer about price?"},
 {k:"chapter",n:"Part 4",h:"Acceptance must be exact"},
 {k:"word",w:"Counter-offer",say:"",parts:[["counter","against, in reply"],["offer","a new offer"]],means:"A reply that changes the terms. It rejects the original offer and becomes a new offer.",hook:"Change anything = say NO to the old offer."},
 {k:"casecard",id:"hydewrench",line:"Offered a farm for £1,000, Hyde said '£950?'. Refused, he then said 'OK, £1,000'. Was there a contract?"},
 {k:"bucket",h:"Offer or invitation?",bins:["Offer","Invitation to offer"],items:[
  ["A restaurant menu with prices.",1,"The customer offers by ordering."],
  ["'₹5,000 reward to whoever finds my dog.'",0,"A general offer, accepted by finding the dog."],
  ["A shirt in a shop window priced ₹999.",1,"Display = invitation (Boots)."],
  ["'I will sell you my bike for ₹40,000.'",0,"A clear offer to Suresh."]]},
 {k:"check",q:"Ravi offers his bike for ₹40,000. Suresh replies, 'I'll take it for ₹35,000.' This is…",o:["A counter-offer","Acceptance"],a:0,
  yes:"Correct. It rejects Ravi's offer.",no:"Not quite. Acceptance must be absolute (s.7). Changing the price is a counter-offer."},
 {k:"exam",h:"Write this in your exam",line:"A proposal, when accepted, becomes a promise; promises forming consideration for each other are an agreement (s.2(e)); an agreement enforceable by law is a contract (s.2(h)). A general offer is accepted by performing it (Carlill), but only with knowledge of it (Lalman Shukla). Displays and quotations are invitations to offer (Boots; Harvey v Facey). A counter-offer rejects the offer (s.7; Hyde v Wrench).",tip:"Start with the formula."},
 {k:"end",h:"In one line",line:"Offer + exact acceptance = agreement; + enforceable by law = contract."}
]},

k1l2:{title:"Communication and revocation",cards:[
 {k:"big",e:"📮",h:"When does a 'Yes' count?",p:["Face to face, it's easy. By post or email, the 'Yes' takes time to travel.","Today: when communication is complete, and when you can take back an offer."]},
 {k:"word",w:"Communication",say:"ko-myoo-ni-KAY-shun",parts:[["communicate","make known"]],means:"Making the offer, acceptance or revocation known to the other person.",hook:"An offer or acceptance hidden in your pocket does nothing. It must REACH the other side."},
 {k:"word",w:"Revocation",say:"rev-oh-KAY-shun",parts:[["re","back"],["vocare","to call"]],means:"Taking back (cancelling) an offer or acceptance.",hook:"RE-VOKE = call it BACK."},
 {k:"chapter",n:"Part 1",h:"Section 4: three timings",p:"The trickiest section in Unit I. We'll go slowly with one story."},
 {k:"story",e:"✉️",tag:"Mysuru to Hubballi, by post",h:"The letters",lines:[
  "1st: Ravi in Mysuru posts an offer to Suresh in Hubballi.",
  "3rd: The offer reaches Suresh.",
  "10th: Suresh posts his acceptance.",
  "12th: The acceptance reaches Ravi."]},
 {k:"compare",h:"When is each step complete? (s.4)",cols:["Step","Complete when…"],rows:[
  ["Offer","It reaches Suresh — the 3rd"],
  ["Acceptance against Ravi (proposer)","Suresh posts it — the 10th"],
  ["Acceptance against Suresh (acceptor)","It reaches Ravi — the 12th"]],tip:"Proposer is bound when the letter is POSTED. Acceptor is bound when it ARRIVES."},
 {k:"casecard",id:"adamslindsell",line:"An offer of wool arrived late. The buyer posted acceptance the same evening — but the seller had already sold the wool."},
 {k:"chapter",n:"Part 2",h:"Taking back (s.5)"},
 {k:"compare",h:"Last moment to revoke",cols:["Who revokes","Last moment (Ravi–Suresh story)"],rows:[
  ["Ravi takes back his offer","Before Suresh posts — before the 10th"],
  ["Suresh takes back his acceptance","Before it reaches Ravi — before the 12th"]],tip:"Each side can withdraw till the moment the OTHER side becomes bound."},
 {k:"think",q:"Ravi posts a letter on the 9th cancelling his offer. It reaches Suresh on the 13th. Suresh had posted his acceptance on the 10th. Is there a contract?",a:"Yes. A revocation works only when it reaches the other person (13th). By then the acceptance was complete against Ravi (posted on the 10th). Too late to revoke."},
 {k:"casecard",id:"byrnevantienhoven",line:"A seller posted a letter withdrawing his offer. Before it arrived, the buyer had accepted by telegram."},
 {k:"chapter",n:"Part 3",h:"Silence and the telephone"},
 {k:"casecard",id:"felthouse",line:"'If I hear no more, I consider the horse mine.' The nephew stayed silent. Was there a contract?"},
 {k:"trap",wrong:"If I tell you 'your silence means yes', your silence is acceptance.",right:"Silence is not acceptance. The offeror cannot force a contract by saying so (Felthouse v Bindley)."},
 {k:"casecard",id:"bhagwandas",line:"An offer by telephone from Ahmedabad, accepted on the phone in Khamgaon. Which city's court could hear the case?"},
 {k:"compare",h:"Post vs phone",cols:["Post or courier","Phone, video call"],rows:[
  ["Rule","Postal rule (s.4)","Like face to face"],
  ["Contract made where","Acceptance is posted","Acceptance is heard"],
  ["Case","Adams v Lindsell","Bhagwandas (1966)"]]},
 {k:"bucket",h:"Too late or in time?",bins:["In time","Too late"],items:[
  ["Ravi revokes his offer before Suresh posts his acceptance.",0,"Before acceptance is complete against Ravi."],
  ["Ravi revokes after Suresh has posted his acceptance.",1,"Acceptance already complete against Ravi."],
  ["Suresh withdraws his acceptance by phone before his letter reaches Ravi.",0,"Before it is complete against Suresh."]]},
 {k:"check",q:"Is silence acceptance?",o:["No","Yes, if the offeror says so"],a:0,
  yes:"Correct.",no:"Not quite. Felthouse v Bindley: silence is not acceptance."},
 {k:"exam",h:"Write this in your exam",line:"Under s.4, acceptance is complete against the proposer when posted, and against the acceptor when it reaches the proposer (Adams v Lindsell). A proposal may be revoked before acceptance is complete against the proposer (s.5), but revocation works only when communicated (Byrne v Van Tienhoven). Silence is not acceptance (Felthouse v Bindley). By telephone, the contract is made where acceptance is heard (Bhagwandas).",tip:"Add the dates example."},
 {k:"end",h:"In one line",line:"Posted = done for proposer; arrived = done for acceptor; silence = nothing."}
]},

k1l3:{title:"Consideration and privity",cards:[
 {k:"big",e:"🔁",h:"Something for something",p:["A promise with nothing in return is usually not enforced.","Today: consideration, its exceptions, and who can sue."]},
 {k:"word",w:"Consideration",say:"kon-sid-er-AY-shun",parts:[["consideration","in law: the price of a promise"]],means:"Something done, not done, or promised, at the desire of the promisor (s.2(d)).",ex:"Kavya pays ₹600 for 10 kg rice. The ₹600 and the rice are each other's consideration.",hook:"Consideration = the PRICE of a promise."},
 {k:"word",w:"Quid pro quo",say:"kwid proh KWOH",parts:[["quid","something"],["pro","for"],["quo","something"]],means:"Something for something — the idea behind consideration.",hook:"You give, I give."},
 {k:"reveal",h:"Three forms",hint:"Tap each",items:[
  ["Doing something","Painting your house."],
  ["Not doing something (abstinence)","Not opening a rival shop."],
  ["Promising","Promising to pay ₹600 next week."]]},
 {k:"chapter",n:"Part 1",h:"Two special Indian rules"},
 {k:"compare",h:"India vs England",cols:["India (s.2(d))","England"],rows:[
  ["Who can give consideration?","Promisee OR any other person","Only the promisee"],
  ["Case","Chinnaya v Ramayya","Tweddle v Atkinson"]],tip:"India: 'any other person' — wider."},
 {k:"casecard",id:"chinnaya",line:"An old woman gifted land to her daughter, who promised to pay a yearly sum to the old woman's sister. Then she refused."},
 {k:"big",e:"🎯",h:"Rule 2: 'at the desire of the promisor'",p:["The act must be done because THIS promisor wanted it.","Done for someone else? Not consideration for this promisor."]},
 {k:"casecard",id:"ctr-durga",line:"Shops were built on the Collector's order. Later a trader promised a commission. Was there consideration?"},
 {k:"chapter",n:"Part 2",h:"No consideration, no contract — except…"},
 {k:"reveal",h:"Three exceptions (s.25)",hint:"Tap each",items:[
  ["Natural love and affection","A written, registered promise between near relatives, out of natural love."],
  ["Past voluntary service","A promise to pay someone who already did something for you voluntarily."],
  ["Time-barred debt","A written, signed promise to pay a debt too old to sue for."]]},
 {k:"story",e:"🏠",h:"Exception 1 in a story",lines:[
  "Lakshmi, out of love, promises her brother ₹2 lakh. Nothing in return.",
  "If she only says it — no contract.",
  "If she writes it, signs it and registers it — enforceable (s.25(1))."]},
 {k:"chapter",n:"Part 3",h:"Privity: who can sue?"},
 {k:"word",w:"Privity of contract",say:"PRIV-i-tee",parts:[["privity","a private link between parties"]],means:"Only a party to a contract can sue on it — a stranger cannot.",hook:"PRIVITY = PRIVATE to the parties."},
 {k:"casecard",id:"ctr-tweddle",line:"Two fathers agreed to pay money to the groom. One died without paying. Could the groom sue?"},
 {k:"trap",wrong:"Privity and 'consideration from a third person' are the same rule.",right:"Different. India allows consideration from a stranger (Chinnaya). But generally only a party can SUE (privity), with exceptions like trusts and family arrangements."},
 {k:"bucket",h:"Consideration?",bins:["Valid consideration","No consideration"],items:[
  ["Ravi agrees not to open a rival shop if Suresh pays ₹50,000.",0,"Not doing something (abstinence) is consideration."],
  ["Work done on a Collector's order; later a trader promises commission.",1,"Not at this promisor's desire (Durga Prasad)."],
  ["A mother's gift to her daughter supports the daughter's promise to the mother's sister.",0,"From 'any other person' (Chinnaya)."]]},
 {k:"check",q:"In India, can consideration come from a third person?",o:["Yes","No"],a:0,
  yes:"Correct — 'the promisee or any other person'.",no:"Not quite. Section 2(d) says 'or any other person'."},
 {k:"exam",h:"Write this in your exam",line:"Consideration is an act, abstinence or promise done at the desire of the promisor by the promisee or any other person (s.2(d); Chinnaya v Ramayya; Durga Prasad v Baldeo). Without it an agreement is void, except under s.25. Generally only a party can sue (Tweddle v Atkinson).",tip:"Draw the India vs England table."},
 {k:"end",h:"In one line",line:"Something in return, at the promisor's desire; only parties can sue."}
]},

/* ═════════════ PART 2 — VALID CONTRACTS ═════════════ */
k2l1:{title:"Capacity",cards:[
 {k:"big",e:"🧑‍⚖️",h:"Who can make a contract?",p:["Not everyone. The law protects people who cannot fully understand a deal.","Today: minors, sound mind, and the famous Mohori Bibee case."]},
 {k:"word",w:"Capacity",say:"ka-PAS-i-tee",parts:[["capable","able"]],means:"Legal ability to make a contract.",hook:"CAPACITY = CAPABLE in law."},
 {k:"reveal",h:"Three conditions (s.11)",hint:"Tap each",items:[
  ["Major","Has reached 18 years."],
  ["Sound mind","Can understand the contract (s.12)."],
  ["Not disqualified by law","E.g. some alien enemies, insolvents."]]},
 {k:"chapter",n:"Part 1",h:"Minors"},
 {k:"word",w:"Minor",say:"MY-nor",parts:[["minor","smaller, younger"]],means:"A person under 18.",hook:"MINOR = not yet MAJOR."},
 {k:"word",w:"Void ab initio",say:"void ab in-ISH-ee-oh",parts:[["void","nothing, no effect"],["ab initio","from the beginning"]],means:"Of no effect from the very start — as if it never existed.",hook:"Not 'cancelled later' — NEVER existed."},
 {k:"casecard",id:"mohori",line:"A minor mortgaged his house to a moneylender who knew he was a minor. Did he have to repay?"},
 {k:"word",w:"Ratify",say:"RAT-i-fy",parts:[["ratify","confirm later"]],means:"To confirm an earlier act and make it valid.",hook:"You can't confirm NOTHING. A void agreement cannot be ratified."},
 {k:"trap",wrong:"When a minor turns 18, he can confirm his old agreement and make it valid.",right:"No. A minor's agreement is void ab initio, so there is nothing to ratify. He must make a fresh contract."},
 {k:"chapter",n:"Part 2",h:"Necessaries"},
 {k:"word",w:"Necessaries",say:"NES-uh-ser-eez",parts:[["necessary","needed"]],means:"Things suited to a person's condition in life: food, clothes, education, medical care (s.68).",hook:"Needed for life — not luxuries."},
 {k:"compare",h:"Who pays for a minor's necessaries?",cols:["Point","Answer"],rows:[
  ["Is the minor personally liable?","No"],
  ["Is his property liable?","Yes — the supplier is paid from it (s.68)"],
  ["Example","A college fee paid by a well-wisher"]]},
 {k:"chapter",n:"Part 3",h:"Sound mind (s.12)"},
 {k:"word",w:"Sound mind",say:"",parts:[["sound","healthy, steady"],["mind","thinking"]],means:"Able to understand the contract and judge its effect on his own interests, at the time of making it.",ex:"A person usually of unsound mind may contract when of sound mind, and the reverse.",hook:"The TEST is at that moment."},
 {k:"bucket",h:"Valid or void?",bins:["Valid","Void"],items:[
  ["A 16-year-old takes a loan and mortgages his house.",1,"Minor's agreement: void ab initio."],
  ["A 25-year-old of sound mind buys a bike.",0,"Major, sound mind, not disqualified."],
  ["A man, very drunk, can't understand a deal he signs.",1,"Not of sound mind at that time."]]},
 {k:"check",q:"Can a minor ratify his agreement on becoming a major?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. A void agreement cannot be ratified."},
 {k:"exam",h:"Write this in your exam",line:"Under s.11, a person competent to contract is a major, of sound mind and not disqualified by law. A minor's agreement is void ab initio and cannot be ratified (Mohori Bibee v Dharmodas Ghose); his estate is liable for necessaries (s.68). Sound mind is defined in s.12.",tip:"Mohori Bibee is a must in every capacity answer."},
 {k:"end",h:"In one line",line:"Major + sound mind + not disqualified; a minor's agreement never exists."}
]},

k2l2:{title:"Free consent",cards:[
 {k:"big",e:"🗽",h:"Did both really agree?",p:["A contract needs free consent — not forced, not tricked.","Five things can spoil consent. We'll take them one by one."]},
 {k:"word",w:"Consent",say:"kun-SENT",parts:[["con","together"],["sentire","to feel"]],means:"Two persons agree on the same thing in the same sense (s.13).",ex:"Latin: consensus ad idem — agreement on the same thing.",hook:"Same thing, same sense — both minds meet."},
 {k:"word",w:"Free consent",say:"",parts:[["free","not spoiled"],["consent","agreement"]],means:"Consent not caused by coercion, undue influence, fraud, misrepresentation or mistake (s.14).",hook:"Memory trick: C-U-F-M-M — 'Can U Find My Mistake?'"},
 {k:"chapter",n:"Part 1",h:"Force and pressure"},
 {k:"word",w:"Coercion",say:"koh-ER-shun",parts:[["coercere","to force, restrain"]],means:"Committing or threatening an act forbidden by the penal law, or unlawfully detaining property, to get consent (s.15).",hook:"Coercion = FORCE. Think of a gun or a threat."},
 {k:"casecard",id:"ctr-chikham",line:"A man threatened to kill himself unless his wife and son signed a deed. They signed."},
 {k:"word",w:"Undue influence",say:"un-DYOO",parts:[["undue","unfair, too much"],["influence","power over someone"]],means:"One person is in a position to dominate the other's will and uses it to get an unfair advantage (s.16).",ex:"Doctor and patient, guru and disciple, parent and child.",hook:"Not a gun — TRUST misused."},
 {k:"compare",h:"Coercion vs undue influence",cols:["Coercion","Undue influence"],rows:[
  ["Pressure type","Physical threat","Mental domination"],
  ["Needs a relationship?","No — even strangers","Yes — trust or power"],
  ["Example","'Sign or I'll hurt you'","Guru gets disciple to gift land"]],tip:"Coercion = threat. Undue influence = trust abused."},
 {k:"chapter",n:"Part 2",h:"Lies and honest errors"},
 {k:"word",w:"Fraud",say:"FRAWD",parts:[["fraus","Latin: deceit"]],means:"A false statement made knowingly, or without believing it true, or recklessly, to deceive (s.17).",hook:"Fraud = a DELIBERATE lie."},
 {k:"word",w:"Misrepresentation",say:"mis-rep-ri-zen-TAY-shun",parts:[["mis","wrong"],["representation","statement of fact"]],means:"A false statement made innocently, believing it to be true (s.18).",hook:"Misrepresentation = an HONEST mistake in what you said."},
 {k:"compare",h:"Fraud vs misrepresentation",cols:["Fraud","Misrepresentation"],rows:[
  ["Did he know it was false?","Yes, or reckless","No — honestly believed it"],
  ["Contract","Voidable","Voidable"],
  ["Damages too?","Yes","Generally no"]],tip:"Both = false statement. Difference = HONESTY."},
 {k:"casecard",id:"ctr-derry",line:"Directors said their company could use steam trams. They honestly believed approval would come. It didn't."},
 {k:"chapter",n:"Part 3",h:"The result"},
 {k:"word",w:"Voidable",say:"VOID-a-bul",parts:[["void","no effect"],["-able","can be made"]],means:"Valid until the victim chooses to cancel it (s.19).",hook:"VOID-ABLE = ABLE to be made void, at the victim's choice."},
 {k:"compare",h:"Void vs voidable",cols:["Void","Voidable"],rows:[
  ["Valid now?","Never","Yes, until cancelled"],
  ["Who decides","The law","The victim"],
  ["Example","Minor's agreement","Contract signed under coercion"]]},
 {k:"bucket",h:"Which one?",bins:["Coercion","Undue influence"],items:[
  ["'Sign this, or I'll burn your shop.'",0,"Threat of an act forbidden by penal law."],
  ["An old patient sells land cheaply to his trusted doctor.",1,"Domination of will through trust."],
  ["'Sign the release, or I will kill myself.'",0,"Threat of suicide is coercion (Chikham Amiraju)."]]},
 {k:"check",q:"A seller honestly believes the car has done 20,000 km, but it has done 80,000. This is…",o:["Misrepresentation","Fraud"],a:0,
  yes:"Correct — an honest false statement.",no:"Not quite. Fraud needs a deliberate or reckless lie."},
 {k:"exam",h:"Write this in your exam",line:"Consent is free when not caused by coercion (s.15), undue influence (s.16), fraud (s.17), misrepresentation (s.18) or mistake (ss.20–22). A threat of suicide is coercion (Chikham Amiraju). An honest false statement is not fraud (Derry v Peek). Such contracts are voidable (ss.19, 19A).",tip:"Draw the coercion vs undue influence and fraud vs misrepresentation tables."},
 {k:"end",h:"In one line",line:"No threats, no domination, no lies, no mistake = free consent."}
]},

k2l3:{title:"Void agreements",cards:[
 {k:"big",e:"🚫",h:"Agreements the law won't touch",p:["Some agreements have no legal effect at all, even if both sides agree.","Today: unlawful objects, restraints, uncertainty and bets."]},
 {k:"word",w:"Void agreement",say:"",parts:[["void","empty, no effect"]],means:"An agreement not enforceable by law (s.2(g)).",hook:"VOID = an empty box. Nothing inside for the court to enforce."},
 {k:"compare",h:"Three kinds of 'bad' agreements",cols:["Void","Voidable","Illegal"],rows:[
  ["Effect","No effect","Valid till cancelled","No effect + taints linked deals"],
  ["Example","Bet on a cricket match","Signed under threat","Paying to commit a crime"]],tip:"Every illegal agreement is void, but not every void agreement is illegal."},
 {k:"chapter",n:"Part 1",h:"Unlawful object (s.23)"},
 {k:"reveal",h:"Object or consideration is unlawful if it…",hint:"Tap each",items:[
  ["Is forbidden by law","Paying a bribe."],
  ["Defeats a law","Getting round a legal rule."],
  ["Is fraudulent","Cheating others."],
  ["Harms person or property","Paying someone to beat up a rival."],
  ["Is immoral or against public policy","Agreements the court regards as immoral."]]},
 {k:"think",q:"Ravi pays Suresh ₹10,000 to beat up a rival. Suresh doesn't do it and keeps the money. Can Ravi sue?",a:"No. The object was unlawful, so the agreement is void. The court will not help either side enforce it."},
 {k:"chapter",n:"Part 2",h:"Agreements in restraint"},
 {k:"word",w:"Restraint",say:"ri-STRAYNT",parts:[["restrain","hold back"]],means:"Holding someone back from doing something.",hook:"Restraint = a chain on freedom."},
 {k:"reveal",h:"Three restraints (all void)",hint:"Tap each",items:[
  ["Restraint of marriage (s.26)","An agreement that stops an adult from marrying."],
  ["Restraint of trade (s.27)","An agreement not to carry on a lawful business, trade or profession."],
  ["Restraint of legal proceedings (s.28)","An agreement not to go to court, or to cut the time for doing so. (Arbitration agreements are allowed.)"]]},
 {k:"story",e:"🍵",tag:"Gandhi Bazaar, Bengaluru",h:"The exception to s.27",lines:[
  "Lakshmi sells her famous tea shop with its goodwill.",
  "She agrees not to open a similar shop in the same area.",
  "Without this, the buyer would lose the customers he paid for.",
  "Allowed, within reasonable local limits."]},
 {k:"word",w:"Goodwill",say:"",parts:[["good","positive"],["will","feeling"]],means:"The value of a business's name and loyal customers.",hook:"Why people keep coming to Lakshmi's tea shop."},
 {k:"chapter",n:"Part 3",h:"Uncertain and wagering"},
 {k:"word",w:"Wagering agreement",say:"WAY-jer-ing",parts:[["wager","a bet"]],means:"A promise to pay money on an uncertain event, where neither side has any real interest except winning or losing (s.30).",ex:"'₹1,000 if India wins the match.'",hook:"Wager = bet. Void."},
 {k:"reveal",h:"Uncertain (s.29)",hint:"Tap",items:[
  ["Example","'I will sell you some oil.' Which oil? How much? At what price? The meaning cannot be made certain, so it is void."]]},
 {k:"bucket",h:"Void or valid?",bins:["Void","Valid"],items:[
  ["A bet of ₹1,000 on an IPL match.",0,"Wagering agreement (s.30)."],
  ["Seller of goodwill agrees not to open a similar shop in the same area.",1,"Exception to s.27."],
  ["An agreement never to go to any court over a dispute.",0,"Restraint of legal proceedings (s.28)."],
  ["'I'll sell you some rice' — nothing else said.",0,"Uncertain (s.29)."]]},
 {k:"check",q:"An agreement not to carry on a lawful business is…",o:["Void (s.27)","Valid if signed"],a:0,
  yes:"Correct.",no:"Not quite. Restraint of trade is void, except the goodwill sale."},
 {k:"exam",h:"Write this in your exam",line:"Agreements with an unlawful object or consideration (s.23), in restraint of marriage (s.26), trade (s.27) or legal proceedings (s.28), uncertain agreements (s.29) and wagering agreements (s.30) are void. A seller of goodwill may agree not to carry on a similar business within specified local limits (exception to s.27).",tip:"One example per section."},
 {k:"end",h:"In one line",line:"Illegal object, restraints, uncertainty and bets = void."}
]},

/* ═════════════ PART 3 — ENDING A CONTRACT ═════════════ */
k3l1:{title:"Discharge and frustration",cards:[
 {k:"big",e:"🏁",h:"How does a contract end?",p:["Every contract ends some day.","Today: five ways, frustration, and breaking it early."]},
 {k:"word",w:"Discharge",say:"dis-CHARJ",parts:[["dis","away"],["charge","burden, duty"]],means:"The ending of a contract — the parties are freed from their duties.",hook:"DIS-CHARGE = take the CHARGE (duty) AWAY."},
 {k:"reveal",h:"Five ways",hint:"Tap each",items:[
  ["Performance","Both sides do what they promised."],
  ["Agreement","They agree to change or end it."],
  ["Impossibility","It becomes impossible later (frustration)."],
  ["Operation of law","Death in personal contracts, insolvency, merger."],
  ["Breach","One side breaks it."]]},
 {k:"chapter",n:"Part 1",h:"By agreement (ss.62–63)"},
 {k:"compare",h:"Novation vs remission",cols:["Novation (s.62)","Remission (s.63)"],rows:[
  ["Meaning","Replacing the old contract with a new one","Accepting less, or more time"],
  ["Example","New deal with new terms","Lender accepts ₹8,000 for ₹10,000 debt"]],tip:"NOVation = NEW contract. REMISSion = RELEASE part of it."},
 {k:"chapter",n:"Part 2",h:"Frustration (s.56)"},
 {k:"word",w:"Frustration",say:"frus-TRAY-shun",parts:[["frustrate","defeat a purpose"]],means:"After the contract is made, performance becomes impossible or unlawful, through no one's fault. The contract becomes void.",hook:"The purpose is DEFEATED — not by anyone's fault."},
 {k:"word",w:"Supervening impossibility",say:"soo-per-VEE-ning",parts:[["supervene","come later"],["impossibility","cannot be done"]],means:"Impossibility that arises AFTER the contract is made.",hook:"Possible at the start, impossible later."},
 {k:"casecard",id:"taylor",line:"A music hall hired for concerts burned down before the first concert. Who pays?"},
 {k:"casecard",id:"satyabrata",line:"Land for a housing project was partly taken by the army in World War II. Was the contract frustrated?"},
 {k:"compare",h:"Frustrated or not?",cols:["Taylor v Caldwell","Satyabrata Ghose"],rows:[
  ["What happened","The hall burnt down","Land taken for a while"],
  ["Basis of contract destroyed?","Yes","No — work could resume"],
  ["Frustrated?","Yes","No"]],tip:"Harder or delayed is not impossible."},
 {k:"trap",wrong:"If the contract becomes costlier or harder, it is frustrated.",right:"No. Mere difficulty, delay or higher cost does not frustrate a contract (Satyabrata Ghose)."},
 {k:"chapter",n:"Part 3",h:"Breaking it early"},
 {k:"word",w:"Anticipatory breach",say:"an-TIS-i-pa-tor-ee",parts:[["anticipate","act before the time"],["breach","breaking"]],means:"Refusing to perform BEFORE the date of performance (s.39).",hook:"Breaking the promise IN ADVANCE."},
 {k:"casecard",id:"ctr-hochster",line:"A courier was hired for a tour starting in June. In May, the employer said 'I won't need you.'"},
 {k:"bucket",h:"Frustrated?",bins:["Frustrated","Not frustrated"],items:[
  ["The wedding hall burns down before the wedding.",0,"Basis destroyed (like Taylor)."],
  ["Steel prices double; the builder's profit falls.",1,"Just costlier — not impossible."],
  ["A new law bans the very goods the contract was to sell.",0,"Performance becomes unlawful."]]},
 {k:"check",q:"Under anticipatory breach, must the other party wait till the due date to sue?",o:["No","Yes"],a:0,
  yes:"Correct.",no:"Not quite. He may sue at once (Hochster v De la Tour)."},
 {k:"exam",h:"Write this in your exam",line:"A contract is discharged by performance, agreement (ss.62–63), impossibility, operation of law or breach. Supervening impossibility makes it void (s.56; Taylor v Caldwell), but mere delay or difficulty does not (Satyabrata Ghose). On anticipatory breach, the promisee may sue at once (s.39; Hochster v De la Tour).",tip:"Compare Taylor and Satyabrata in a table."},
 {k:"end",h:"In one line",line:"Done, agreed, impossible, by law, or broken — and harder is not impossible."}
]},

k3l2:{title:"Damages and quasi-contracts",cards:[
 {k:"big",e:"💸",h:"When a contract is broken",p:["The innocent party gets money — but how much?","And sometimes the law makes you pay even without any contract."]},
 {k:"chapter",n:"Part 1",h:"Damages (s.73)"},
 {k:"word",w:"Damages",say:"DAM-ij-iz",parts:[["damage","loss"],["-s","the money for it"]],means:"Money paid to the innocent party for loss caused by the breach.",hook:"Damage = loss. Damages = money for the loss."},
 {k:"reveal",h:"Two kinds of loss you CAN claim",hint:"Tap each",items:[
  ["Natural loss","Loss that arises naturally, in the usual course of things, from the breach."],
  ["Known special loss","Loss both parties knew, when making the contract, was likely."]]},
 {k:"word",w:"Remote loss",say:"",parts:[["remote","far away"]],means:"Indirect loss that neither party had in mind — NOT payable.",hook:"Too far from the breach = too remote."},
 {k:"casecard",id:"hadley",line:"A mill stayed shut because a carrier delayed its broken crankshaft. Could the owners claim lost profits?"},
 {k:"story",e:"🎂",tag:"Jayanagar bakery",h:"Try it",lines:[
  "Kavya orders a wedding cake for Sunday. The bakery knows it is for her wedding.",
  "The bakery fails to deliver.",
  "Cost of a last-minute cake elsewhere: natural loss — payable.",
  "Because the bakery knew it was a wedding cake, known special losses are also payable."]},
 {k:"chapter",n:"Part 2",h:"A sum fixed in the contract (s.74)"},
 {k:"word",w:"Liquidated damages",say:"LIK-wi-day-tid",parts:[["liquidated","fixed in advance"]],means:"A sum fixed in the contract for breach.",hook:"Fixed before. (Remember unliquidated in tort? Opposite.)"},
 {k:"word",w:"Penalty",say:"PEN-ul-tee",parts:[["penalty","punishment"]],means:"A sum fixed to frighten the other side — more than a fair estimate of loss.",hook:"Indian courts don't enforce punishments in contracts."},
 {k:"casecard",id:"fatehchand",line:"A buyer paid ₹25,000 and then backed out of a property deal. The seller kept everything."},
 {k:"compare",h:"What s.74 does",cols:["Point","Rule"],rows:[
  ["Sum named in contract","The upper limit"],
  ["What the court gives","Reasonable compensation, up to that limit"],
  ["Liquidated vs penalty","India treats both the same way"]]},
 {k:"chapter",n:"Part 3",h:"Quasi-contracts (ss.68–72)"},
 {k:"word",w:"Quasi-contract",say:"KWAY-zy KON-trakt",parts:[["quasi","as if, almost"],["contract","agreement"]],means:"No real contract, but the law makes a person pay back an unfair benefit, as if there were one.",hook:"QUASI = 'as if'. Fairness, not agreement."},
 {k:"reveal",h:"The five quasi-contracts",hint:"Tap each",items:[
  ["s.68","Necessaries supplied to a person who cannot contract (e.g. a minor)."],
  ["s.69","Paying money someone else owed, when you had an interest."],
  ["s.70","Enjoying a non-gratuitous act done for you — must pay for it."],
  ["s.71","A finder of goods has the duties of a bailee."],
  ["s.72","Money paid or goods delivered by mistake or coercion must be returned."]]},
 {k:"story",e:"📲",h:"s.72 in daily life",lines:[
  "You send ₹5,000 by UPI to the wrong number by mistake.",
  "There is no contract between you and that person.",
  "Still, the law says they must return it (s.72)."]},
 {k:"bucket",h:"Can you claim?",bins:["Yes","No (too remote)"],items:[
  ["A courier loses your parcel. You claim its value.",0,"Natural loss."],
  ["A courier is late. You claim a business deal the courier knew nothing about.",1,"Too remote (Hadley v Baxendale)."],
  ["Money paid by mistake to a stranger.",0,"Must be returned (s.72)."]]},
 {k:"check",q:"Under s.74, is the named sum always paid in full?",o:["No — reasonable compensation up to it","Yes, always"],a:0,
  yes:"Correct (Fateh Chand).",no:"Not quite. The named sum is only the upper limit."},
 {k:"exam",h:"Write this in your exam",line:"Under s.73, damages cover loss arising naturally from the breach or contemplated by both parties, not remote loss (Hadley v Baxendale). A named sum is only a ceiling for reasonable compensation (s.74; Fateh Chand). Sections 68–72 create quasi-contracts, e.g. a finder of goods (s.71) and money paid by mistake (s.72).",tip:"List all five quasi-contracts by section."},
 {k:"end",h:"In one line",line:"Pay natural and known losses; named sum is a ceiling; return benefits you shouldn't keep."}
]}
});
})(window);
